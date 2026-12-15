// johnha.info: Off the Clock slides (owner pick "C · Slides", 2026-12-14).
// The <head> loader adds html.otc-on and fetches GSAP + this file only when motion is allowed.
// Without them, or when a slide does not fit the screen, the page stays a plain stack of sections.
(() => {
  const root = document.documentElement;

  const init = () => {
    const { gsap, ScrollTrigger, SplitText, ScrambleTextPlugin } = window;
    if (!root.classList.contains("otc-on")) return; // the head's 4 s net already showed the stack
    if (!gsap || !ScrollTrigger || !SplitText) { root.classList.remove("otc-on"); return; }
    gsap.registerPlugin(ScrollTrigger, SplitText);
    if (ScrambleTextPlugin) gsap.registerPlugin(ScrambleTextPlugin);

    const $ = (s, r = document) => r.querySelector(s);
    const $$ = (s, r = document) => [...r.querySelectorAll(s)];
    const main = $(".otc");
    const slides = $$(".otc-slide");
    const icos = $$(".otc-ico");
    const bgs = $$(".otc-bg > span");
    const dots = $$(".otc-dots button");
    const prevBtn = $(".otc-prev");
    const nextBtn = $(".otc-next");
    const num = $("#otc-num");
    const footer = $("body > .footer");
    const nav = $("[data-nav]");
    const last = slides.length - 1;
    const PARTS = ".otc-tag, .otc-lede, .otc-list li, .otc-acts, .footer";
    const PIVOT = "398.4 469.5"; // clock centre in the icon's 800 x 800 box
    const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;

    let ctx = null;
    let obs = null;
    let tl = null;
    let hands = null;
    let split = [];
    let cur = -1;
    let tilt = null;

    // Every slide must fit inside the screen; otherwise the stack reads better than a clipped slide.
    const fits = () => slides.every((s) => s.scrollHeight <= s.clientHeight + 1);
    // The footer sits at the bottom of the last slide, centered as on every page; the chapter bar and the slide's
    // text make room for it, so its height is measured rather than guessed (one row on desktop, two on phones).
    const measureFoot = () => root.style.setProperty("--otc-foot", `${footer.offsetHeight}px`);
    // The open mobile menu and the search palette keep their own scrolling and keys.
    const blocked = () => nav?.hasAttribute("data-open") || $("dialog[open]");

    const go = (i, dir = 1) => {
      if (!ctx || i < 0 || i > last || i === cur || tl?.isActive()) return;
      const prev = slides[cur];
      const next = slides[i];
      ctx.add(() => {
        tl = gsap.timeline({ defaults: { ease: "expo.inOut" } });
        if (prev) {
          tl.to(split[cur].chars, { yPercent: -110 * dir, duration: 0.6, stagger: 0.01, ease: "power3.in" }, 0)
            .to($$(PARTS, prev), { y: -30 * dir, autoAlpha: 0, duration: 0.45, stagger: 0.03, ease: "power2.in" }, 0)
            .add(() => prev.classList.remove("is-on"), 0.55);
          const oc = $(`.otc-card[data-for="${cur}"]`);
          if (oc) tl.to(oc, { clipPath: "inset(0% 0% 100% 0% round 22px)", scale: 0.9, duration: 0.6 }, 0);
        }
        const at = prev ? 0.55 : 0;
        tl.add(() => next.classList.add("is-on"), at)
          .to(bgs, { autoAlpha: (k) => (k === i ? 1 : 0), duration: 1.1, ease: "power2.inOut" }, 0)
          // flip the sticker: the old icon turns away, the new one turns in and lands with a bounce
          .to(icos.filter((el) => el !== icos[i]), { rotationY: 90 * dir, scale: 0.7, autoAlpha: 0, duration: 0.45, ease: "power2.in" }, 0)
          .fromTo(icos[i], { rotationY: -90 * dir, scale: 0.6, autoAlpha: 1 }, { rotationY: 0, scale: 1, duration: 0.9, ease: "back.out(2.2)", immediateRender: false }, prev ? 0.4 : 0);
        tl.to(".otc-emb", { rotation: i === 0 ? 0 : i % 2 ? -6 : 6, scale: i === 0 ? 1 : 0.94, duration: 1.1, ease: "back.inOut(1.6)" }, 0)
          .fromTo(".otc-disc", { scale: 0.9 }, { scale: 1, duration: 0.9, ease: "elastic.out(1, 0.45)", immediateRender: false }, prev ? 0.5 : 0);
        if (prev) {
          tl.fromTo(split[i].chars, { yPercent: 110 * dir, rotate: 6 * dir }, { yPercent: 0, rotate: 0, duration: 1, stagger: 0.016, ease: "expo.out", immediateRender: false }, at)
            .fromTo($$(PARTS, next), { y: 40 * dir, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.7, stagger: 0.05, ease: "power3.out", immediateRender: false }, at + 0.15);
        } else {
          // first screen: the text is already painted (it is the page's LCP), so a wave runs over the visible letters
          tl.to(split[i].chars, { keyframes: { yPercent: [0, -16, 0], ease: "sine.inOut" }, duration: 0.7, stagger: 0.02, ease: "none" }, 0.2);
        }
        const label = String(i + 1).padStart(2, "0");
        if (ScrambleTextPlugin) tl.to(num, { duration: 0.6, scrambleText: { text: label, chars: "0123456789" } }, at);
        else tl.add(() => { num.textContent = label; }, at);
        const nc = $(`.otc-card[data-for="${i}"]`);
        if (nc) tl.fromTo(nc, { clipPath: "inset(100% 0% 0% 0% round 22px)", scale: 1.1, rotate: -4 * dir }, { clipPath: "inset(0% 0% 0% 0% round 22px)", scale: 1, rotate: 3, duration: 1, ease: "expo.out", immediateRender: false }, at);
        if (i === 3) tl.fromTo(".otc-emb", { scale: 1.15 }, { scale: 0.94, duration: 0.8, ease: "back.out(3)", immediateRender: false }, at + 0.1);
      });
      if (i === 0) hands.play(); else hands.pause();
      root.classList.toggle("otc-end", i === last);
      dots.forEach((d, k) => (k === i ? d.setAttribute("aria-current", "step") : d.removeAttribute("aria-current")));
      prevBtn.setAttribute("aria-disabled", String(i === 0));
      nextBtn.setAttribute("aria-disabled", String(i === last));
      history.replaceState(null, "", i ? `#${next.id}` : location.pathname + location.search);
      cur = i;
    };
    const step = (d) => { if (!blocked()) go(cur + d, d); };

    const enable = () => {
      root.classList.add("otc-on");
      slides[last].append(footer);
      measureFoot();
      if (!fits()) { disable(); return; }
      const fromHash = slides.findIndex((s) => `#${s.id}` === location.hash);
      const first = fromHash > 0 ? fromHash : 0;
      slides.forEach((s, k) => s.classList.toggle("is-on", k === first));
      ctx = gsap.context(() => {
        split = slides.map((s) => SplitText.create($(".otc-title", s), { type: "words,chars", mask: "words" }));
        slides.forEach((s, k) => {
          if (k === first) return; // the first screen stays as painted
          gsap.set(split[k].chars, { yPercent: 110 });
          gsap.set($$(PARTS, s), { autoAlpha: 0 });
        });
        gsap.set(icos, { autoAlpha: 0 });
        hands = gsap.timeline({ repeat: -1, paused: true })
          .to("#otc-mh", { rotation: 360, svgOrigin: PIVOT, duration: 6, ease: "none" }, 0)
          .to("#otc-hh", { rotation: 360, svgOrigin: PIVOT, duration: 72, ease: "none" }, 0);
        // a hand-drawn twitch, a few frames a second, like a flip-book
        gsap.to(".otc-wig", { rotation: 1.4, repeat: -1, yoyo: true, duration: 0.42, ease: "steps(2)" });
        gsap.to([".otc-disc", ".otc-emb"], { y: -8, repeat: -1, yoyo: true, duration: 2.6, ease: "sine.inOut" });
        if (fine) {
          // tilt the sticker, not the fixed stage: moving the stage itself counts as a layout shift
          const tilted = [".otc-disc", ".otc-emb"];
          gsap.set(tilted, { transformPerspective: 900 });
          const rx = gsap.quickTo(tilted, "rotationY", { duration: 1 });
          const ry = gsap.quickTo(tilted, "rotationX", { duration: 1 });
          tilt = (e) => { rx((e.clientX / innerWidth - 0.5) * 14); ry((e.clientY / innerHeight - 0.5) * -14); };
          addEventListener("pointermove", tilt);
        }
      });
      root.classList.add("otc-ready");
      go(first);
      obs = ScrollTrigger.observe({
        target: window,
        type: "wheel,touch",
        wheelSpeed: -1,
        tolerance: 12,
        preventDefault: true,
        ignore: ".nav, .search, .consent",
        onDown: () => step(-1),
        onUp: () => step(1),
      });
    };

    const disable = () => {
      obs?.kill();
      if (tilt) removeEventListener("pointermove", tilt);
      tl?.kill();
      ctx?.revert();
      obs = tl = hands = ctx = tilt = null;
      split = [];
      cur = -1;
      root.classList.remove("otc-on", "otc-ready", "otc-end");
      root.style.removeProperty("--otc-foot");
      main.after(footer);
      slides.forEach((s, k) => s.classList.toggle("is-on", k === 0));
    };

    document.addEventListener("keydown", (e) => {
      if (!ctx || e.altKey || e.ctrlKey || e.metaKey || blocked()) return;
      if (e.target.closest("input, textarea, select, [contenteditable]")) return;
      const k = e.key;
      const onControl = e.target.closest("a, button");
      if (k === "ArrowDown" || k === "PageDown" || (k === " " && !onControl && !e.shiftKey)) { e.preventDefault(); step(1); }
      else if (k === "ArrowUp" || k === "PageUp" || (k === " " && !onControl && e.shiftKey)) { e.preventDefault(); step(-1); }
      else if (k === "Home" && !onControl) { e.preventDefault(); go(0, -1); }
      else if (k === "End" && !onControl) { e.preventDefault(); go(last, 1); }
    });
    prevBtn.addEventListener("click", () => step(-1));
    nextBtn.addEventListener("click", () => step(1));
    dots.forEach((d, k) => d.addEventListener("click", () => go(k, k > cur ? 1 : -1)));
    // "Back to top" sits on the last slide; in slide mode it returns to the first one.
    footer.querySelector(".to-top")?.addEventListener("click", (e) => { if (ctx) { e.preventDefault(); go(0, -1); } });

    // Turning a phone or resizing a window can make the slides fit, or stop fitting.
    let wait;
    addEventListener("resize", () => {
      clearTimeout(wait);
      wait = setTimeout(() => {
        if (ctx) measureFoot();
        if (ctx && !fits()) disable();
        else if (!ctx) enable();
      }, 250);
    });

    document.fonts.ready.then(enable);
  };

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
