// Case-study charts for datafromzero, keeploop and Mini Wrangling. Same pattern as joinbench-charts.js:
// lazy Plotly, theme-aware, a phone layout below 640px of chart width (no drag or zoom, so a swipe
// scrolls the page), and a "Reset view" button (site.js chartReset) once a desktop chart is zoomed.
// The numbers are copied from each repo, read 2026-12-10:
//   datafromzero: lessons per stage, counted from datafromzero.github.io/start/ on 2026-11-25 (docs/BRIEF.md §2)
//   keeploop: docs/proof/sweep.tsv (25 seeds, naive vs keeploop)
//   Mini Wrangling: Result.city_view() from school_decision/pipeline.py on the repo's datasets, and the
//   situational-analysis numbers from school_decision/profile.py (computed 2026-12-14)
(() => {
  const els = [...document.querySelectorAll("[data-cc-chart]")];
  if (!els.length) return;

  const PLOTLY_SRC = "/assets/vendor/plotly-basic-2.35.2.min.js";
  const PHONE = 640; // keep in step with the .cc-chart reserves in site.css

  const THEMES = {
    dark: { surface: "#121215", text: "#f4f4f5", muted: "#a8a8b1", faint: "#8a8a93", grid: "rgba(255,255,255,0.08)", dot: "rgba(168,168,177,0.6)", accent: "#34d399", zone: "rgba(52,211,153,0.08)", crema: "#e9a35b", bar: "rgba(168,168,177,0.42)" },
    light: { surface: "#ffffff", text: "#111113", muted: "#4f4f57", faint: "#66666e", grid: "rgba(0,0,0,0.08)", dot: "rgba(79,79,87,0.45)", accent: "#047857", zone: "rgba(4,120,87,0.07)", crema: "#a3561a", bar: "rgba(79,79,87,0.3)" },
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
    // Mini Wrangling, situational analysis (school_decision/profile.py)
    crimeBins: [[500, 2], [1000, 11], [1500, 42], [2000, 64], [2500, 61], [3000, 78], [3500, 50], [4000, 29], [4500, 10], [5000, 6], [5500, 4]],
    locale: [["City", 3585, 1], ["Suburb", 2298, 1], ["Town", 927, 1], ["Rural", 570, 0], ["No code", 424, 0]],
    csDegrees: [["Awards some", 2954, 1], ["Awards none", 4132, 0], ["Missing", 718, 0]],
    funnel: [["In the dataset", 7804], ["Urban", 6810], ["… with CS / IT degrees", 2666], ["… and a CS / IT bachelor’s", 1682], ["… in a safe city", 252], ["… in a top startup metro", 23]],
    // [metro, rank, total crime rate or null, status: 2 passes, 1 above the median, 0 no usable crime row]
    topMetros: [["Austin, TX", 1, 2960.5, 2], ["Miami, FL", 2, 3795.9, 1], ["San Jose, CA", 3, 2568.2, 2], ["Los Angeles, CA", 4, 2740.0, 2], ["Denver, CO", 5, null, 0],
      ["San Francisco, CA", 6, 4085.4, 1], ["New York, NY", 7, null, 0], ["Houston, TX", 8, null, 0], ["San Diego, CA", 9, 2253.9, 2], ["San Antonio, TX", 10, 4389.5, 1]],
    // [city, 0.4 × safety score, 0.6 × startup score, universities]
    composite: [["San Jose, CA", 0.262, 0.569, 2], ["Austin, TX", 0.201, 0.6, 8], ["Los Angeles, CA", 0.24, 0.554, 5], ["San Diego, CA", 0.305, 0.477, 8]],
    // safety percentile and its crime-rate cutoff; per city, the first percentile it passes at and its universities
    cutoffs: [[20, 2178.7], [25, 2294.5], [30, 2392.3], [35, 2576.7], [40, 2740.1], [45, 2839.9], [50, 2979.4], [55, 3072.1], [60, 3196.0], [65, 3330.9], [70, 3448.1], [75, 3615.5]],
    passFrom: [["San Diego, CA", 25, 8], ["Los Angeles, CA", 40, 5], ["San Jose, CA", 35, 2], ["Austin, TX", 50, 8]],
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
    const unsafeTop = (r) => r[1] >= DATA.crimeCut && r[2] <= DATA.rankCut, other = (r) => !pass(r) && !unsafeTop(r);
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
        { type: "scatter", mode: "markers", name: "Fails a rule", x: c.filter(other).map((r) => r[1]), y: c.filter(other).map((r) => r[2]), text: c.filter(other).map((r) => r[0]), customdata: c.filter(other).map((r) => r[3]), marker: { color: t.dot, size: phone ? 7 : 9 }, hovertemplate: hover },
        { type: "scatter", mode: "markers", name: "Top startup metro, above the median", x: c.filter(unsafeTop).map((r) => r[1]), y: c.filter(unsafeTop).map((r) => r[2]), text: c.filter(unsafeTop).map((r) => r[0]), customdata: c.filter(unsafeTop).map((r) => r[3]), marker: { color: t.crema, size: phone ? 9 : 11, line: { color: t.surface, width: 1 } }, hovertemplate: hover },
        { type: "scatter", mode: phone ? "markers" : "markers+text", name: "Safe and top startup metro", x: c.filter(pass).map((r) => r[1]), y: c.filter(pass).map((r) => r[2]), text: c.filter(pass).map((r) => r[0]), customdata: c.filter(pass).map((r) => r[3]), textposition: c.filter(pass).map((r) => (r[0] === "San Jose, CA" ? "middle left" : r[0] === "Los Angeles, CA" ? "bottom right" : "middle right")), textfont: { color: t.text, size: 12 }, marker: { color: t.accent, size: phone ? 11 : 13, line: { color: t.surface, width: 1.5 } }, hovertemplate: hover },
      ],
    };
  }

  // Mini Wrangling: a horizontal bar chart for counts. rows: [label, value, key?]. Static: nothing to zoom.
  function hbars(t, phone, rows, height, unit, left) {
    const layout = base(t, phone, height, false);
    layout.showlegend = false;
    layout.margin = { l: left, r: 56, t: 8, b: 8 };
    layout.xaxis = axis(t, true, { showticklabels: false, showgrid: false, range: [0, Math.max(...rows.map((r) => r[1])) * 1.02] });
    layout.yaxis = axis(t, true, { showgrid: false, categoryorder: "array", categoryarray: rows.map((r) => r[0]).reverse(), tickfont: { color: t.muted, size: 12 } });
    layout.bargap = 0.32;
    return {
      layout,
      traces: [{
        type: "bar", orientation: "h", y: rows.map((r) => r[0]), x: rows.map((r) => r[1]),
        marker: { color: rows.map((r) => (r[2] ? t.accent : t.bar)) },
        text: rows.map((r) => r[1].toLocaleString("en-US")), textposition: "outside", cliponaxis: false,
        textfont: { color: t.text, size: 12 }, hovertemplate: `%{y}: %{x:,} ${unit}<extra></extra>`,
      }],
    };
  }

  // Mini Wrangling, Exhibit 1: areas per 500-wide band of total crime rate, the median band highlighted.
  function crimeHist(t, phone) {
    const b = DATA.crimeBins, inMedian = (r) => r[0] <= DATA.crimeCut && DATA.crimeCut < r[0] + 500;
    const layout = base(t, phone, 320, false);
    layout.showlegend = false;
    layout.margin = { l: 44, r: 8, t: 24, b: 48 };
    layout.bargap = 0.08;
    layout.xaxis = axis(t, true, { title: title(t, "total crime rate per 100k residents"), range: [500, 6000], dtick: phone ? 1500 : 1000, tickformat: ",d", showgrid: false });
    layout.yaxis = axis(t, true, { title: title(t, "areas"), dtick: 20 });
    layout.shapes = [{ type: "line", x0: DATA.crimeCut, x1: DATA.crimeCut, yref: "paper", y0: 0, y1: 1, line: { color: t.text, width: 1, dash: "dash" } }];
    layout.annotations = [{ x: DATA.crimeCut, yref: "paper", y: 1, xanchor: "left", yanchor: "bottom", xshift: 4, showarrow: false, text: "median 2,979", font: { color: t.muted, size: 11 } }];
    return {
      layout,
      traces: [{
        type: "bar", x: b.map((r) => r[0] + 250), y: b.map((r) => r[1]), width: 500,
        customdata: b.map((r) => `${r[0].toLocaleString("en-US")}–${(r[0] + 499).toLocaleString("en-US")}`),
        marker: { color: b.map((r) => (inMedian(r) ? t.accent : t.bar)), line: { color: t.surface, width: 1 } },
        hovertemplate: "%{customdata} per 100k: %{y} areas<extra></extra>",
      }],
    };
  }

  const locale = (t, phone) => hbars(t, phone, DATA.locale, 200, "campuses", 72);
  const csDegrees = (t, phone) => hbars(t, phone, DATA.csDegrees, 136, "campuses", 100);
  function funnel(t, phone) {
    const rows = DATA.funnel.map((r, i) => [r[0], r[1], i === DATA.funnel.length - 1]);
    const chart = hbars(t, phone, rows, 260, "campuses", phone ? 160 : 180);
    chart.traces[0].customdata = DATA.funnel.map((r, i) => (i ? `${((r[1] / DATA.funnel[i - 1][1]) * 100).toFixed(1)}% of the step before` : "the full list"));
    chart.traces[0].hovertemplate = "%{y}: %{x:,} campuses<br>%{customdata}<extra></extra>";
    return chart;
  }

  // Mini Wrangling, Exhibit 4: the 1,682 eligible campuses joined to the crime table on city only, then on city and state.
  function joinKey(t, phone) {
    const y = ["City only", "City and state"];
    const layout = base(t, phone, 200, false);
    layout.legend = { ...layout.legend, xref: "container", x: 0, traceorder: "normal" };
    layout.barmode = "stack";
    layout.bargap = 0.4;
    layout.margin = { l: 104, r: 72, t: phone ? 60 : 36, b: 8 };
    layout.xaxis = axis(t, true, { showticklabels: false, showgrid: false, range: [0, 900] });
    layout.yaxis = axis(t, true, { showgrid: false, categoryorder: "array", categoryarray: [...y].reverse(), tickfont: { color: t.muted, size: 12 } });
    layout.annotations = [["City only", 867], ["City and state", 653]].map(([row, x]) => ({ x, y: row, xanchor: "left", xshift: 6, showarrow: false, text: `${x} rows`, font: { color: t.text, size: 12 } }));
    return {
      layout,
      traces: [
        { type: "bar", orientation: "h", name: "Right state", y, x: [653, 653], marker: { color: t.accent }, hovertemplate: "%{y}: %{x} right matches<extra></extra>" },
        { type: "bar", orientation: "h", name: "Wrong state, same city name", y, x: [214, 0], marker: { color: t.crema }, hovertemplate: "%{y}: %{x} wrong matches<extra></extra>" },
      ],
    };
  }

  // Mini Wrangling, Exhibit 5: the ten top startup metros and why six of them drop out.
  function topMetros(t, phone) {
    const m = DATA.topMetros, label = (r) => `#${r[1]} ${phone ? r[0].replace(/, ..$/, "") : r[0]}`;
    const layout = base(t, phone, 380, false);
    layout.legend = { ...layout.legend, xref: "container", x: 0 };
    layout.margin = { l: phone ? 112 : 136, r: 12, t: phone ? 60 : 36, b: 44 };
    layout.bargap = 0.3;
    layout.xaxis = axis(t, true, { title: title(t, "total crime rate per 100k residents"), range: [0, 4700], dtick: phone ? 2000 : 1000, tickformat: ",d" });
    layout.yaxis = axis(t, true, { showgrid: false, categoryorder: "array", categoryarray: m.map(label).reverse(), tickfont: { color: t.muted, size: 12 } });
    layout.shapes = [{ type: "line", x0: DATA.crimeCut, x1: DATA.crimeCut, yref: "paper", y0: 0, y1: 1, line: { color: t.text, width: 1, dash: "dash" } }];
    layout.annotations = m.filter((r) => r[3] === 0).map((r) => ({ x: 0, y: label(r), xanchor: "left", xshift: 4, showarrow: false, text: "no usable crime row", font: { color: t.faint, size: 11 } }));
    const group = (status, name, color) => {
      const r = m.filter((x) => x[3] === status);
      return { type: "bar", orientation: "h", name, y: r.map(label), x: r.map((x) => x[2]), marker: { color }, hovertemplate: "%{y}: %{x:,.0f} per 100k<extra></extra>" };
    };
    return { layout, traces: [group(2, "Below the median, passes", t.accent), group(1, "Above the median", t.crema)] };
  }

  // Mini Wrangling, Exhibit 6: each candidate city's composite score, split into its weighted parts.
  function composite(t, phone) {
    const c = DATA.composite, y = c.map((r) => r[0]);
    const layout = base(t, phone, 240, false);
    layout.legend = { ...layout.legend, xref: "container", x: 0, traceorder: "normal" };
    layout.barmode = "stack";
    layout.bargap = 0.35;
    layout.margin = { l: 116, r: 48, t: phone ? 60 : 36, b: 32 };
    layout.xaxis = axis(t, true, { range: [0, 0.92], dtick: 0.2, tickformat: ".1f" });
    layout.yaxis = axis(t, true, { showgrid: false, categoryorder: "array", categoryarray: [...y].reverse(), tickfont: { color: t.muted, size: 12 } });
    layout.annotations = c.map((r) => ({ x: r[1] + r[2], y: r[0], xanchor: "left", xshift: 6, showarrow: false, text: (r[1] + r[2]).toFixed(3), font: { color: t.text, size: 12 } }));
    return {
      layout,
      traces: [
        { type: "bar", orientation: "h", name: "Startup, 60% weight", y, x: c.map((r) => r[2]), marker: { color: t.accent }, hovertemplate: "%{y}: startup part %{x:.3f}<extra></extra>" },
        { type: "bar", orientation: "h", name: "Safety, 40% weight", y, x: c.map((r) => r[1]), marker: { color: t.crema }, hovertemplate: "%{y}: safety part %{x:.3f}<extra></extra>" },
      ],
    };
  }

  // Mini Wrangling, Exhibit 7: which candidate cities pass as the safety cutoff moves (startup rule fixed).
  function sensitivity(t, phone) {
    const cut = new Map(DATA.cutoffs), pcts = DATA.cutoffs.map((r) => r[0]);
    const layout = base(t, phone, 260, false);
    layout.legend = { ...layout.legend, xref: "container", x: 0 };
    layout.margin = { l: 116, r: 12, t: phone ? 60 : 36, b: 48 };
    layout.xaxis = axis(t, true, { title: title(t, "safety cutoff, percentile of 357 cities"), range: [17, 78], dtick: phone ? 10 : 5, ticksuffix: "%" });
    layout.yaxis = axis(t, true, { showgrid: false, categoryorder: "array", categoryarray: DATA.passFrom.map((r) => r[0]).reverse(), tickfont: { color: t.muted, size: 12 } });
    layout.shapes = [{ type: "line", x0: 50, x1: 50, yref: "paper", y0: 0, y1: 1, line: { color: t.text, width: 1, dash: "dash" } }];
    const cells = (pass) => DATA.passFrom.flatMap(([city, from, n]) => pcts.filter((p) => (p >= from) === pass).map((p) => [city, p, n]));
    const trace = (pass, name, marker) => {
      const c = cells(pass);
      return {
        type: "scatter", mode: "markers", name, x: c.map((r) => r[1]), y: c.map((r) => r[0]), marker,
        customdata: c.map((r) => [cut.get(r[1]).toLocaleString("en-US"), r[2]]),
        hovertemplate: pass ? "%{y} at p%{x}: on the list, %{customdata[1]} universities<br>cutoff %{customdata[0]} per 100k<extra></extra>" : "%{y} at p%{x}: off the list<br>cutoff %{customdata[0]} per 100k<extra></extra>",
      };
    };
    return {
      layout,
      traces: [
        trace(true, "On the shortlist", { color: t.accent, size: phone ? 10 : 12, line: { color: t.surface, width: 1 } }),
        trace(false, "Off the list", { color: "rgba(0,0,0,0)", size: phone ? 7 : 9, line: { color: t.faint, width: 1.2 } }),
      ],
    };
  }

  const BUILDERS = { lessons, falseKeeps, holdout, boundary, crimeHist, locale, csDegrees, funnel, joinKey, topMetros, composite, sensitivity };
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
