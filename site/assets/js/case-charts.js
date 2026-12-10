// Case-study charts for datafromzero, keeploop and Mini Wrangling. Same pattern as joinbench-charts.js:
// lazy Plotly, theme-aware, a phone layout below 640px of chart width (no drag or zoom, so a swipe
// scrolls the page), and a "Reset view" button (site.js chartReset) once a desktop chart is zoomed.
// The numbers are copied from each repo, read 2026-12-10:
//   datafromzero: lessons per stage, counted from datafromzero.github.io/start/ on 2026-11-25 (docs/BRIEF.md §2)
//   keeploop: docs/proof/sweep.tsv (25 seeds, naive vs keeploop)
//   Mini Wrangling: Result.city_view() from school_decision/pipeline.py on the repo's datasets
(() => {
  const els = [...document.querySelectorAll("[data-cc-chart]")];
  if (!els.length) return;

  const PLOTLY_SRC = "/assets/vendor/plotly-basic-2.35.2.min.js";
  const PHONE = 640; // keep in step with the .cc-chart reserves in site.css

  const THEMES = {
    dark: { surface: "#121215", text: "#f4f4f5", muted: "#a8a8b1", faint: "#8a8a93", grid: "rgba(255,255,255,0.08)", dot: "rgba(168,168,177,0.6)", accent: "#34d399", zone: "rgba(52,211,153,0.08)" },
    light: { surface: "#ffffff", text: "#111113", muted: "#4f4f57", faint: "#66666e", grid: "rgba(0,0,0,0.08)", dot: "rgba(79,79,87,0.45)", accent: "#047857", zone: "rgba(4,120,87,0.07)" },
  };

  const DATA = {
    stages: [
      ["Excel and Sheets", 22, "Foundation"], ["SQL", 39, "Foundation"], ["Python", 28, "Foundation"], ["Advanced core", 44, "Foundation"],
      ["Data Analyst", 18, "Career track"], ["Data Engineer", 31, "Career track"], ["Data Scientist", 16, "Career track"], ["ML / AI Engineer", 10, "Career track"],
    ],
    // seed: [naive kept with no true gain, keeploop kept with no true gain, naive holdout gain, keeploop holdout gain]
    seeds: [
      [2, 0, 0.1352, 0.002], [4, 1, 0.1206, 0.1352], [4, 3, 0.1346, 0.13], [4, 0, 0.127, 0.143], [3, 0, 0.1316, 0.1352],
      [2, 0, 0.1394, 0.048], [1, 0, 0.1292, 0.143], [4, 2, 0.127, 0.143], [1, 0, 0.1312, 0.143], [2, 1, 0.1292, 0.13],
      [4, 0, 0.1206, 0.143], [3, 1, 0.1282, 0.1312], [2, 1, 0.1312, 0.1346], [2, 0, 0.1362, 0.048], [3, 0, 0.1346, 0.1352],
      [3, 0, 0.0846, 0.1352], [1, 0, 0.143, 0.048], [1, 1, 0.1352, 0.1352], [4, 1, 0.1258, 0.0412], [3, 0, 0.13, 0.1452],
      [4, 0, 0.1238, 0], [3, 0, 0.1292, 0.1352], [4, 0, 0.1316, 0.0888], [1, 0, 0.141, 0.0576], [4, 0, 0.1198, 0.143],
    ],
    // city, total crime rate per 100k, startup rank, candidate universities
    cities: [
      ["Phoenix, AZ", 3212.6, 14, 0], ["Los Angeles, CA", 2740.0, 4, 5], ["Riverside, CA", 3167.3, 18, 0], ["Sacramento, CA", 3024.8, 23, 0],
      ["San Diego, CA", 2253.9, 9, 8], ["San Francisco, CA", 4085.4, 6, 0], ["San Jose, CA", 2568.2, 3, 2], ["Washington, DC", 2253.3, 30, 0],
      ["Jacksonville, FL", 3445.2, 27, 0], ["Miami, FL", 3795.9, 2, 0], ["Orlando, FL", 3635.5, 33, 0], ["Tampa, FL", 3011.7, 20, 0],
      ["Atlanta, GA", 3470.8, 13, 0], ["Chicago, IL", 2391.5, 21, 0], ["Indianapolis, IN", 3882.0, 28, 0], ["Baltimore, MD", 3249.7, 17, 0],
      ["Detroit, MI", 2506.5, 36, 0], ["Minneapolis, MN", 2652.7, 37, 0], ["Kansas City, MO", 3481.0, 29, 0], ["St. Louis, MO", 3018.7, 38, 0],
      ["Las Vegas, NV", 3632.8, 11, 0], ["Cincinnati, OH", 3040.4, 32, 0], ["Columbus, OH", 3167.3, 12, 0], ["Philadelphia, PA", 2655.6, 31, 0],
      ["Pittsburgh, PA", 2049.2, 40, 0], ["Providence, RI", 2210.5, 34, 0], ["Nashville, TN", 3192.9, 24, 0], ["Austin, TX", 2960.5, 1, 8],
      ["Dallas, TX", 2891.9, 15, 0], ["San Antonio, TX", 4389.5, 10, 0], ["Virginia Beach, VA", 3036.4, 19, 0], ["Seattle, WA", 4176.3, 16, 0],
      ["Milwaukee, WI", 3439.1, 39, 0],
    ],
    crimeCut: 2979.4, // 50th percentile of all 357 cities' crime rates
    rankCut: 10.75, // top 25% of the 40 ranked metros
  };

  const FONT = "Google Sans, system-ui, sans-serif";
  function base(t, phone, height, zoom) {
    return {
      paper_bgcolor: "rgba(0,0,0,0)", plot_bgcolor: "rgba(0,0,0,0)", height,
      font: { family: FONT, color: t.muted, size: 12 },
      dragmode: zoom && !phone ? "zoom" : false, hovermode: "closest", showlegend: true,
      legend: { orientation: "h", x: 0, xanchor: "left", y: 1, yanchor: "bottom", font: { color: t.muted, size: 12 }, bgcolor: "rgba(0,0,0,0)" },
      hoverlabel: { bgcolor: t.surface, bordercolor: t.grid, font: { family: FONT, color: t.text, size: 12 } },
    };
  }
  const axis = (t, fixed, extra) => ({
    gridcolor: t.grid, zeroline: false, showline: false, fixedrange: fixed,
    tickfont: { color: t.faint, size: 12 }, ...extra,
  });
  const title = (t, text) => ({ text, font: { color: t.muted, size: 12 }, standoff: 8 });

  // datafromzero: lessons per stage, foundations first. Static: a bar chart has nothing to zoom.
  function lessons(t, phone) {
    const rows = DATA.stages;
    const layout = base(t, phone, phone ? 380 : 400, false);
    layout.margin = { l: phone ? 112 : 128, r: 40, t: 36, b: 36 };
    layout.xaxis = axis(t, true, { title: title(t, "lessons") });
    layout.yaxis = axis(t, true, { showgrid: false, automargin: true, categoryorder: "array", categoryarray: rows.map((s) => s[0]).reverse() });
    layout.bargap = 0.35;
    layout.legend = { ...layout.legend, xref: "container", x: 0 };
    return {
      layout,
      traces: ["Foundation", "Career track"].map((group) => {
        const r = rows.filter((s) => s[2] === group);
        return {
          type: "bar", orientation: "h", name: group, y: r.map((s) => s[0]), x: r.map((s) => s[1]),
          text: r.map((s) => s[1]), textposition: "outside", cliponaxis: false, textfont: { color: t.text, size: 12 },
          marker: { color: group === "Foundation" ? t.accent : t.dot },
          hovertemplate: `%{y}: %{x} lessons<extra>${group}</extra>`,
        };
      }),
    };
  }

  // keeploop: changes kept with no true gain, seed by seed.
  function falseKeeps(t, phone) {
    const x = DATA.seeds.map((_, i) => i + 1);
    const layout = base(t, phone, phone ? 340 : 380, true);
    layout.margin = { l: 48, r: 8, t: 36, b: 44 };
    layout.xaxis = axis(t, phone, { title: title(t, "seed"), range: [0.3, 25.7], dtick: phone ? 4 : 2 });
    layout.yaxis = axis(t, phone, { title: title(t, "kept, no true gain"), range: [-0.4, 4.6], dtick: 1 });
    return {
      layout,
      traces: [["Naive loop", 0, -0.14, t.dot], ["keeploop", 1, 0.14, t.accent]].map(([name, k, dx, color]) => ({
        type: "scatter", mode: "markers", name, x: x.map((s) => s + dx), y: DATA.seeds.map((r) => r[k]),
        customdata: x, marker: { color, size: phone ? 8 : 10, line: { color: t.surface, width: 1 } },
        hovertemplate: `${name}<br>seed %{customdata}: %{y} kept with no true gain<extra></extra>`,
      })),
    };
  }

  // keeploop: holdout gain per seed, naive against keeploop. Above the diagonal, keeploop did better.
  function holdout(t, phone) {
    const layout = base(t, phone, phone ? 380 : 440, true);
    layout.margin = { l: 68, r: 8, t: 36, b: 48 };
    layout.xaxis = axis(t, phone, { title: title(t, phone ? "naive gain" : "naive loop · holdout gain"), range: [-0.01, 0.16], tickformat: "+.2f" });
    layout.yaxis = axis(t, phone, { title: title(t, phone ? "keeploop gain" : "keeploop · holdout gain"), range: [-0.01, 0.16], tickformat: "+.2f" });
    return {
      layout,
      traces: [
        { type: "scatter", mode: "lines", name: "Equal gain", x: [-0.01, 0.16], y: [-0.01, 0.16], line: { color: t.faint, width: 1, dash: "dot" }, hoverinfo: "skip" },
        {
          type: "scatter", mode: "markers", name: "One seed", x: DATA.seeds.map((r) => r[2]), y: DATA.seeds.map((r) => r[3]),
          customdata: DATA.seeds.map((_, i) => i + 1), marker: { color: t.accent, size: phone ? 9 : 11, opacity: 0.85, line: { color: t.surface, width: 1 } },
          hovertemplate: "seed %{customdata}<br>naive %{x:+.4f}<br>keeploop %{y:+.4f}<extra></extra>",
        },
      ],
    };
  }

  // Mini Wrangling: every city with both a crime rate and a startup rank; rank 1 at the top.
  function boundary(t, phone) {
    const c = DATA.cities, pass = (r) => r[1] < DATA.crimeCut && r[2] <= DATA.rankCut;
    const layout = base(t, phone, phone ? 420 : 480, true);
    layout.margin = { l: 52, r: 8, t: 36, b: 48 };
    layout.xaxis = axis(t, phone, { title: title(t, "total crime rate per 100k residents"), range: [1900, 4550], tickformat: ",d" });
    layout.yaxis = axis(t, phone, { title: title(t, "startup rank (1 = best)"), range: [42, -1], dtick: 10 });
    layout.shapes = [
      { type: "rect", x0: 1900, x1: DATA.crimeCut, y0: -1, y1: DATA.rankCut, fillcolor: t.zone, line: { width: 0 }, layer: "below" },
      { type: "line", x0: DATA.crimeCut, x1: DATA.crimeCut, yref: "paper", y0: 0, y1: 1, line: { color: t.faint, width: 1, dash: "dash" } },
      { type: "line", xref: "paper", x0: 0, x1: 1, y0: DATA.rankCut, y1: DATA.rankCut, line: { color: t.faint, width: 1, dash: "dash" } },
    ];
    layout.annotations = [
      { x: DATA.crimeCut, y: 41, xanchor: "left", xshift: 4, showarrow: false, text: "median crime rate", font: { color: t.faint, size: 11 } },
      { xref: "paper", x: 1, y: DATA.rankCut, xanchor: "right", yanchor: "top", yshift: -2, showarrow: false, text: "top 25% of metros", font: { color: t.faint, size: 11 } },
    ];
    const hover = "<b>%{text}</b><br>%{x:,.0f} crimes per 100k<br>startup rank #%{y}<br>candidate universities: %{customdata}<extra></extra>";
    return {
      layout,
      traces: [
        { type: "scatter", mode: "markers", name: "Fails a rule", x: c.filter((r) => !pass(r)).map((r) => r[1]), y: c.filter((r) => !pass(r)).map((r) => r[2]), text: c.filter((r) => !pass(r)).map((r) => r[0]), customdata: c.filter((r) => !pass(r)).map((r) => r[3]), marker: { color: t.dot, size: phone ? 7 : 9 }, hovertemplate: hover },
        { type: "scatter", mode: phone ? "markers" : "markers+text", name: "Safe and top startup metro", x: c.filter(pass).map((r) => r[1]), y: c.filter(pass).map((r) => r[2]), text: c.filter(pass).map((r) => r[0]), customdata: c.filter(pass).map((r) => r[3]), textposition: c.filter(pass).map((r) => (r[0] === "San Jose, CA" ? "middle left" : r[0] === "Los Angeles, CA" ? "bottom right" : "middle right")), textfont: { color: t.text, size: 12 }, marker: { color: t.accent, size: phone ? 11 : 13, line: { color: t.surface, width: 1.5 } }, hovertemplate: hover },
      ],
    };
  }

  const BUILDERS = { lessons, falseKeeps, holdout, boundary };
  const ZOOM = new Set(["falseKeeps", "holdout", "boundary"]);
  const drawn = new Set();
  let plotly = null;

  function render(el, fresh) {
    const t = THEMES[document.documentElement.dataset.theme === "light" ? "light" : "dark"];
    const phone = el.clientWidth < PHONE, kind = el.dataset.ccChart;
    const { traces, layout } = BUILDERS[kind](t, phone);
    window.Plotly[drawn.has(el) && !fresh ? "react" : "newPlot"](el, traces, layout, {
      displayModeBar: false, responsive: true, scrollZoom: false, doubleClick: phone || !ZOOM.has(kind) ? false : "reset",
    }).then(() => { if (ZOOM.has(kind)) window.chartReset?.(el, () => render(el, true)); });
    el.dataset.layout = phone ? "phone" : "desktop";
    drawn.add(el);
  }

  const ready = () => {
    plotly ||= window.Plotly ? Promise.resolve() : new Promise((ok, fail) => {
      const s = document.createElement("script");
      s.src = PLOTLY_SRC; s.onload = ok; s.onerror = fail;
      document.head.appendChild(s);
    });
    return plotly;
  };
  const show = (el) => ready().then(() => render(el));
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (e.isIntersecting) { io.unobserve(e.target); show(e.target); }
    }), { rootMargin: "400px 0px" });
    els.forEach((el) => io.observe(el));
  } else {
    els.forEach(show);
  }

  new MutationObserver(() => drawn.forEach((el) => render(el))).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  addEventListener("resize", () => drawn.forEach((el) => {
    if ((el.clientWidth < PHONE ? "phone" : "desktop") !== el.dataset.layout) render(el);
  }));
})();
