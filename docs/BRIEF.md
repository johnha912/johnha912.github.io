# BRIEF.md — Portfolio Rebuild Master Brief

> **This file is the master brief for rebuilding johnha.info. It lives at `docs/BRIEF.md`; the root `CLAUDE.md` imports it, so Claude Code loads it automatically and every agent on this project treats it as the single source of truth. If anything in this brief conflicts with an agent's instructions, this brief wins.** Repo layout: the published site is `site/`, project docs (this brief, `DESIGN.md`, `STATUS.md`, `TOOLS.md`, …) are in `docs/`, and agents/skills are in `.claude/`.

---

## 1. Mission

Rebuild **johnha.info** — currently a Google Sites site — as a modern, 2026-style personal portfolio: fully static, hosted on **GitHub Pages** with the custom domain `johnha.info`, built and maintained by a Claude Code agent team.

Keep the old site's spirit and sections (Home, About, Tech, Coffee, Music, Photography, Contact). Dramatically upgrade the design, performance, and polish. The site should feel current in 2026, load fast on a phone, and keep the old site's familiar structure — with John's projects presented properly on their own page instead of scattered across external links.

## 2. Owner facts (the ONLY facts content may use)

Content agents may **only** use the facts in this section. If a fact is missing, **flag it to the owner — never invent it.** No made-up job titles, dates, metrics, testimonials, or employers. Ever.

**Identity**
- Name: Nguyen "John" Ha
- GitHub: github.com/johnha912
- Socials: LinkedIn (linkedin.com/in/nguyenha912), GitHub (github.com/johnha912), Instagram (instagram.com/johnha.ns)
- Kaggle: kaggle.com/johnha9 (owner-provided 2026-10-27; shown on About under "Badge & Profile")
- Email: johnha0912@gmail.com (owner-provided 2026-10-07 for the Contact page `mailto:` button)
- Music: soundcloud.com/johnhamusic (from the old site)
- YouTube: youtube.com/@FocusWithMeMusic, channel "Focus With Me" (owner-provided 2026-12-13): long focus and sleep mixes (lofi, jazz, boom bap) plus spoken "Sleepy Ramblings" bedtime episodes. The owner makes the music with AI tools and refines each piece over many rounds (owner, 2026-12-13); the Music page may state that plainly as a fact. Only the music videos appear on the site; the Sleepy Ramblings talk episodes do not (owner delegated the call, 2026-12-13).

**Current focus**
- MS Computer Science student at Northeastern University, Silicon Valley campus, transitioning from a business/marketing background (years in market research) into data.
- Targeting **data engineering / data analyst internships for Summer 2027**.
- Codes in Python (pandas, NumPy, Streamlit) and SQL.
- Completed the **IBM AI Engineering Professional Certificate** (Coursera credential link on the old About page).
- The old About page also lists **edX: Computer Science for Python Programming by Harvard CS50** and a **Credly** badge profile: credly.com/users/johnha912 (owner-confirmed URL 2026-10-07; the old URL nguyen-ha.c94c0c16 is dead). ⚠️ The CS50 entry is shown on the new About page pending the owner's confirmation at GATE 1.

**Education** (use exactly these; note the Northeastern date correction)
- Northeastern University, Silicon Valley — MSc Computer Science, **2025 – 2028 (expected)**. ⚠️ The old site says 2025–2027; that is wrong — John graduates after Spring 2028. Always use "2025 – 2028 (expected)".
- WorldQuant University (Remote) — MSc Financial Engineering, 2023–2025
- Suffolk University, Boston — MSc Marketing, 2018–2020
- University of Economics Ho Chi Minh City (UEH) — BS International Business, 2013–2017

