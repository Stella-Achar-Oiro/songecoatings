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
  const pick = (use: string) => {
    const plates = [...document.querySelectorAll<HTMLElement>("#plates .plate")];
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
    }, { signal });
  }

  /* Project filter */
  const tabs = $("tabs");
  tabs?.addEventListener("click", e => {
    const b = (e.target as HTMLElement).closest("button");
    if (!b) return;
    const t = b.dataset.t;
    tabs.querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", String(x === b)));
    document.querySelectorAll<HTMLElement>("#grid .pj").forEach(p => {
      p.hidden = t !== "all" && p.dataset.type !== t;
      p.classList.toggle("big", t === "all" && p.dataset.big === "true");
    });
  }, { signal });

  /* "Ask about epoxy" opens the form with epoxy chosen */
  const key = new URLSearchParams(location.search).get("system");
  const option = [...document.querySelectorAll<HTMLOptionElement>("#ft option")].find(o => key && o.dataset.key === key);
  if (option) option.selected = true;

  cleanup = () => { ac.abort(); io.disconnect(); lenis?.destroy(); cleanup = () => {}; };
});
