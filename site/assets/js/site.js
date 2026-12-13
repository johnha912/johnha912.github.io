// johnha.info — small progressive enhancements. The site works without this file.
(() => {
  const root = document.documentElement;
  root.classList.add("js");

  /* ---------- Theme: Dark (default) / Light, remembered per device ---------- */
  const themeBtn = document.querySelector("[data-theme-toggle]");
  const applyTheme = (theme) => {
    root.dataset.theme = theme;
    themeBtn?.setAttribute("aria-checked", String(theme === "dark"));
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", theme === "light" ? "#f6f5f3" : "#0a0a0b");
  };
  applyTheme(root.dataset.theme === "light" ? "light" : "dark");
  themeBtn?.addEventListener("click", () => {
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    applyTheme(next);
    try { localStorage.setItem("theme", next); } catch {}
  });

  /* ---------- Mobile menu ---------- */
  const nav = document.querySelector("[data-nav]");
  const burger = document.querySelector("[data-burger]");
  const setMenu = (open) => {
    nav.toggleAttribute("data-open", open);
    burger.setAttribute("aria-expanded", String(open));
    burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    document.body.style.overflow = open ? "hidden" : "";
  };
  burger?.addEventListener("click", () => setMenu(!nav.hasAttribute("data-open")));
  matchMedia("(min-width: 60rem)").addEventListener("change", (e) => e.matches && setMenu(false));

  /* ---------- Coffee Blog dropdown (click/keyboard; hover handled in CSS) ---------- */
  document.querySelectorAll(".has-menu").forEach((item) => {
    const toggle = item.querySelector(".submenu-toggle");
    const set = (open) => {
      item.toggleAttribute("data-open", open);
      toggle.setAttribute("aria-expanded", String(open));
    };
    toggle.addEventListener("click", () => { item.removeAttribute("data-dismissed"); set(!item.hasAttribute("data-open")); });
    item.addEventListener("focusout", (e) => { if (!item.contains(e.relatedTarget)) { set(false); item.removeAttribute("data-dismissed"); } });
    item.addEventListener("pointerleave", () => item.removeAttribute("data-dismissed"));
    document.addEventListener("click", (e) => { if (!item.contains(e.target)) set(false); });
  });

  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    if (nav?.hasAttribute("data-open")) { setMenu(false); burger.focus(); }
    // Close the dropdown even while the pointer or focus is still on it (CSS opens it on :hover / :focus-within).
    document.querySelectorAll(".has-menu").forEach((m) => {
      if (!m.hasAttribute("data-open") && !m.matches(":hover, :focus-within")) return;
      m.removeAttribute("data-open");
      m.setAttribute("data-dismissed", "");
      const toggle = m.querySelector(".submenu-toggle");
      toggle.setAttribute("aria-expanded", "false");
      if (m.querySelector(".submenu")?.contains(document.activeElement)) toggle.focus();
    });
  });

  /* ---------- Site search (command palette over a static index) ---------- */
  const PAGES = [
    { t: "Home", u: "/", s: "Page", k: "welcome portfolio john ha" },
    { t: "About Me", u: "/about/", s: "Page", k: "education northeastern worldquant suffolk ueh certificate ibm badge credly marketing market research financial engineering" },
    { t: "Projects", u: "/tech/", s: "Tech", k: "tech projects github python sql pandas dbt duckdb postgres astro" },
    { t: "JOIN Order Optimization", u: "/tech/#join-order", s: "Tech", k: "dynamic programming matrix chain sql sqlite query optimizer algorithms cs 5800 v2 benchmark duckdb postgres dbt tpc-h plotly" },
    { t: "Does the database pick the right join order?", u: "/tech/join-order-bench/", s: "Tech", k: "case study join order tpc-h duckdb postgres optimizer dbt benchmark" },
    { t: "datafromzero", u: "/tech/#datafromzero", s: "Tech", k: "roadmap learn data excel sql python data engineer astro" },
    { t: "keeploop", u: "/tech/#keeploop", s: "Tech", k: "ai coding assistant claude code codex cursor gemini evaluation metric keep revert pypi pipx python" },
    { t: "Mini Wrangling for a School Decision", u: "/tech/#school-decision", s: "Tech", k: "pandas data wrangling pipeline crime universities startup veteran dash" },
    { t: "What stops a spreadsheet user from learning data?", u: "/tech/datafromzero/", s: "Tech", k: "case study datafromzero market research insights report exhibits sources mobile page speed lighthouse job postings sql python ai beginners roadmap limitations future work" },
    { t: "Can a number keep an AI coding agent honest?", u: "/tech/keeploop/", s: "Tech", k: "case study keeploop noise keep gate holdout seeds autoresearch evaluation" },
    { t: "Where should a veteran study IT?", u: "/tech/school-decision/", s: "Tech", k: "case study mini wrangling pandas crime startup rank universities shortlist decision" },
    { t: "Coffee Blog", u: "/coffee-blog/", s: "Coffee", k: "coffee lover brew guides recipes" },
    { t: "Pour Over / Flash Brew", u: "/coffee-blog/pour-over-flash-brew/", s: "Coffee", k: "v60 japanese iced coffee bloom pour" },
    { t: "AeroPress", u: "/coffee-blog/aeropress/", s: "Coffee", k: "inverted immersion pressure" },
    { t: "Espresso", u: "/coffee-blog/espresso/", s: "Coffee", k: "tds crema pressure tamp shot" },
    { t: "Vietnamese Phin", u: "/coffee-blog/vietnamese-phin/", s: "Coffee", k: "ca phe sua da condensed milk robusta" },
    { t: "Contact", u: "/contact/", s: "Page", k: "email linkedin github instagram hire internship" },
    { t: "Privacy Policy", u: "/privacy/", s: "Page", k: "privacy cookies analytics consent data" },
    { t: "Music", u: "/music/", s: "Page", k: "music soundcloud songs tracks listen" },
    { t: "Photography on Instagram", u: "https://www.instagram.com/johnha.ns/", s: "External", k: "photography photos instagram" },
  ];
  const dialog = document.querySelector("[data-search]");
  const input = dialog?.querySelector("input");
  const list = dialog?.querySelector("[data-search-results]");
  let active = 0;

  const render = () => {
    const q = input.value.trim().toLowerCase();
    const terms = q.split(/\s+/).filter(Boolean);
    const hits = PAGES.filter((p) => {
      const hay = `${p.t} ${p.s} ${p.k}`.toLowerCase();
      return terms.every((t) => hay.includes(t));
    });
    active = 0;
    list.innerHTML = hits.length
      ? hits.map((p, i) => `<li style="--i:${Math.min(i, 8)}"><a href="${p.u}" id="sr-${i}" role="option" aria-selected="${i === 0}"${p.u.startsWith("http") ? ' target="_blank" rel="noopener"' : ""}><span class="r-title">${p.t}</span><span class="r-section">${p.s}</span></a></li>`).join("")
      : `<li class="search__empty">No results for “${q.replace(/[<>&"]/g, "")}”</li>`;
    input.setAttribute("aria-activedescendant", hits.length ? "sr-0" : "");
  };
  const move = (d) => {
    const items = [...list.querySelectorAll("a")];
    if (!items.length) return;
    items[active].setAttribute("aria-selected", "false");
    active = (active + d + items.length) % items.length;
    items[active].setAttribute("aria-selected", "true");
    items[active].scrollIntoView({ block: "nearest" });
    input.setAttribute("aria-activedescendant", items[active].id);
  };
  const openSearch = () => {
    if (!dialog) return;
    if (nav?.hasAttribute("data-open")) setMenu(false);
    input.value = "";
    list.setAttribute("data-opening", ""); // stagger the first paint only
    render();
    dialog.showModal();
    input.focus();
  };

  document.querySelectorAll("[data-search-open]").forEach((b) => b.addEventListener("click", openSearch));
  input?.addEventListener("input", () => { list.removeAttribute("data-opening"); render(); });
  input?.addEventListener("keydown", (e) => {
    if (e.key === "ArrowDown") { e.preventDefault(); move(1); }
    if (e.key === "ArrowUp") { e.preventDefault(); move(-1); }
    if (e.key === "Enter") { e.preventDefault(); list.querySelectorAll("a")[active]?.click(); }
    // A search input clears itself on the first Escape and swallows it; close the dialog on the first press instead.
    if (e.key === "Escape") { e.preventDefault(); dialog.close(); }
  });
  dialog?.addEventListener("click", (e) => { if (e.target === dialog) dialog.close(); });
  document.addEventListener("keydown", (e) => {
    const typing = /^(INPUT|TEXTAREA)$/.test(document.activeElement?.tagName);
    if ((e.key === "k" && (e.metaKey || e.ctrlKey)) || (e.key === "/" && !typing)) {
      e.preventDefault();
      dialog?.open ? dialog.close() : openSearch();
    }
  });

  /* ---------- Copy email ---------- */
  document.querySelectorAll("[data-copy]").forEach((btn) => {
    const label = btn.querySelector("span");
    btn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(btn.dataset.copy);
        label.textContent = "Copied!";
      } catch {
        label.textContent = "Copy failed";
      }
      setTimeout(() => { label.textContent = "Copy"; }, 1800);
    });
  });

  /* ---------- Cookie consent (Google Consent Mode v2) ---------- */
  const banner = document.querySelector("[data-consent]");
  if (banner) {
    const KEY = "cookie-consent";
    const YEAR = 365 * 24 * 60 * 60 * 1000;
    const prefs = banner.querySelector("[data-consent-prefs]");
    const analyticsBox = banner.querySelector("[data-consent-analytics]");
    const customizeBtn = banner.querySelector("[data-consent-customize]");
    const saveBtn = banner.querySelector("[data-consent-save]");
    const gtagSafe = (...args) => { if (typeof window.gtag === "function") window.gtag(...args); };

    const read = () => {
      try {
        const c = JSON.parse(localStorage.getItem(KEY) || "null");
        return c && c.v === 1 && Date.now() - c.ts < YEAR ? c : null;
      } catch { return null; }
    };

    // Remove Google Analytics cookies on this domain and its parent (e.g. johnha.info).
    const clearAnalyticsCookies = () => {
      const host = location.hostname;
      const domains = ["", host, "." + host, "." + host.split(".").slice(-2).join(".")];
      document.cookie.split(";").map((c) => c.split("=")[0].trim())
        .filter((name) => name === "_ga" || name.startsWith("_ga_"))
        .forEach((name) => domains.forEach((d) => {
          document.cookie = `${name}=; Max-Age=0; path=/${d ? "; domain=" + d : ""}`;
        }));
    };

    const setPrefsOpen = (open) => {
      prefs.hidden = !open;
      saveBtn.hidden = !open;
      customizeBtn.hidden = open;
      customizeBtn.setAttribute("aria-expanded", String(open));
    };

    const close = () => {
      banner.classList.remove("is-open");
      banner.hidden = true;
    };

    const show = ({ withPrefs = false, focus = false } = {}) => {
      analyticsBox.checked = !!(read() || {}).analytics;
      setPrefsOpen(withPrefs);
      banner.hidden = false;
      requestAnimationFrame(() => banner.classList.add("is-open"));
      if (focus) (withPrefs ? analyticsBox : banner.querySelector("[data-consent-accept]")).focus();
    };

    const save = (analytics) => {
      try { localStorage.setItem(KEY, JSON.stringify({ v: 1, analytics, ts: Date.now() })); } catch {}
      gtagSafe("consent", "update", { analytics_storage: analytics ? "granted" : "denied" });
      if (!analytics) clearAnalyticsCookies();
      close();
    };

    banner.querySelector("[data-consent-accept]").addEventListener("click", () => save(true));
    banner.querySelector("[data-consent-reject]").addEventListener("click", () => save(false));
    saveBtn.addEventListener("click", () => save(analyticsBox.checked));
    customizeBtn.addEventListener("click", () => { setPrefsOpen(true); analyticsBox.focus(); });
    document.querySelectorAll("[data-consent-open]").forEach((b) =>
      b.addEventListener("click", () => show({ withPrefs: true, focus: true })));
    banner.addEventListener("keydown", (e) => {
      // Esc closes only when a choice already exists (reopened from Cookie settings).
      if (e.key === "Escape" && read()) close();
    });

    // Wait for web fonts so the fixed banner doesn't grow (and shift) when the web font swaps in.
    if (!read()) (document.fonts?.ready || Promise.resolve()).then(() => show());
  }

  /* ---------- Click-to-load embeds: no third-party cookies until the visitor asks ---------- */
  document.querySelectorAll("[data-embed]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const frame = document.createElement("iframe");
      frame.src = btn.dataset.embed;
      frame.title = btn.dataset.embedTitle;
      frame.allow = btn.dataset.embedAllow || "autoplay; encrypted-media";
      frame.referrerPolicy = "strict-origin-when-cross-origin"; // YouTube refuses embeds that send no referrer
      btn.replaceWith(frame);
      frame.focus();
    });
  });

  /* ---------- Music sides: two tabs show one side at a time; #side-b links straight to Side B ---------- */
  const sides = document.querySelector("[data-sides]");
  if (sides) {
    const root = sides.closest("[data-music]");
    const tabs = [...sides.querySelectorAll('[role="tab"]')];
    const panels = tabs.map((t) => document.getElementById(t.getAttribute("aria-controls")));
    panels.forEach((p, i) => { p.setAttribute("role", "tabpanel"); p.setAttribute("aria-labelledby", tabs[i].id); });
    const select = (i, { focus = false, remember = false } = {}) => {
      tabs.forEach((t, k) => {
        t.setAttribute("aria-selected", String(k === i));
        t.tabIndex = k === i ? 0 : -1;
        panels[k].hidden = k !== i;
      });
      root.dataset.side = i ? "b" : "a";
      if (focus) tabs[i].focus();
      if (remember) history.replaceState(null, "", "#" + panels[i].id);
    };
    tabs.forEach((t, i) => {
      t.addEventListener("click", () => select(i, { remember: true }));
      t.addEventListener("keydown", (e) => {
        const to = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[e.key];
        if (to === undefined) return;
        e.preventDefault();
        select((to + tabs.length) % tabs.length, { focus: true, remember: true });
      });
    });
    select(location.hash === "#side-b" ? 1 : 0);
    sides.hidden = false;
  }

  /* ---------- Code blocks: icon-only copy; the icon turns into a check for two seconds ---------- */
  document.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-code-copy]");
    if (!btn) return;
    const fig = btn.closest(".code"), status = fig.querySelector("[data-code-copy-status]");
    const say = (m) => { if (status) status.textContent = m; };
    if (!navigator.clipboard) return say("Copy is not available here; select the text instead.");
    navigator.clipboard.writeText(fig.querySelector("pre").textContent).then(() => {
      btn.classList.add("is-copied");
      btn.setAttribute("aria-label", "Copied");
      say("Copied to clipboard");
      clearTimeout(btn.copyTimer);
      btn.copyTimer = setTimeout(() => {
        btn.classList.remove("is-copied");
        btn.setAttribute("aria-label", "Copy code");
        say("");
      }, 2000);
    }, () => say("Copy failed; select the text instead."));
  });

  /* ---------- Zoomable Plotly charts: "Reset view" shows once the view differs from the drawn one ----------
     Chart scripts call chartReset(el, redraw) after every draw; newPlot drops listeners, so this re-binds. */
  window.chartReset = (el, redraw) => {
    let wrap = el.parentElement;
    if (!wrap.classList.contains("chart-wrap")) {
      wrap = document.createElement("div");
      wrap.className = "chart-wrap";
      el.before(wrap);
      wrap.append(el);
    }
    let btn = wrap.querySelector(".chart-reset");
    if (!btn) {
      btn = document.createElement("button");
      btn.type = "button";
      btn.className = "chart-reset";
      btn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>Reset view';
      wrap.append(btn);
    }
    const view = () => Object.keys(el._fullLayout || {})
      .filter((k) => /^[xy]axis\d*$/.test(k)).map((k) => `${k}:${el._fullLayout[k].range}`).join("|");
    const drawn = view();
    btn.hidden = true;
    // Keep keyboard focus on the chart when the button hides itself.
    btn.onclick = () => { wrap.tabIndex = -1; wrap.focus({ preventScroll: true }); btn.hidden = true; redraw(); };
    el.removeAllListeners?.("plotly_relayout");
    el.on?.("plotly_relayout", () => { btn.hidden = view() === drawn; });
  };

  /* ---------- Footer year ---------- */
  document.querySelectorAll("[data-year]").forEach((el) => { el.textContent = new Date().getFullYear(); });
})();