**Projects shown on the Tech page, in this order** (order changed 2026-12-09: JOIN first, keeploop stays third; owner decision 2026-11-13: show only public repos related to a data engineering career; no "featured" or "Earlier work" labels; facts below are from each repo's README, read 2026-11-13)

1. **JOIN Order Optimization** — two versions; since Option A (2026-12-09) the card carries "Read more" (to the case study) and a star link to v2, and the case study links v1; earlier both versions had a GitHub button (owner request 2026-10-08). The internal case study at `/tech/join-order-bench/` (owner decision 2026-12-09) that absorbs the old Plotly report formerly at johnha.info/join-order-bench/ (that report page is retired; `site/join-order-bench/` redirects to the case study once the join-order-bench repo stops publishing its own Pages site).
   - **v1, Summer 2026** — github.com/johnha912/JoinOrderOptimizationDP. CS 5800 Algorithms, Northeastern University, with teammate Yanglin "Elliot" Hu (formal byline: Nguyen Ha and Yanglin Hu; never "John and Yanglin"). Chain-query join-order optimizer using the Θ(n³) matrix-chain DP, compared against greedy and left-to-right heuristics on four real SQLite databases (Northwind, Chinook, Sakila, F1DB). Repo-verified result: left-to-right does 150.88× more intermediate work than the DP optimum on Sakila.
   - **v2 (solo, Fall 2026; the repo README dates it "v2, October 2026")** — github.com/johnha912/join-order-bench. Repo README facts used on the case study: data generated with tpchgen-cli; dbt build runs 8 models and 30 key/foreign-key tests before any benchmark; CI runs the whole pipeline at SF 0.01 against a Postgres service. John's own rebuild, done alone after the course: forces and times every join order of four TPC-H chain queries on DuckDB and Postgres 17, compares the DP, greedy, and each engine's own optimizer against that brute-force ground truth; dbt-duckdb warehouse with key/foreign-key tests, GitHub Actions CI, interactive Plotly report.
2. **datafromzero** — datafromzero.github.io (owner request 2026-11-25). **John's own personal project** (owner confirmed 2026-11-25): he is its author; the site's About page tells his story (business school → market research → data) and the site footer credits Nguyen "John" Ha with his photo. The About page also says the site was built together with AI agents. The card labels it "Personal project" and calls it "my" roadmap; the `datafromzero` GitHub organization is his project's org, not a third party. *From A1 to AI*: a free, open roadmap for learning data from zero, for people who only know spreadsheets. Four foundation stages — Excel and Sheets (22 lessons), SQL (39), Python (28), advanced core (44) — then four career tracks: Data Analyst (18), Data Engineer (31), Data Scientist (16), ML / AI Engineer (10). **208 lessons published**, counted from the live roadmap page at datafromzero.github.io/start/ on 2026-11-25. Version **1.0.0** released 2026-11-25 and archived on Zenodo with a DOI, so a lesson can be cited. Built with Astro + Starlight, deployed to GitHub Pages; lesson pages ship no JavaScript beyond the framework's own and a mobile Lighthouse run (performance ≥ 90, accessibility ≥ 95) is an enforced build gate. Content CC BY 4.0, code MIT. Since Option A (2026-12-09) the card links the live site ("Read more") and stars the site repo; the two starter repos are not linked from the card. Three public repos, all under the `datafromzero` org: the site (`datafromzero/datafromzero.github.io`), the Data Engineer starter (`datafromzero/de-pipeline-starter`, which the DE track builds checkpoint by checkpoint — API and file ingestion, incremental and idempotent loads, quality gates, Airflow, dbt, Spark), and the ML starter (`datafromzero/ml-starter`). ⚠️ **The site repo's own README is stale** — it still says "in construction" and that the repo "currently holds the design handoff and the specification". The facts above come from the live site and `CHANGELOG.md`, not that README; re-read both rather than the README when updating this card.
3. **keeploop** — github.com/johnha912/keeploop (PyPI: pypi.org/project/keeploop). A small open-source Python tool that makes AI coding assistants prove their work. The AI proposes one change at a time, an evaluation script the user approves scores it, and the change is kept only if it beats the best score by more than the evaluation's own measured noise; otherwise it is reverted and a lesson is logged. Works with Claude Code, Codex, Cursor and Gemini CLI, has no dependencies, installs from PyPI (`pipx install keeploop`), MIT license. Stack: Python 3.10+, git, pytest, GitHub Actions. The card carries no role label (owner decision 2026-11-13). It is developer tooling for AI-assisted work, not a data pipeline: never call it one.
4. **Mini Wrangling for a School Decision** — github.com/johnha912/mini-wrangling-for-school-decision. A self-initiated personal project, not coursework (owner decision 2026-11-13). A reproducible pandas pipeline that joins crime statistics, university program and location data, and startup-metro rankings to shortlist universities for a military veteran pursuing IT / MIS programs: 7,804 universities → 23 candidates in 4 cities (San Jose, Austin, Los Angeles, San Diego). Stack: Python, pandas, Plotly Dash, pytest, GitHub Actions. The README's AI Disclosure says it was built with Claude Code: the author chose the scenario, datasets and criteria and wrote the original analysis; the AI refactored it into the package, CLI, charts, app, tests and CI.

**Case-study facts (repos read 2026-12-10; used on the three case studies added that day)**
- datafromzero: the repo's SPEC says the audience knows only Microsoft Office and most read on phones; every lesson's metadata (objectives, prerequisites, time, level, last-reviewed date, sources) is required and enforced by schema at build time; CI checks the prerequisite graph; exercise solutions sit under each exercise in a `<details>` that works without JavaScript. Version 1.0.0's DOI is 10.5281/zenodo.24523881. Since 2026-12-10 the case study no longer quotes lesson front matter or counts lessons; it draws on the repo's own research notes (`research/curriculum/`, issues 8, 22 and 118) and SPEC decisions D4, D7, D30, D32 and D42: desk research in mid-November 2026, a mobile speed test of 12 learning sites (scores 10–65 among the sites that loaded, three never painted in six tries; datafromzero's home page 96 and 131 KB), 106 entry-level postings across four careers, a 328-posting sample (81% Excel, 60% SQL), 60% of Vietnamese page views on phones (about 38% of mobile visits run iOS), five careers cut to four, an in-lesson SQL editor, English only by design, with a `/translate/` page (SPEC D59) showing how to read the site in any language with Chrome's page translation; owner 2026-12-10: no Vietnamese edition is planned, so the case study never lists one as future work. Future-work items are pending the owner's confirmation. Owner 2026-12-11: datafromzero **targets a global audience, not any one country (Vietnam included)**, so content about it never frames a country as its market. **No Vietnam on this page** (no Vietnam audience, device or network data, no "Vietnam" site labels or postings note), Since the same day the audience insight is back with worldwide data (owner: "insight global"): six insights and six exhibits. The exhibits use: StatCounter worldwide, November 2026, read 2026-12-11 (mobile 60.92%, desktop 37.5%, tablet 1.58%; mobile OS Android 71.99%, iOS 27.98%; mobile browsers Safari 21.25%); the issue-22 home-page scores and weights (datafromzero 96 / 131 KB, 13 requests; lesson 94 / 166 KB; nine other sites 10–65 and 705–5,235 KB; three not measurable); 13 platforms by pricing model (3 / 1 / 4 / 3 / 2, competitor map §3); issue 118 counts (SQL 85 of 106: DA 23/25, DE 27/27, DS 21/26, MLE 14/28; Python 14/24/23/26; DA communication 23, BI 22, cleaning 21, Excel 12, statistics 9, portfolio 8, AI 6; DE quality/testing 23/27; AI mentions DE 12/27, DS 13/26, MLE assistants 5/28; about half of the 106 postings in the US); METR 2025 (19% slower, believed 20% faster) and Stanford Digital Economy Lab 2025 (13% relative employment decline, ages 22–25). Cited lessons (all published): "What AI can and cannot do in data work", "Trust, but verify: checking AI output", "AI-assisted analysis with a verification log", "Telling the story: the right chart and the decision memo", "Find the planted error", "Testing on known answers with pytest". ⚠️ The CHANGELOG's 1.0.0 entry lists Python 27 and the ML track as planned; the page keeps §2's counts from the live roadmap (Python 28, ML / AI Engineer 10).
- keeploop (v0.3.5, 2026-12-06): an Analyst writes one hypothesis card, an Engineer makes the change, code gates and `evaluate.py` check it, a fresh-context Auditor reads the diff, and only `kl keep` commits; the keep bar is best + 2σ with σ from baseline runs and a confirm re-run; zero dependencies, no telemetry, no API keys; two commands a cycle (`kl next`, `kl try`). Proof run (`docs/proof/PROOF.md`, `sweep.tsv`): same 20 proposals, 1,000 of 10,000 dev cases per call, 5,000-case holdout, 25 seeds; mean changes kept with no true gain 2.76 naive vs 0.44 keeploop; discarded despite a true gain 1.28 vs 2.64; holdout gain median +0.130 vs +0.135, mean +0.129 vs +0.107; overstatement +0.017 vs +0.005; keeploop's holdout gain higher on 15 of 25 seeds, equal on 1, lower on 9. Credits Andrej Karpathy's autoresearch.
- Mini Wrangling: the README's rules (crime below the median of 357 cities, 2,979.4; startup rank in the top 25% of 40 metros, ≤ 10.75; urban locale; CS / IT program; city and state match), the composite score (0.4 safety + 0.6 startup), the funnel (1,682 urban universities with a CS / IT bachelor's), the four candidate cities with their rates, ranks and composites, the sensitivity note, the data-quality fixes (the original returned 60 rows with duplicates; missing property crime as zero made Denver and Houston look safe; city-only join) and the limitations. The chart's 33 cities come from running the repo's own pipeline (`Result.city_view()`). Rewritten 2026-12-14 (owner request) in the order situational analysis → data model → Robert's criteria → the join → conclusion (scatter); every number on the page was computed on 2026-12-14 by profiling the repo's datasets and running its pipeline: Crime.csv 378 × 12, 357 areas after cleaning (21 rows dropped: 7 missing a rate, 5 with no city, 9 metro-division duplicates), total crime mean 2,986, SD 944, range 512–5,862, skew 0.29, violent a median 12% of the total; University_info.xlsb 7,804 × 1,729, UNITID unique, LOCALE city 3,585 / suburb 2,298 / town 927 / rural 570 / missing 424, PCIP11 > 0 for 2,954, zero 4,132, missing 718, 3,762 for-profit; startup file 40 × 5, ranks 1–40 with no ties, 13 multi-state metros, 10 camel-case main cities; crime vs startup rank r = −0.30 over 33 cities; funnel 7,804 → 6,810 urban → 2,666 with CS / IT degrees → 1,682 with a CS / IT bachelor's → 252 in a safe city (101 cities) → 23; city-only join 867 rows vs 653 on city and state (19 city names in several states); seven Puerto Rico rows hold the whole area name in State (dropping them moves the median to 3,006 and leaves the shortlist unchanged). The SQL schema on the page is a target model written for the case study, not code from the repo.

**Removed from the Tech page (owner decision 2026-11-13; facts kept for reference, do not show)**
- **Product Analytics ELT Pipeline** and **OmniRAG Data Platform Upgrade** — the two former "in progress" featured projects. Neither has a public repo, so neither can be linked or described. If one is published later, the owner decides whether it returns.
- **OmniRAG (original team project)** — github.com/johnha912/rag-core-engine. Domain-aware RAG engine in Java 21 / Spring Boot, built with Rui Song and Siyuan Liang at Northeastern University, Spring 2026.
- **jivec** — github.com/johnha912/jivec. CS 5008, Northeastern University, Spring 2026. An individual course project assigned by Professor Lothar Narins, not a solo project (owner correction 2026-10-08: never call it "solo"). From-scratch compiler in C11 for Jive (a teaching language designed by Professor Lothar Narins), targeting x86-64 NASM.
- **theta-coffee-lab** — not shown (owner decision 2026-11-13).

**Interests** (kept from the old site)
- Coffee: pour over / flash brew, AeroPress, espresso, Vietnamese phin.
- Music.
- Photography.

## 3. Content inventory to migrate

| Page | Content |
|---|---|
| **Home** | Preserves the old landing page's structure, restyled — see "Homepage" below. No featured projects, no extra sections. |
| **About** | Fully static, stacked sections ("option B", owner decision 2026-12-09, replacing the 2026-11-13 layout): centered H1 "About Me" sized like the Projects title → a strip of three photos → a short intro paragraph (career story: business/marketing and market research into data) → **Educational Background** as ledger rows, newest first, each with a monochrome school logo (WQU reads "WorldQuant University, Remote") → **Credentials** as Contact-style tiles with brand logos: Coursera (IBM AI Engineering Professional Certificate), edX (CS50, ⚠️ pending owner confirmation), Credly and Kaggle → a hairline and two centered buttons, "View projects" and "Contact" (owner 2026-12-09: no "Open to …" status line here; the pill lives on Tech). No intro write-on or any other motion (removed 2026-12-09). |
| **Tech** | An internal **Projects** page (on the old site this button left the site to John's GitHub profile; now it stays on-site). Google Design style (owner approved 2026-12-09 from screenshots; spec in DESIGN.md §5.1, replacing the same-day "Option A" card grid): centered head with H1 "Projects", the pill "Open to Summer 2027 data engineering internships" and round icon socials (LinkedIn, GitHub, Email); then one project per row on hairlines, no boxes, like design.google's "Related" list: label, title, description and outlined tool pills on the left, a real 16:10 image on the right (image first on phones), a "Read more" button and an icon-only GitHub star at the far right; the whole row is clickable. Public repos only, in this order (see Section 2): (1) **JOIN Order Optimization** — Read more opens the internal case study `/tech/join-order-bench/`, a Google-Design-style article (centered head and byline, a large inset hero image, then Brief → Method → Outcome with paragraphs left-aligned and only headings centered; code blocks, the results table and three lazy-loaded Plotly charts), (2) **datafromzero**, (3) **keeploop**, (4) **Mini Wrangling for a School Decision**; rows 2–4 open their own internal case studies in the same article style (owner request 2026-12-10): `/tech/datafromzero/`, `/tech/keeploop/`, `/tech/school-decision/`; each case study links the live site or repo and stars the repo. The Mini Wrangling case study (owner request 2026-12-14) runs Brief → Situational analysis (descriptive stats per dataset, Exhibits 1–2) → Data model (target SQL schema, normal-form problems and fixes) → Robert's criteria (column tests, Exhibit 3 funnel) → The join (pandas merges and the same query in SQL) → Conclusion (the interactive scatter, candidate cities, limitations). The datafromzero case study (owner request 2026-12-10) reads as a market research insights report, not a feature list: Brief (standfirst, credit, "At a glance" key numbers) → Research ("About the research" method list, then six insights, each a finding-style heading, short sourced copy with numbered citations, one numbered **Exhibit** with a finding-style title, unit subtitle, note and "Source:" line, and "What I did") → Outcome (the bottom line, what changed while building, strengths and trade-offs, limitations, future work, numbered Sources); styled after research-firm insight reports (owner request 2026-12-11, references: McKinsey, Nielsen, Kantar, Ipsos, AMA); no lesson counts, no code, and **no competitor names** (other learning sites are anonymized as "Site A" etc.; the linked research notes may name them). Its hero replays the datafromzero home intro ("From A1 to AI") in CSS plus a small script, no GSAP, once on load and again on tap, with a static fallback under reduced motion; this is the one owner-approved exception to the no-motion rule below. Page ends with "More code on GitHub." Speed first (owner 2026-12-09): no GSAP, no entrance or scroll motion on Tech or the case study (except the datafromzero hero above); no ambient glow on these two pages. No skills grid. |
| **Coffee** | Structure preserved from the old site: H1 "I'm a Coffee Lover" → **image-card grid** — Pour Over / Flash Brew, AeroPress, Espresso, Vietnamese Phin. Each card is one box at every width holding the art, title, description, "N min read" and an arrow, with concentric corners so the art sits inside the frame: one column on phones, two columns from 48rem (owner decision 2026-11-16, option "B" after a Webflow showcase review, replacing the 2026-11-13 "2×2 on phones" rule). Each card opens a **recipe article** laid out as "Chapters" (owner decision 2026-11-14): a hero photo opens the article, then full-bleed sections that each hold one idea (At a glance → What is → profile → steps → tip → FAQ → references, in the article's own order). The line-art brew icon appears on the cards and inside the "At a glance" card, not at the article top. Article bodies carry freely licensed Commons photos (five to seven per article) with on-page credits (owner request 2026-10-07; see `docs/IMAGE-CREDITS.md`). The Espresso article includes an interactive TDS brewing control chart. |
| **Music** | Internal `/music/` page, layout "A · Featured rows" (owner pick 2026-12-13 from a three-option artifact drawn from design.google and Webflow music sites; replaces the 2026-11-13 card list and the unshipped "Side A / Side B" draft). No embedded players: everything links out in a new tab. Centered head: H1 "Music", lede "What I make off the clock.", one intro paragraph (music for fun; formerly by hand in tools like Ableton Live and rekordbox; AI speeds up the first version and the time goes into listening and reworking; the same habit as in data work). Then one featured row per outlet on hairlines, **YouTube first** (owner request): **Focus With Me** (crema) then **Fun Mix Radio** (emerald). Each row: small platform label, very large outlet name, one-line description, three link-out rows (thumbnail, title, meta, arrow) and a ghost button to the channel on the left; a fan of the three covers on the right (on top on phones). No view or subscriber counts. Update the three YouTube rows by hand when the channel posts new music. |
| **Photography** | May stay an **external link** (Instagram, as on the old site) or become a simple internal gallery page — either is acceptable; owner's choice. If internal: the photos are the content; keep text minimal. **Current: external Instagram link.** |
| **Contact** | Internal page: one prominent **Email me** button (`mailto:johnha0912@gmail.com`) with a copy-address control, plus LinkedIn, GitHub, Instagram links. No form (owner decision 2026-10-07: no Notion-style form, just a button that opens email). Owner decisions 2026-11-13: the heading "Let's talk." is inline SVG glyph outlines whose letters morph in from a simple emerald shape, once; the old lede is removed; the three social links are icon tiles (icon, name, handle). |

**Homepage — preserve the old landing page's structure.** The layout does not change; only the styling does (Section 4's 2026 look is applied *to* this skeleton). Top to bottom:

1. **Header** — logo mark + "Nguyen 'John' Ha" on the left with the nav right beside it: **Home, About, Tech, "Coffee Blog"** (dropdown with the four brew guides: Pour Over / Flash Brew, AeroPress, Espresso, Vietnamese Phin), **Music, Photography, Contact**. The search icon and the Dark / Light toggle sit on the right. On phones the burger menu sits left of the logo (owner request 2026-10-07). (Owner request 2026-10-07: the header mirrors the homepage section stack so every section is one click away from any page.)
2. **Centered hero** — portrait image above the two-line welcome heading **"Welcome to / John's Portfolio!"** (correct spelling — the old site's "Porfolio" typo is silently fixed and never reproduced). **One** modern addition is allowed: a one-line positioning subtitle under the heading — "MSCS @ Northeastern University · Data Engineering Focus · Business/Marketing Roots" (owner correction 2026-10-07: always the full name, Northeastern University). The subtitle is a plain line with emerald dot separators and no tags or cards (owner decision 2026-11-13).
3. **Social row** — three circular buttons directly under the heading area: LinkedIn (linkedin.com/in/nguyenha912), GitHub (github.com/johnha912), Instagram (instagram.com/johnha.ns).
4. **Section button stack** — the signature element: five large, wide rows in a vertical stack, in this order: **Tech, Coffee, Music, Photography, Contact**. Since 2026-11-13 the rows are editorial index rows on hairline rules, visible on load (no scroll entrance), each with a one-line description (Tech: "Data engineering projects") and an emerald wipe on hover and focus. This stack is the page's main navigation device. (Tech opens the internal Projects page; Music opens the internal Music page; Photography may link externally per the rows above; Contact opens the internal contact page/section.)
5. **Footer** — minimal, centered: a "Back to top" button (owner request 2026-10-07, on every page) above "© <year> Nguyen 'John' Ha".

There is **no other content** on the homepage — no featured-project spotlight, no interests strip, no extra sections. Any structural deviation from this mirror requires the owner's explicit approval at **GATE 2**.

Every page also needs: meta title, meta description, and Open Graph text (drafted by content-researcher).

## 4. Design direction (2026)

- **Dark-mode-first design**, with a **Dark / Light** sun/moon sliding switch that defaults to Dark (owner decision 2026-10-07, replacing the Light / Dark / System menu; switch style from 2026-10-10). Both modes are designed, not inverted afterthoughts.
- **Typography:** Google Sans (variable, self-hosted WOFF2) for a clean look that renders identically on every phone and PC; Google Sans Code only for code (code blocks, keyboard keys, pipeline commands) and data-table headers (owner decision 2026-12-09: it is Google's own companion to Google Sans, so it stays, but labels, chips, dates and eyebrows use Google Sans; first chosen 2026-11-13, replacing Inter and JetBrains Mono from 2026-10-07: Inter is overused by AI-built sites).
- **Rounded photos:** images sit in rounded frames that become true squircles (`corner-shape: squircle`) in browsers that support it, with ordinary rounded corners elsewhere.
- **Mirrored homepage, restyled** — the home page keeps the old landing page's layout exactly as specced in Section 3; the styling in this section is applied to that skeleton, never a re-layout. The **Tech/Projects page** and its case studies use their own Google-Design-style list and article layout (owner decision 2026-12-09).
- **Large display typography** using a variable font; type is a design element, not a default.
- **Glassmorphism and soft-gradient accents, used sparingly** — seasoning, not the whole meal.
- **Purposeful micro-interactions and one-time intro animations** (Home heading, Contact heading) that **respect `prefers-reduced-motion`** — no animation without a reduced-motion fallback. Scroll reveals are retired site-wide (owner decision 2026-11-13); the About intro write-on was removed 2026-12-09, so nothing is scroll-triggered.
- **Sticky glass navigation bar.**
- **Project cards built from real repo facts** — no stock imagery, no placeholder art in the shipped site. The Tech rows carry real images from `site/assets/` (rendered result charts, the live datafromzero home page, repo banners); any image added later must be a real one from `site/assets/`.
- **Design tokens first:** colors, type scale, spacing, radii, and shadows are defined as tokens (in `DESIGN.md`, by the designer) *before* any page is built. All pages consume the tokens; no one-off values in page code.

## 5. Tech constraints

- **Fully static.** Deployable to **GitHub Pages via GitHub Actions**. Custom domain: `johnha.info` (via a `CNAME` file). **No server backend** of any kind.
- **Default stack: semantic HTML / CSS / vanilla JS.** Astro is allowed *only if* it still builds to plain static output in CI. No heavy CSS/JS frameworks. Exception: **GSAP 3.15.1** (self-hosted in `site/assets/js/vendor/gsap-3.15.1/`) drives smooth scrolling on desktop pointers (core + ScrollTrigger + ScrollSmoother; owner request 2026-11-07) and the one-time intro animations: **SplitText** and **ScrambleTextPlugin** on Home, **MorphSVGPlugin** on Contact only (owner decisions 2026-11-13; the About SplitText write-on was removed 2026-12-09). Pages without an intro load no GSAP on phones.
- **Performance budget (hard limits):**
  - Lighthouse **Performance ≥ 90** and **Accessibility ≥ 95** on mobile.
  - Images optimized (WebP/AVIF), lazy-loaded below the fold.
  - Total home page weight **< 1.5 MB**.
- **Analytics & consent (owner request 2026-10-07):** Google Analytics 4, measurement ID `G-F5CQP78SJK` (existing property "Personal Website", stream "My Website"; never create a new one). The tag sits right after `<head>` on every page with Google Consent Mode v2: all storage defaults to denied, and analytics cookies are set only after the visitor accepts in the cookie banner. A `/privacy/` page explains this; the footer links to it and to "Cookie settings".
- **Local assets only.** Every image the site uses lives in `site/assets/` in this repo. No hotlinking, ever — the old Google Sites is being retired and its URLs will die.

### Toolchain

Five tools support the build. **`TOOLS.md` carries the full rules for all five**; this is the summary.

- **Playwright CLI** — the tester's primary verification tool: real-browser checks and screenshots at phone and desktop viewports (see `TOOLS.md`).
- **Ponytail** — code-minimalism ladder governing **frontend-dev's implementation only**, at `lite` or `full` mode (**never `ultra`**). It never overrides accessibility, validation, security, the performance budget, or the §6 quality gates — and it does not apply to the designer's specs or the content-researcher's copy.
- **Graphify** — a queryable knowledge graph of the repo; the orchestrator runs `/graphify .` at the **end of Phases 1, 2, and 3** and on material structure changes. Agents query the graph before large file reads.
- **Agent Skills** — project skills live in `.claude/skills/`; **only the orchestrator may add one**, each addition is vetted (its `SKILL.md` and scripts read first) and logged in `TOOLS.md`.
- **OmniRoute** — **optional and off by default.** The default path is direct Claude models with the §7 pins. If the owner ever enables it, the §7 model table must first be re-mapped to OmniRoute's provider-prefixed model IDs — through the gateway, a pinned model is a routing request, not a guarantee.

### Mobile-first — non-negotiable

Recruiters often open portfolio links on a phone (an iPhone or a Samsung), so this site is designed for **phone screens first** and enhanced for desktop — never desktop-first.

- Layouts start at **360px** and scale up; desktop is the enhancement, not the baseline.
- **Touch targets ≥ 44px.** The header nav and the homepage button stack must be thumb-friendly, with a proper mobile menu.
- **No horizontal scrolling at any width.**
- Images are responsive (`srcset`/`sizes`) so phones never download desktop-weight files.
- The performance budgets above are **measured on mobile** (Moto-class throttling), not on a fast desktop connection.

## 6. Quality gates (nothing ships without passing ALL of these)

1. qc-reviewer approves the page (see `.claude/agents/qc-reviewer.md`).
2. tester passes the page (see `.claude/agents/tester.md`).
3. Responsive from **360px to 1440px and up** — no broken layouts, no horizontal scroll.
4. **No broken links** (internal or external).
5. **Valid HTML.**
6. **Every image has meaningful alt text.**
7. Lighthouse budgets from Section 5 are met.
8. **Mobile-first checks pass** — no horizontal scroll at 360/390px, touch targets ≥ 44px, mobile menu fully functional, homepage button stack thumb-friendly (see §5, "Mobile-first — non-negotiable").

## 7. Team roster

Seven subagents (one orchestrator + six specialists), defined in `.claude/agents/`. **Only the orchestrator talks to the owner, and only at approval gates or when a fact is missing.**

| Agent | Role |
|---|---|
| **orchestrator** | Leads the build: turns this brief into a phased plan, delegates in order (designer → frontend-dev → qc-reviewer → tester → devops), maintains `STATUS.md`, and is the **only** agent that reports to the owner at gates. |
| **content-researcher** | Migrates and drafts all site copy from the facts in Section 2 and the owner's assets; flags missing facts instead of inventing them. |
| **designer** | Owns the design system: produces `DESIGN.md` (tokens, components, motion) and per-page layout specs before any code is written. Writes no production site code. |
| **frontend-dev** | Implements the site from `DESIGN.md` specs and approved content drafts, within the performance budget. |
| **qc-reviewer** | Reviews built pages against `DESIGN.md` and Section 6; approves a page or sends it back with a specific fix list. Never vague feedback. |
| **tester** | Runs automated checks (links, HTML validation, Lighthouse, viewports, assets) and reports defects with reproduction steps in `TEST-REPORT.md`. |
| **devops** | Owns the GitHub Actions deploy to GitHub Pages, the `CNAME` file, a scheduled monthly link-check that keeps the site alive, and `MAINTENANCE.md`. Never touches DNS/domain settings — those steps are flagged for the owner. |

### Model & effort assignments

Every agent runs the model and effort below. The same assignment is restated in each agent's own file (`.claude/agents/<agent>.md`, "Model & effort" section).

Re-staffed by the orchestrator 2026-11-13 (owner delegated the choice): the default fits routine work; the orchestrator passes the "per job" override when the job calls for it.

| Agent | Default model · effort | Per job |
|---|---|---|
| orchestrator | Claude Opus 5.5 · high | **xhigh** for an L-size plan |
| designer | Claude Opus 5.5 · high | **xhigh** for a full design-system pass |
| frontend-dev | Sonnet · high | **Opus 5.5 · high** for motion/animation, performance, root-cause bugs, or work without an approved spec; also after two failed Sonnet attempts on the same task |
| content-researcher | Sonnet · medium | docs sync (BRIEF/STATUS/DESIGN) stays medium; never low on site copy |
| qc-reviewer | Sonnet · medium | **Opus 5.5 · high** for the one full-site release gate before a deploy (the strongest model audits, in a fresh session) |
| tester | Sonnet · medium | **Haiku** for pure counting runs (link check, page weight) |
| devops | Sonnet · low | **medium** when a workflow file changes |

Two rules:

1. **Every agent file pins its model.** Never leave a subagent unpinned — unpinned subagents can silently run on the more expensive Fable tier.
2. **Fable is escalation-only.** If Opus 5.5 at xhigh still fails on one specific hard problem, the orchestrator may escalate *that problem alone* to Fable, with the owner's awareness. Fable is never the default for any agent or phase.

## 8. Build phases

Phases are defined in `KICKOFF_PROMPT.md`: **Phase 0** asset check → **Phase 1** content → **GATE 1** → **Phase 2** design → **GATE 2** → **Phase 3** build → **Phase 4** QC + test loop → **Phase 5** deploy → **GATE 3** launch.
