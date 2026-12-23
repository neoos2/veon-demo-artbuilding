// Page behaviour: formula (local calculation only, nothing is sent), project index, click marks for dataLayer.
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const fmt = (v: number) => v.toLocaleString("uk-UA").replace(/ | /g, " ");

/* Formula: area × package rate */
const calc = document.querySelector<HTMLElement>("[data-calc]");
if (calc) {
  const q = (k: string) => document.querySelector<HTMLElement>(`[data-eq="${k}"]`);
  const areaEl = q("area"), rateEl = q("rate"), sumEl = q("sum"), live = q("live"), ruler = q("ruler");
  const range = document.getElementById("area-range") as HTMLInputElement | null;
  const num = document.getElementById("area-num") as HTMLInputElement | null;
  const radios = Array.from(calc.querySelectorAll<HTMLInputElement>('input[name="layer"]'));
  let timer = 0;
  const bump = (el: HTMLElement | null, v: string) => {
    if (!el || el.dataset.v === v) return;
    el.dataset.v = v;
    if (reduce) return;
    el.classList.remove("is-bump");
    void el.offsetWidth;
    el.classList.add("is-bump");
  };
  const update = () => {
    const checked = radios.find((r) => r.checked) ?? radios[0];
    const rate = Number(checked.value);
    let area = Math.round(Number(range?.value ?? 100));
    if (!Number.isFinite(area)) area = 100;
    area = Math.min(300, Math.max(60, area));
    bump(areaEl, String(area));
    bump(rateEl, String(rate));
    bump(sumEl, fmt(area * rate));
    if (ruler) ruler.style.transform = `scaleX(${(rate / 600).toFixed(4)})`;
    ruler?.setAttribute("data-k", String(radios.indexOf(checked) + 1));
    window.clearTimeout(timer);
    timer = window.setTimeout(() => {
      if (live) live.textContent = `Площа ${area} м², комплектація «${checked.dataset.name}»: орієнтовно ${fmt(area * rate)} $.`;
    }, 400);
  };
  radios.forEach((r) => r.addEventListener("change", update));
  range?.addEventListener("input", () => { if (num) num.value = range.value; update(); });
  num?.addEventListener("change", () => {
    const v = Math.min(300, Math.max(60, Math.round(Number(num.value) || 100)));
    num.value = String(v);
    if (range) range.value = String(v);
    update();
  });
  update();
}

/* Projects: one open case; desktop = index + sticky case, phone = accordion */
const pj = document.querySelector<HTMLElement>("[data-pj]");
if (pj) {
  const btns = Array.from(pj.querySelectorAll<HTMLButtonElement>(".pj__btn"));
  const open = (btn: HTMLButtonElement, focus = false) => {
    btns.forEach((b) => {
      const on = b === btn;
      b.setAttribute("aria-expanded", String(on));
      const panel = document.getElementById(b.getAttribute("aria-controls") ?? "");
      panel?.classList.toggle("is-open", on);
      panel?.classList.toggle("is-anim", on);
    });
    if (focus) btn.focus();
  };
  btns.forEach((b, i) => {
    b.addEventListener("click", () => {
      const desktop = window.matchMedia("(min-width: 1024px)").matches;
      if (!desktop && b.getAttribute("aria-expanded") === "true") {
        b.setAttribute("aria-expanded", "false");
        document.getElementById(b.getAttribute("aria-controls") ?? "")?.classList.remove("is-open");
        return;
      }
      open(b);
    });
    b.addEventListener("keydown", (e) => {
      const next = e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : e.key === "ArrowUp" || e.key === "ArrowLeft" ? -1 : 0;
      if (!next) return;
      e.preventDefault();
      const t = btns[(i + next + btns.length) % btns.length];
      if (window.matchMedia("(min-width: 1024px)").matches) open(t, true); else t.focus();
    });
  });
}

/* Analytics hook: events go to dataLayer only if a tag manager is installed later */
document.addEventListener("click", (e) => {
  const a = (e.target as HTMLElement).closest<HTMLElement>("[data-ev]");
  if (!a) return;
  const w = window as unknown as { dataLayer?: unknown[] };
  if (Array.isArray(w.dataLayer)) w.dataLayer.push({ event: a.dataset.ev, section: a.closest("section")?.id ?? "header" });
});
