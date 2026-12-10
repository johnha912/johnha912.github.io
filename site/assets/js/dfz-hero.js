// datafromzero case study hero: the spreadsheet selection box and tap-to-replay for the CSS intro in site.css
// (.dfz-hero). The box lands on "A1" at 1.5 s and slides to "AI" from 2.2 s for 1.1 s, in step with the CSS
// reel. It reads the reel's own animation clock, so a late script joins in sync. Web Animations API, no GSAP.
(() => {
  const hero = document.querySelector("[data-dfz-hero]");
  if (!hero) return;
  const wm = hero.querySelector(".dfz-wm");
  const sel = hero.querySelector(".dfz-sel");
  const a1 = hero.querySelector(".hw.a1");
  const ai = hero.querySelector(".ai");
  const reel = hero.querySelector(".reel");
  const root = document.documentElement;
  const BOX_IN = 1.5, ROLL_AT = 2.2, ROLL_FOR = 1.1, END = ROLL_AT + ROLL_FOR;
  let anim = null;

  // The "." starts after the wider "1" and slides left as the reel rolls to "I": measure the gap in this font.
  const tail = () => {
    const probe = document.createElement("span");
    probe.style.cssText = "position:absolute;visibility:hidden;white-space:pre";
    wm.append(probe);
    probe.textContent = "1"; const one = probe.getBoundingClientRect().width;
    probe.textContent = "I"; const eye = probe.getBoundingClientRect().width;
    probe.remove();
    const size = parseFloat(getComputedStyle(wm).fontSize) || 1;
    hero.style.setProperty("--dfz-tail", `${Math.max(0, one - eye) / size}em`);
  };

  const boxes = () => {
    const p = wm.getBoundingClientRect();
    const size = parseFloat(getComputedStyle(wm).fontSize);
    const pad = size * 0.1, row = a1.getBoundingClientRect();
    const box = (r) => ({ x: r.left - p.left - pad, y: row.top - p.top - pad * 0.3, w: r.width + pad * 2, h: size + pad * 0.6 });
    return [box(row), box(ai.getBoundingClientRect())];
  };

  const clock = () => {
    const a = reel.getAnimations?.()[0];
    return a && typeof a.currentTime === "number" ? a.currentTime / 1000 : END;
  };

  const play = () => {
    anim?.cancel();
    const [s, e] = boxes();
    const at = (b, k) => ({ transform: `translate(${b.x}px, ${b.y}px) scale(${k})`, width: `${b.w}px`, height: `${b.h}px` });
    sel.style.visibility = "visible";
    if (!root.classList.contains("dfz-intro")) {
      // Reduced motion: no box at all, the final frame only.
      sel.style.visibility = "hidden";
      return;
    }
    anim = sel.animate([
      { ...at(s, 1.15), opacity: 0, offset: 0 },
      { ...at(s, 1.15), opacity: 0, offset: BOX_IN / END, easing: "cubic-bezier(0.34, 1.56, 0.64, 1)" },
      { ...at(s, 1), opacity: 1, offset: (BOX_IN + 0.45) / END },
      { ...at(s, 1), opacity: 1, offset: ROLL_AT / END, easing: "cubic-bezier(0.65, 0, 0.35, 1)" },
      { ...at(e, 1), opacity: 1, offset: 1 },
    ], { duration: END * 1000, fill: "forwards" });
    anim.currentTime = Math.min(clock(), END) * 1000;
  };

  const start = () => { tail(); play(); };
  (document.fonts?.ready || Promise.resolve()).then(start);

  // Size changes (rotation, zoom): put the box where it belongs at the same moment of the intro.
  let w = hero.clientWidth;
  new ResizeObserver(() => {
    if (hero.clientWidth === w) return;
    w = hero.clientWidth;
    const t = anim ? anim.currentTime : END * 1000;
    tail(); play();
    if (anim) anim.currentTime = t;
  }).observe(hero);

  // Tap the hero to replay: restart every CSS animation, then the box from zero.
  hero.querySelector("[data-dfz-replay]")?.addEventListener("click", () => {
    if (!root.classList.contains("dfz-intro")) return;
    hero.classList.add("is-restart");
    void hero.offsetWidth;
    hero.classList.remove("is-restart");
    play();
    if (anim) anim.currentTime = 0;
  });
})();
