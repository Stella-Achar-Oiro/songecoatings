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

  /* Parallax, and a nav that hides on the way down */
  const layers = [...document.querySelectorAll<SVGElement>("[data-par]")];
  let lastY = scrollY;
  const onScroll = () => {
    if (motion) for (const el of layers) {
      const r = el.parentElement!.getBoundingClientRect();
      if (r.bottom >= 0 && r.top <= innerHeight) el.style.transform = `translateY(${(r.top + r.height / 2 - innerHeight / 2) * -Number(el.dataset.par)}px)`;
    }
    nav?.classList.toggle("hide", motion && scrollY > lastY && scrollY > 300 && !nav.classList.contains("open") && !nav.contains(document.activeElement));
    lastY = scrollY;
  };
  addEventListener("scroll", onScroll, { passive: true, signal });
  onScroll();

  const lenis = motion ? new Lenis({ lerp: 0.09, smoothWheel: true, autoRaf: true }) : null;

  /* Coatings strip */
  const strip = $("strip");
  if (strip) {
    const step = (d: number) => strip.scrollBy({ left: d * ((strip.firstElementChild as HTMLElement).offsetWidth + 18), behavior: motion ? "smooth" : "auto" });
    $("prev")?.addEventListener("click", () => step(-1), { signal });
    $("next")?.addEventListener("click", () => step(1), { signal });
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
