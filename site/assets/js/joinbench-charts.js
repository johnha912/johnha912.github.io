// join-order-bench case study: three Plotly charts drawn from the repo's own results
// (site/assets/data/join-order-bench.json, exported by docs/tools/joinbench-data.py).
// Lazy-loaded, theme-aware, and a phone layout below 640px of chart width: no drag or zoom,
// so a swipe scrolls the page; a tap still shows a point's value.
(() => {
  const els = [...document.querySelectorAll("[data-jb-chart]")];
  if (!els.length) return;

  const PLOTLY_SRC = "/assets/vendor/plotly-basic-2.35.2.min.js";
  const DATA_SRC = "/assets/data/join-order-bench.json";
  const PHONE = 640; // keep in step with the .jb-chart reserves in site.css
  const NAMES = { duckdb: "DuckDB", postgres: "Postgres" };

  const THEMES = {
    dark: {
      surface: "#121215", text: "#f4f4f5", muted: "#a8a8b1", faint: "#8a8a93",
      grid: "rgba(255,255,255,0.08)", dot: "rgba(168,168,177,0.55)",
      dp: "#34d399", engine: "#e9a35b", ltr: "#f4f4f5",
    },
    light: {
      surface: "#ffffff", text: "#111113", muted: "#4f4f57", faint: "#66666e",
      grid: "rgba(0,0,0,0.08)", dot: "rgba(79,79,87,0.40)",
      dp: "#047857", engine: "#a3561a", ltr: "#111113",
    },
  };

  // Deterministic jitter, so a re-render (theme switch, resize) never reshuffles the dots.
  const jitter = (i) => ((Math.sin(i * 12.9898) * 43758.5453) % 1) * 0.36;
  // Break a snake_case chain name after underscores into lines of at most ~12 characters (as report.py does).
  const wrap = (name) => {
    const lines = [];
    let line = "";
    name.split("_").forEach((part) => {
      const piece = line ? `_${part}` : part;
      if (line && line.length + piece.length > 12) { lines.push(`${line}_`); line = part; } else line += piece;
    });
    return [...lines, line].join("<br>");
  };

  function base(t, phone, height) {
    return {
      paper_bgcolor: "rgba(0,0,0,0)", plot_bgcolor: "rgba(0,0,0,0)",
      font: { family: "Google Sans, system-ui, sans-serif", color: t.muted, size: 12 },
      height, showlegend: true, dragmode: phone ? false : "zoom",
      legend: { orientation: "h", x: 0, xanchor: "left", y: 1, yanchor: "bottom", yref: "paper", font: { color: t.muted, size: 12 }, bgcolor: "rgba(0,0,0,0)" },
      hoverlabel: { bgcolor: t.surface, bordercolor: t.grid, font: { family: "Google Sans, system-ui, sans-serif", color: t.text, size: 12 } },
    };
  }
  const axis = (t, phone, extra) => ({
    gridcolor: t.grid, zeroline: false, showline: false, fixedrange: phone,
    tickfont: { color: t.faint, size: phone ? 10 : 12 }, ...extra,
  });

  // 1. Every join order, measured: one dot per forced order, the three picks on top.
  function spread(d, t, phone) {
    const traces = [], layout = base(t, phone, phone ? 700 : 720);
    const gap = phone ? 0.2 : 0.12, h = (1 - gap) / 2;
    d.engines.forEach((engine, e) => {
      const x = e ? "x2" : "x", y = e ? "y2" : "y";
      const rs = d.plans.filter((r) => r.e === e);
      const forced = rs.filter((r) => !r.eng);
      traces.push({
        type: "scatter", mode: "markers", xaxis: x, yaxis: y, name: "Any join order", legendgroup: "all", showlegend: e === 0,
        x: forced.map((r, i) => r.c + jitter(i + e * 97) - 0.18), y: forced.map((r) => r.ms), text: forced.map((r) => r.p),
        marker: { color: t.dot, size: phone ? 6 : 8 },
        hovertemplate: "%{text}<br>%{y:,.1f} ms<extra></extra>",
      });
      [["dp", "DP pick", t.dp, "star"], ["eng", "Engine optimizer", t.engine, "diamond"], ["ltr", "Left-to-right", t.ltr, "x-thin"]].forEach(([k, name, color, symbol]) => {
        const hit = rs.filter((r) => r[k]);
        traces.push({
          type: "scatter", mode: "markers", xaxis: x, yaxis: y, name, legendgroup: k, showlegend: e === 0,
          x: hit.map((r) => r.c), y: hit.map((r) => r.ms), text: hit.map((r) => r.p),
          marker: { color, symbol, size: phone ? 13 : 15, line: { color: symbol === "x-thin" ? color : t.surface, width: symbol === "x-thin" ? 2.5 : 1.5 } },
          hovertemplate: `${name}<br>%{text}<br>%{y:,.1f} ms<extra></extra>`,
        });
      });
      const top = 1 - e * (h + gap);
      layout[e ? "yaxis2" : "yaxis"] = axis(t, phone, { type: "log", domain: [top - h, top], anchor: x, title: { text: `${NAMES[engine]} · ms (log)`, font: { color: t.muted, size: 12 }, standoff: 6 } });
      layout[e ? "xaxis2" : "xaxis"] = axis(t, phone, {
        anchor: y, range: [-0.5, d.chains.length - 0.5], tickvals: d.chains.map((_, i) => i),
        ticktext: d.chains.map((c) => (phone ? wrap(c) : c)), showgrid: false, tickangle: 0,
      });
    });
    layout.margin = { l: phone ? 48 : 64, r: 8, t: phone ? 72 : 48, b: phone ? 64 : 36 };
    layout.hovermode = "closest";
    return { traces, layout };
  }

  // 2. Does the cost model predict runtime? One panel per engine x chain, Spearman rho on each.
  // Desktop: engines as rows, chains as columns. Phone: chains as rows (one label each), engines as columns.
  function model(d, t, phone) {
    const cols = phone ? d.engines.length : d.chains.length, rows = phone ? d.chains.length : d.engines.length;
    const layout = base(t, phone, phone ? 1040 : 640), traces = [], annotations = [];
    const hg = phone ? 0.14 : 0.05, vg = phone ? 0.12 : 0.2;
    const w = (1 - hg * (cols - 1)) / cols, h = (1 - vg * (rows - 1)) / rows;
    const cells = [];
    if (phone) d.chains.forEach((_, c) => d.engines.forEach((_, e) => cells.push([e, c])));
    else d.engines.forEach((_, e) => d.chains.forEach((_, c) => cells.push([e, c])));
    cells.forEach(([e, c], i) => {
      const n = i + 1, row = Math.floor(i / cols), col = i % cols, sfx = n === 1 ? "" : n;
      const x0 = col * (w + hg), y1 = 1 - row * (h + vg);
      const forced = d.plans.filter((r) => r.e === e && r.c === c && !r.eng);
      [[false, "Any join order", t.dot, "circle", phone ? 6 : 7], [true, "DP pick", t.dp, "star", phone ? 12 : 14]].forEach(([dp, name, color, symbol, size]) => {
        const pts = forced.filter((r) => r.dp === dp);
        traces.push({
          type: "scatter", mode: "markers", xaxis: `x${sfx}`, yaxis: `y${sfx}`, name, legendgroup: name, showlegend: i === 0,
          x: pts.map((r) => r.cost), y: pts.map((r) => r.ms), text: pts.map((r) => r.p),
          marker: { color, symbol, size, line: { color: t.surface, width: dp ? 1.5 : 0 } },
          hovertemplate: "%{text}<br>model cost %{x:,.0f}<br>%{y:,.1f} ms<extra></extra>",
        });
      });
      layout[`xaxis${sfx}`] = axis(t, phone, { type: "log", domain: [x0, x0 + w], anchor: `y${sfx}`, nticks: phone ? 3 : 4, tickangle: 0 });
      layout[`yaxis${sfx}`] = axis(t, phone, { type: "log", domain: [y1 - h, y1], anchor: `x${sfx}`, nticks: 4 });
      const engine = NAMES[d.engines[e]], rho = `ρ = ${d.rho[`${e}-${c}`].toFixed(2)}`;
      annotations.push({
        xref: "paper", yref: "paper", x: x0, y: y1, xanchor: "left", yanchor: "bottom", yshift: 4, align: "left", showarrow: false,
        text: phone ? `${engine} · <b>${rho}</b>` : `${engine} · ${d.chains[c]}<br><b>${rho}</b>`,
        font: { color: t.muted, size: 11 },
      });
      if (phone && col === 0) annotations.push({
        xref: "paper", yref: "paper", x: 0, y: y1, xanchor: "left", yanchor: "bottom", yshift: 24, showarrow: false,
        text: d.chains[c], font: { color: t.text, size: 12 },
      });
    });
    layout.annotations = annotations;
    layout.margin = { l: phone ? 36 : 48, r: 8, t: phone ? 96 : 96, b: 32 };
    layout.legend.y = 1 + (phone ? 52 : 60) / (layout.height - layout.margin.t - layout.margin.b);
    layout.hovermode = "closest";
    return { traces, layout };
  }

  // 3. Row estimates vs reality: every sub-chain's estimate against its true count.
  function cards(d, t, phone) {
    const xs = d.cards.map((r) => Math.max(r.act, 1)), ys = d.cards.map((r) => Math.max(r.est, 1));
    const lo = Math.min(...xs, ...ys), hi = Math.max(...xs, ...ys);
    const layout = base(t, phone, phone ? 400 : 460);
    layout.xaxis = axis(t, phone, { type: "log", title: { text: "actual rows (log)", font: { color: t.muted, size: 12 } } });
    layout.yaxis = axis(t, phone, { type: "log", title: { text: "estimated rows (log)", font: { color: t.muted, size: 12 } } });
    layout.margin = { l: phone ? 52 : 64, r: 8, t: 40, b: 48 };
    layout.hovermode = "closest";
    return {
      layout,
      traces: [
        { type: "scatter", mode: "lines", x: [lo, hi], y: [lo, hi], name: "Perfect estimate", line: { color: t.faint, width: 1, dash: "dot" }, hoverinfo: "skip" },
        {
          type: "scatter", mode: "markers", name: "Sub-chain", x: xs, y: ys,
          text: d.cards.map((r) => `${d.chains[r.chain]}<br>${r.span}`),
          marker: { color: t.dp, size: phone ? 8 : 10, line: { color: t.surface, width: 1 } },
          hovertemplate: "%{text}<br>actual %{x:,.0f}<br>estimated %{y:,.0f}<extra></extra>",
        },
      ],
    };
  }

  const BUILDERS = { spread, model, cards };
  let data = null, plotly = null;
  const drawn = new Set();

  // fresh: Reset view redraws from scratch, so every axis returns to the drawn ranges.
  function render(el, fresh) {
    const t = THEMES[document.documentElement.dataset.theme === "light" ? "light" : "dark"];
    const phone = el.clientWidth < PHONE;
    const { traces, layout } = BUILDERS[el.dataset.jbChart](data, t, phone);
    window.Plotly[drawn.has(el) && !fresh ? "react" : "newPlot"](el, traces, layout, {
      displayModeBar: false, responsive: true, scrollZoom: false, doubleClick: phone ? false : "reset",
    }).then(() => window.chartReset?.(el, () => render(el, true)));
    el.dataset.layout = phone ? "phone" : "desktop";
    drawn.add(el);
  }

  const script = (src) => new Promise((ok, fail) => {
    const s = document.createElement("script");
    s.src = src; s.onload = ok; s.onerror = fail;
    document.head.appendChild(s);
  });
  const ready = () => {
    plotly ||= Promise.all([
      window.Plotly ? null : script(PLOTLY_SRC),
      fetch(DATA_SRC).then((r) => r.json()).then((j) => { data = j; }),
    ]);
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

  // Re-theme when the Dark / Light switch flips; switch layouts when the chart crosses 640px.
  new MutationObserver(() => drawn.forEach(render)).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  addEventListener("resize", () => drawn.forEach((el) => {
    if ((el.clientWidth < PHONE ? "phone" : "desktop") !== el.dataset.layout) render(el);
  }));
})();
