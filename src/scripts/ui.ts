import Lenis from "lenis";

const still = matchMedia("(prefers-reduced-motion: reduce)");
const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T | null;
let cleanup = () => {};

/* Tile wipe: cover the old page while the next one loads, then uncover */
document.addEventListener("astro:before-preparation", e => {
  const wipe = $("wipe");
  if (still.matches || !wipe) return;
  wipe.classList.add("cover");
  const load = e.loader;
  e.loader = async () => { await Promise.all([load(), new Promise(r => setTimeout(r, 560))]); };
});
document.addEventListener("astro:before-swap", () => cleanup());
document.addEventListener("astro:after-swap", () => requestAnimationFrame(() => $("wipe")?.classList.remove("cover")));

document.addEventListener("astro:page-load", () => {
  cleanup();
  const ac = new AbortController(), { signal } = ac;
  const motion = !still.matches;

  /* Menu */
  const nav = $("nav"), menu = $("menu");
  const setMenu = (open: boolean) => { nav?.classList.toggle("open", open); menu?.setAttribute("aria-expanded", String(open)); };
  menu?.addEventListener("click", () => setMenu(!nav?.classList.contains("open")), { signal });
  nav?.addEventListener("keydown", e => { if (e.key === "Escape" && nav.classList.contains("open")) { setMenu(false); menu?.focus(); } }, { signal });

  /* Reveal what is still below the fold */
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.remove("wait"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px" });
  if (motion) document.querySelectorAll(".rv").forEach(el => { if (el.getBoundingClientRect().top > innerHeight) { el.classList.add("wait"); io.observe(el); } });

  /* The pour: each step of the day lays its coat across the slab */
  const pour = motion ? $("pour") : null;
  const steps = pour ? [...pour.querySelectorAll<HTMLElement>(".coats li")] : [];
  const layers = pour ? [...pour.querySelectorAll<SVGGElement>("[data-step]")] : [];
  const lay = (g: SVGGElement, p: number) => {
    g.style.visibility = p > 0 ? "visible" : "hidden";
    if (!g.dataset.end) { g.style.opacity = String(p); return; }
    const e = Number(g.dataset.end) * p;
    g.querySelectorAll("[data-w]").forEach(r => r.setAttribute("width", String(e)));
    g.querySelector("[data-edge]")?.setAttribute("transform", `translate(${e * 72} ${e * 22})`);
  };
  const drawPour = () => {
    const at = steps.map(s => { const r = s.getBoundingClientRect(); return Math.min(1, Math.max(0, (innerHeight * 1.02 - (r.top + r.height / 2)) / (innerHeight * 0.42))); });
    layers.forEach(g => lay(g, at[Number(g.dataset.step)]));
    const now = Math.max(0, at.findLastIndex(p => p > 0.5));
    steps.forEach((s, i) => s.classList.toggle("on", i === now));
  };

  /* A nav that hides on the way down */
  let lastY = scrollY;
  const onScroll = () => {
    if (pour) drawPour();
    nav?.classList.toggle("hide", motion && scrollY > lastY && scrollY > 300 && !nav.classList.contains("open") && !nav.contains(document.activeElement));
    lastY = scrollY;
  };
  addEventListener("scroll", onScroll, { passive: true, signal });
  addEventListener("resize", onScroll, { signal });
  onScroll();

  const lenis = motion ? new Lenis({ lerp: 0.09, smoothWheel: true, autoRaf: true }) : null;

  /* Systems: the photo follows the row you point at or tab to */
  const list = $("systems"), photos = [...document.querySelectorAll("#frame .sw")];
  const showRow = (e: Event) => {
    const i = [...list!.children].findIndex(li => li.contains(e.target as Node));
    if (i >= 0) photos.forEach((p, n) => p.classList.toggle("on", n === i));
  };
  list?.addEventListener("pointerover", showRow, { signal });
  list?.addEventListener("focusin", showRow, { signal });

  /* Floors: show the systems that suit a building. The choice lives in the address, so it can be shared */
  const uses = $("uses");
  /* Each system has a photo for each building. The new photo is laid over the old one, like a coat */
  const first = new Map<Element, HTMLImageElement>();
  const want = new Map<Element, string>();
  const dress = async (plate: HTMLElement, use: string) => {
    const box = plate.querySelector(".sw")!, room = JSON.parse(plate.dataset.rooms ?? "{}")[use];
    if (!first.has(plate)) first.set(plate, box.querySelector("img")!);
    if (want.get(plate) === use) return;
    want.set(plate, use);
    first.get(plate)!.loading = "eager"; // a lazy photo never loads while it is off the page
    const img = room ? Object.assign(new Image(), { sizes: first.get(plate)!.sizes, srcset: room.srcset, src: room.src, alt: room.alt }) : first.get(plate)!;
    if (box.lastElementChild === img) return;
    try { await img.decode(); } catch { want.delete(plate); return; } // photo did not load: keep the one already showing
    if (want.get(plate) !== use || signal.aborted) return;
    const old = [...box.children];
    box.append(img);
    if (motion) await img.animate({ clipPath: ["inset(0 100% 0 0)", "inset(0)"] }, { duration: 700, easing: "cubic-bezier(.6,0,.2,1)" }).finished.catch(() => {});
    old.forEach(o => { if (o !== img && box.lastElementChild === img) o.remove(); });
  };
  const pick = (use: string) => {
    const plates = [...document.querySelectorAll<HTMLElement>("#plates .plate")];
    plates.forEach(p => { if (!use || p.dataset.uses!.split("|").includes(use)) dress(p, use); });
    plates.forEach(p => { const a = p.querySelector<HTMLAnchorElement>(".btn")!; const to = new URL(a.href); use ? to.searchParams.set("for", use) : to.searchParams.delete("for"); a.href = to.pathname + to.search; });
    plates.forEach(p => { p.hidden = use !== "" && !p.dataset.uses!.split("|").includes(use); });
    uses!.querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.use === use)));
    document.querySelectorAll<HTMLElement>("#plates [data-u]").forEach(u => u.classList.toggle("hit", u.dataset.u === use));
    const n = plates.filter(p => !p.hidden).length;
    $("found")!.textContent = `${n} ${n === 1 ? "system" : "systems"}${use && ` for ${use}`}`;
  };
  if (uses) {
    const asked = new URLSearchParams(location.search).get("for") ?? "";
    if (asked && [...uses.querySelectorAll("button")].some(b => b.dataset.use === asked)) pick(asked);
    uses.addEventListener("click", e => {
      const use = (e.target as HTMLElement).closest("button")?.dataset.use;
      if (use === undefined) return;
      pick(use);
      history.replaceState(history.state, "", use ? `?for=${use}` : location.pathname);
      /* Bring the photo into view but keep the choices on screen */
      const photo = $("plates")!.getBoundingClientRect().top;
      if (photo > innerHeight * 0.6) {
        const y = scrollY + Math.min(uses.getBoundingClientRect().top - 84, photo - innerHeight * 0.4);
        if (lenis) lenis.scrollTo(y); else scrollTo(0, y);
      }
    }, { signal });
  }

  /* Projects: filter by finish, and link each row to its square in the scale drawing */
  const tabs = $("tabs"), drawing = $("scale");
  const items = [...document.querySelectorAll<HTMLElement>("#scale [data-type], #rows [data-type]")];
  tabs?.addEventListener("click", e => {
    const b = (e.target as HTMLElement).closest("button");
    if (!b) return;
    tabs.querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", String(x === b)));
    items.forEach(p => { p.hidden = b.dataset.t !== "all" && p.dataset.type !== b.dataset.t; });
  }, { signal });
  const light = (e: Event) => {
    const id = (e.target as HTMLElement).closest<HTMLElement>("[data-p]")?.dataset.p;
    const drawn = !!id && !!drawing!.querySelector(`[data-p="${id}"]`);
    drawing!.classList.toggle("picking", drawn);
    items.forEach(p => p.classList.toggle("lit", drawn && p.dataset.p === id));
  };
  if (drawing) for (const type of ["pointerover", "focusin"]) $("main")!.addEventListener(type, light, { signal });

  /* "Ask about epoxy" opens the form with epoxy, and the building, already chosen */
  const asked = new URLSearchParams(location.search);
  for (const [name, id] of [["system", "ft"], ["for", "fb"]]) {
    const option = [...document.querySelectorAll<HTMLOptionElement>(`#${id} option`)].find(o => o.dataset.key && o.dataset.key === asked.get(name));
    if (option) { option.selected = true; $<HTMLDetailsElement>("more")!.open = true; }
  }

  cleanup = () => { ac.abort(); io.disconnect(); lenis?.destroy(); cleanup = () => {}; };
});
