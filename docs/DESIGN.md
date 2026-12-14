# DESIGN.md: johnha.info design system

Source of truth for tokens and components. Implementation: `site/assets/css/site.css` (tokens at the top, components below). Every page consumes these tokens; no one-off values in page code.

**Design read:** a developer/data-engineering portfolio for recruiters and hiring managers, often opened on a phone. The language is calm, Tesla-like minimalism: neutral near-black or warm off-white, one emerald-green accent, large tight display type, and photos in soft squircle frames. Coffee pages add a warm "crema" tint as section seasoning.

## 1. Themes

- Two modes, **Dark** (default) and **Light**, switched by one header button. The device's system setting is ignored. The choice is saved per device in `localStorage("theme")`.
- `<html data-theme="light|dark">` is the active theme. An inline script in `<head>` resolves it before first paint, so there is no flash.
- With JavaScript off, the site renders in dark (the design's primary mode).

## 2. Color tokens

| Token | Dark | Light | Use |
|---|---|---|---|
| `--bg` | `#0a0a0b` | `#f6f5f3` | Page background |
| `--bg-elev` | `#121215` | `#ffffff` | Menus, dialogs, diagram panels |
| `--surface` / `--surface-2` / `--surface-hover` | white 3.5% / 6.5% / 9% | black 2.5% / 4.5% / 6.5% | Cards, chips, hover fills |
| `--border` / `--border-strong` | white 9% / 16% | black 8% / 14% | Hairlines |
| `--text` | `#f4f4f5` | `#111113` | Primary text |
| `--text-muted` | `#a8a8b1` | `#4f4f57` | Body copy, descriptions |
| `--text-faint` | `#8a8a93` | `#66666e` | Labels, metadata (≥ 4.5:1 on `--bg`) |
| `--accent` | `#34d399` | `#047857` | The single accent (emerald green): links, current state, focus ring, hover fills |
| `--accent-strong` | `#10b981` | `#059669` | Portrait halo |
| `--accent-2` | `#bef264` | `#4d7c0f` | Lime end of the hero gradient text and halo only |
| `--band` | `#141417` | `#ffffff` | Alternate article chapter surface (Coffee brew guides only) |
| `--band-warm` | `color-mix(in oklab, var(--crema) 8%, var(--bg))` | same mix at 7% | The one warm chapter per article |
| `--crema` | `#e9a35b` | `#a3561a` | Coffee art glow, the warm article band, and status dots only |
| `--success` | `#4ade80` | `#15803d` | "Open to internships" live dot only |

Ambient background: two very soft radial glows (accent and crema) plus a 3-5% film-grain layer. No blue anywhere (owner decision 2026-10-07) on a fixed, `pointer-events: none` element.

## 3. Typography

- **Google Sans** variable (weight 400-700), self-hosted WOFF2 with latin and Vietnamese subsets (owner decision 2026-11-13, replacing Inter, which is overused by AI-built sites). Identical rendering on every device; no reliance on system fonts.
- **Google Sans Code** variable (weight 400-700) only for code blocks, inline code, keyboard keys, pipeline command nodes and data-table headers (owner decision 2026-12-09). Labels, chips, dates, eyebrows, handles and meta lines use Google Sans. `ss01` is on site-wide (single-storey g in Google Sans Code).

| Token | Size | Use |
|---|---|---|
| `--fs-display` | clamp(2.75rem → 6.25rem) | Home hero, Contact hero |
| `--fs-3xl` | clamp(2.25rem → 4rem) | Page H1 |
| `--fs-2xl` | clamp(1.75rem → 2.75rem) | Section titles, project titles |
| `--fs-xl` | clamp(1.375rem → 1.75rem) | Card titles |
| `--fs-index` | clamp(2rem → 4.5rem) | Home index rows |
| `--fs-lead` | clamp(1.25rem → 1.75rem) | About intro, article ledes |
| `--fs-chapter` | clamp(2rem → 3.5rem), 32-56px | Brew article chapter titles |
| `--fs-article` | clamp(1.0625rem → 1.1875rem), 17-19px | Brew article body copy |
| `--fs-headline` (proposed, §5.1) | clamp(2rem → 3.25rem), 32-52px | H1 on Tech and the case study, at `--fw-heavy` (700, the font's maximum) |
| `--fs-lg` / `--fs-base` / `--fs-sm` / `--fs-xs` | 1.25 / 1.0625 / 0.875 / 0.75rem | Lede / body / UI / labels (12px is the floor for any text) |

Revised 2026-11-13 from an audit of Material 3, Apple HIG, Carbon, Atlassian, Polaris, web.dev and Practical Typography. Every fluid step uses rem + vw with max/min at most 2.5.

| Token group | Values |
|---|---|
| Line height | `--lh-solid` 1 (index titles, numerals), `--lh-tight` 1.04 (display, page H1), `--lh-heading` 1.1, `--lh-snug` 1.25 (xl/lg headings), `--lh-ui` 1.4 (short UI text), `--lh-copy` 1.5 (ledes, captions, credits), `--lh-body` 1.6 (body and prose) |
| Tracking | `--tracking-display` -0.035em, `--tracking-index` -0.04em, `--tracking-tight` -0.02em, `--tracking-meta` 0.04em (12px mono meta), `--tracking-label` 0.1em (uppercase mono labels) |

Headings use `text-wrap: balance`; paragraphs use `text-wrap: pretty`.

## 4. Space, layout, radii

- Space scale (4px base): `--space-1` 4px through `--space-10` 128px. Gutter: clamp(16px → 32px). `--space-section`: clamp(64px → 96px), the vertical rhythm between page sections. `--space-chapter`: clamp(80px → 152px), the vertical padding of each brew-article chapter.
- Widths: content 72rem (`--content`); prose 36rem (`--prose`); text cap `--measure` 50ch (Google Sans 1ch is about 1.47 characters, so roughly 73 characters at any size); chart 56rem (`--prose-wide`). Brew articles (`.brew`) widen `--prose` and `--measure` to 46rem from 60rem.
- Breakpoints (mobile-first): 40rem (640px), 48rem (768px), 60rem (960px).
- Radii: `--r-xs` 8, `--r-sm` 12, `--r-md` 18, `--r-lg` 26, `--r-xl` 36 (px), `--r-pill` 999px.
- `--inset` (= `--space-2`, 8px): the gap between an object card's edge and the art inside it (Coffee cards, article hero card, pager cards, Music cards). Outer `--r-xl`, inner `--r-lg`.
- **Squircles:** elements with class `.sq` get `corner-shape: squircle` where supported (Chromium 139+), and every radius token is multiplied by `--sq: 1.65` so the smoother curve keeps the same visual roundness. Other browsers keep normal rounded corners.
- Radius rule: buttons, pills, and icon buttons are full pill; cards and photo frames use `--r-lg`/`--r-xl`; inner elements use smaller radii (nested radius = outer minus padding).

## 5. Components

Section page head (`.page-head`, owner request 2026-12-09): About, Coffee Blog, Music and 404 match the Projects head: centered, H1 `--fs-headline` at `--fw-heavy` (700), `--lh-heading`, `--tracking-tight`, max 22ch, lede centered (`text-wrap: balance`), padding `--space-8` (phones) / `--space-9` (from 60rem). The Contact outline heading uses the same size and top line. Article H1s (`.brew-head`, Privacy `.article-head`, the case study) are not section heads and keep their own sizes.

| Component | Notes |
|---|---|
| Logo mark | Avatar line art as a CSS mask in a 40px circle. On hover or keyboard focus it inverts with a 320 ms ease (circle fills with `--text`, drawing turns `--bg`) while a 1.5px accent ring draws itself clockwise (animated `@property --ring`); on press it scales to 0.92 for tactile feedback. Reduced motion makes both instant. |
| Back to top | Pill button in every footer, links to `#top`; smooth scroll only when motion is allowed. |
| Article extras | Byline with author link and "N min read" (no date; owner 2026-12-10, matching the card's read time); an "At a glance" summary box (accent-tinted) at the top for quick answers; question-style H2s; an FAQ section of H3 questions; internal links to sibling guides. |
| Article figure | In-body photo in a squircle frame, caption plus a credit line (title, author, license, Wikimedia Commons). Below 60rem frames take the photo's own ratio from its width/height attributes and portrait ones cap at 26rem. Brew guides use the Chapters photo components below. |
| Chart figure | Elevated card: title, one-line subtitle, Plotly chart (lazy-loaded), "Show the data as a table" disclosure, and a source line. Ordinal green ramps validated against each theme's surface: dark `#d1fae5 #6ee7b7 #34d399 #059669`, light `#064e3b #047857 #059669 #10b981`; hairline solid crosshair; text never wears the series color. The reserved height follows the card's own width through a container query on `.chart-figure` (380px, 460px from 520px), the same input `espresso-chart.js` uses, so the chart never shifts the page when it loads. |
| Cookie consent | Glass card fixed bottom-left on desktop (30rem) and full width on mobile; cookie icon, title, short copy, privacy link; Accept all and Reject all share the same filled style (equal prominence), Customize is a text link that reveals switches (Strictly necessary locked on, Analytics). Footer has Privacy and Cookie settings links. Slides up 16px on open; reduced motion shows it instantly. |
| Sticky glass nav | 64px, `backdrop-filter: blur(18px) saturate(160%)`, hairline bottom border. Desktop layout "Option D" (owner 2026-12-11, picked from an artifact of four options): a three-column grid, brand left, the links centered in the bar, search and theme right; links are quiet text with no pill or box, hover brightens the text, and the current page is `--text` at weight 600 with no background; Contact stays an ordinary link like the rest. Phones keep the burger menu unchanged. Desktop (≥ 60rem): Home, About, Tech, Coffee Blog (hover/focus/click dropdown), Music, Photography, Contact. Below 60rem: full-screen sheet with large links (the four brew guides start collapsed under a chevron next to Coffee Blog) (the breakpoint is 60rem, not 48rem, so seven links never crowd the actions). Layout: burger (below 60rem) and logo on the left, then the links; search and theme toggle on the right. |
| Theme switch | A sun/moon pill (`role="switch"`, label "Dark mode", `aria-checked` = dark). Both icons stay visible; an accent thumb slides under the active theme with a spring ease (no slide under reduced motion). 80×44px, 64×44px below 25rem. |
| Search palette | `<dialog>` command palette over a static page index. Opens with the search icon, Ctrl/⌘+K, or "/". Arrow keys + Enter. Opens with a spring (`--ease-spring`, `--dur-spring` 450ms) and staggered results, closes fast with `--ease-exit`; built in CSS (`@starting-style`, `allow-discrete`) so phones get it too, and interruptible. Reduced motion: opacity only. |
| Photo frame (`.frame`) | Squircle clip, 1px inner hairline ring, `object-fit: cover`. |
| Home heading | "Welcome to / John's Portfolio!" in `--fs-display`. An emerald hand-drawn swash sits under "John's Portfolio!". Subtitle: a plain line with emerald dot separators; below 48rem the three items stack one per line and the dots hide. Portrait on top. |
| Home index (button stack) | Five editorial rows on hairline rules, visible on load: large `--fs-index` title, one-line description, 44px arrow. Hover, focus and press wipe an emerald fill across the row (`clip-path`, exit faster than entry) and the text turns `--accent-ink`; hover is mouse-only so a tapped row never stays filled. Every row uses the same arrow glyph; external links (Photography) show it rotated 45° and announce "opens in a new tab". |
| About sections | Left-aligned stacked blocks. Intro paragraph as wide as the 3-photo collage. Education as ledger rows (date, monochrome school logo, school, degree), newest first, hairlines full width. Credentials as compact index rows under "Badge & Profile" and "Certificate". Closing callout without a card. |
| Project row (Tech), `.project` | Editorial index row modeled on Google Design's "Related" list, no card box: text left, 16:10 image right from 48rem, image first on phones; hairline rules between rows; whole row clickable through the stretched "Read more"; icon-only star far right. Full spec: §5.1 A. |
| Case study (Tech), `/tech/join-order-bench/`, `/tech/datafromzero/`, `/tech/keeploop/`, `/tech/school-decision/` | Google Design article: flat page, centered head (H1 and byline; no breadcrumb, owner 2026-12-10; the byline is author · label · "N min read" with no month, year or version number, owner 2026-12-10), a wide inset hero image with its caption and source line centered under it (owner 2026-12-10; chart `.chart-figure__source` lines are centered too, site-wide), then three parts Brief → Method → Outcome on one flat surface. Paragraphs left-aligned in a 46rem column, only headings centered, figures wider than the text. Own `.case` classes; no longer shares the Coffee Chapters classes. Full spec: §5.1 B. The datafromzero page adds three components (2026-12-10): `.dfz-hero`, a CSS recreation of the datafromzero home intro (dot grid, logo draw, "From A1 to AI" with a selection box that moves from A1 to AI while the 1 rolls to I; black/white in dark/light; `container-type: size` so it scales; plays once after fonts load, a full-cover `.dfz-replay` button replays it; under reduced motion the final frame shows and nothing moves; timing in `dfz-hero.js`); `.insight__no` + `.insight__move` (accent eyebrow "Insight 0N", then a "What I did" box with a 2px accent left rule on `--surface`); `.proscons` (two columns from 48rem, 2px top rule, accent on strengths). Lists in the prose column use `.case__list`. Report components (2026-12-11): `.exhibit` (2px `--text` top rule, no box; accent "Exhibit N", finding-style `.exhibit__title` at `--fs-lg`, `.exhibit__sub` with the unit, one or two `.exhibit__panel`s, `.exhibit__foot` with note and "Source:" above a hairline, `--fs-xs` faint); `.bars` horizontal bar list in pure HTML/CSS, no JS (label 9.5rem, bar, value; bars `--text-faint`, the highlighted row `.is-key` in accent with bold label and value; widths are data, set inline); `.method` dl (label + description rows on hairlines); `.bottomline` callout (accent left rule on `--surface`, `--fs-lg`); `.cite` superscript links to `ol.case__refs` (numbered sources with access dates). What-if panel (`figure.exhibit.whatif[data-whatif]`, Mini Wrangling Exhibit 10, 2026-12-14): three labeled `input[type=range]` (44px tall, `accent-color: var(--accent)`) with an `<output>` each, hidden until the script runs; a ghost "Reset to Robert’s rules" button; four `.stats` tiles; a Plotly stacked-bar chart with ten fixed slots; a one-line overflow note; a visually hidden `aria-live` summary (500 ms debounce, silent on load) and an `aria-valuetext` per slider; the table under "Show the data as a table" is rebuilt on every change and shows Robert’s rules without JavaScript. Every text slot that changes with a slider has a fixed min-height, so dragging causes no layout shift. |
| Brew card (Coffee) | Original line-art illustration on a warm crema glow, title, one-line description. One object card at every width (`--surface`, border) holding the 16:10 art, title, description, a mono "N min read" line (article words / 230) and the arrow; the art sits a small inset from the frame, the text a wider one. Phones: one column (owner pick "B" 2026-11-16, after a Webflow showcase review), 10px inset, art at `--r-md`, card radius `--r-md` + 10px (concentric). From 48rem: two columns, padding `--inset`, art `--r-lg`, card radius `--r-lg` + `--inset`. Rule for every object card (brew card, article hero, pager card, music track): outer radius = inner radius + inset, and the frame shares the art's corner shape (squircle where supported; music tracks stay round), so the inner corner never crosses the frame. Hover (mouse) / focus: border `--border-strong`, `--surface-2`, accent title, arrow fills. |
| Article (Coffee), "Chapters" | `article.brew` (owner decision 2026-11-14). A transparent head (breadcrumb, H1, byline, then the hero photo, eager with `fetchpriority="high"`) so the fixed ambient glow shows, then `section.chapter` blocks that each paint their own surface: `--bg`, `--band`, and one `--band-warm`. No two adjacent chapters share a surface. Chapter padding is `--space-chapter`; titles `--fs-chapter` (max 18ch, centered from 60rem, left-aligned on phones); ledes `--fs-lead` (max 40ch), each one a section's first sentence moved out of its paragraph; body `--fs-article`. Order: head, At a glance (`--band`, line art 5/12 + ledger 7/12 in one object card), What is, profile, steps, tip (warm), FAQ, end (`--band`: references, then prev/next). Widths: media 72rem (hero, photos, glance card, step cards, FAQ, pager); reading text 36rem, 46rem from 60rem (body is 19px there); the chart stays 56rem. |
| Chapter photos | Hero: 16:9 from 60rem, the photo's own ratio below, caption and credit under it. Wide photo: 72rem, 16:9 from 60rem, per-photo `object-position` where a subject is cut. Photo pair: two 4:5 photos side by side at every width, each with its own caption (the step it shows) and credit; `sizes` are `(min-width: 60rem) 35rem, calc(50vw - 1.5rem)` so phones never fetch desktop files. Split: from 60rem 7fr text and 5fr 4:5 photo (`--space-9` gap, photo side can flip); on phones text, then the photo (max 26rem). At most two splits in a row. |
| Step cards, FAQ, references (Chapters) | Step cards from 60rem: one row of `--surface` cards with a mono accent numeral, step name and text; columns follow the step count through `:has()` (5 steps: 5 columns; 6: 3; 4 or 8: 4). Phones keep the numbered timeline. FAQ: 2×2 grid from 48rem (stacked on phones), `--border-strong` hairline on top of each item. References, from 60rem: a centered heading over a full-content-width grid of numbered cards (`auto-fit`, min 18rem); phones keep the numbered list. |
| Pager card | Previous / Next at every width: 64px line-art thumb, mono label, title, arrow circle; 80px tall; stacked on phones, two up from 48rem. |
| Link card | Certificates, badges: meta label + title + arrow. |
| Music outlet row | One featured row per outlet (`.outlet`), after design.google's homepage rows: hairline on top, `--space-8` block padding from 60rem; two equal columns from 60rem (text left, picture right), one column below with the picture first. `--side` is `--crema` for YouTube and `--accent` for SoundCloud and colors the platform label, hover and focus. Title `--fs-3xl` at `--fw-heavy`, `--lh-tight`, `--tracking-display`. Three link-out rows on hairlines: 52px square thumb (SoundCloud covers cropped with `scale: 1.46`) or 84px 16:9 thumb (YouTube), title over a `--fs-sm` meta line, an up-right arrow that turns `--side` and nudges on hover; each row is at least 44px. Ghost button to the channel with the same arrow. Picture: a fan of three covers (46% square or 56% 16:9 wide, `--r-md`, `--shadow-lg`) rotated -9°, 7° and 0° on a soft `--side` glow, opening to -13° and 11° on hover over `--dur-slow`; reduced motion makes it instant. |
| Icon link | 44px circle, 1px `--border-strong` ring, icon `--text-muted`; hover/focus fills `--accent`, icon `--accent-ink`. |
| Contact tiles | Three equal tiles (LinkedIn, GitHub, Instagram): homepage icon, name, mono handle (hidden below 30rem), ↗ in the corner. Hover/focus: icon lifts 3px and scales 1.08 with `--ease-spring` / `--dur-spring`, settles with `--ease-exit` / `--dur-fast`; border tints accent. Press 0.97. Reduced motion: colour and border change only. |
| Callout | End-of-page CTA panel with soft dual glow. |
| Pills | Status only: "Open to Summer 2027 internships" (pulsing green dot). The "In progress" pill left the site with the in-progress project cards (2026-11-13). |

### 5.1 Tech editorial pages: `/tech/` and `/tech/join-order-bench/` (spec 2026-12-09, pending owner OK)

**Direction.** Google Design's article library (design.google) plus the Webflow "Vantra Studio" idea: a flat, monochrome page where color comes only from the images; heavy centered headings, a short centered meta line, generous vertical space, figures wider than the text, captions small and under. Emerald appears only on links, the star hover, focus rings, and the DP/best values. Speed first: no motion beyond color/underline hovers, no GSAP, no new JS. Coffee and every other page are untouched; none of the shared Coffee classes (`.brew*`, `.chapter*`, `.glance*`) may change.

**Shared rules (both pages)**

- **Flat surface.** Delete `<div class="ambient">` from both pages' HTML (no glow, no grain). One background, `--bg`, top to bottom; no bands, no alternating surfaces, no cards around sections.
- **New tokens** (add to the token block; both themes share them):
  - `--fs-headline: clamp(2rem, 1.6rem + 1.8vw, 3.25rem)` (32px at 360 → 52px at 1440): the H1 on both pages.
  - `--fw-heavy: 700`: the heaviest weight the self-hosted Google Sans files carry (their `wght` axis is 400-700; 800 does not exist, so never ask for it).
- **`.ed-title`** (H1 on both pages): `--fs-headline`, `--fw-heavy`, `--lh-heading`, `--tracking-tight`, `--text`, centered at every width, `text-wrap: balance`, `max-width: 22ch`, `margin-inline: auto`.
- **Section headings** (H2/H3 titles): `--fs-xl`, `--fw-heavy`, `--lh-snug`, `--tracking-tight`, centered at every width, `max-width: 24ch`, `margin-inline: auto`, `text-wrap: balance`.
- **No italics.** Google Sans ships no italic file; a standfirst is set apart by size, never by synthesized italic.
- **Theme colors.** Everything uses the existing tokens, so light mode is the same layout on `--bg` `#f6f5f3` with `--text` `#111113`; hairlines are `--border` (rows) and `--border-strong` (rules that carry structure). The only per-theme asset is the JOIN image pair (`.img-dark` / `.img-light`, already swapped by the existing CSS rule).
- **Links in running text** (`.case a:not([class])`, the credit link): `--accent`, underline 1px, `text-underline-offset: 0.2em`; hover and focus: underline 2px. Focus ring stays global (`--accent`, 2px, offset 3px).

#### A. `/tech/` (Projects)

Structure, top to bottom: head → project list (`ul.projects`, four `li > article.project`, order JOIN → datafromzero → keeploop → Mini Wrangling) → end block. Container `--content` (72rem) at every width.

**Head** `section.container.tech-head`, centered at every width (`display: grid; justify-items: center; text-align: center`):
1. H1 `.ed-title` "Projects" (it moves above the pill, the order BRIEF §3 gives).
2. `.pill.pill--status.pill--open`, margin-top `--space-4`. It is 327px wide at 360px; below 24rem set `white-space: normal` so it can wrap rather than overflow.
3. `ul.socials` (centered default; drop `.socials--start`), margin-top `--space-5`. The 52px round icon buttons are unchanged.

Padding-top `--space-8` (64px), `--space-9` (96px) from 60rem. Head to the first row: `--space-8`, `--space-9` from 60rem.

**Project row** `article.project` (one per `li`):
- Rules: each `li` has `border-top: 1px solid var(--border)`; the last `li` also `border-bottom`. Row padding on the `li` (not the article, so the clickable area is the content only): `--space-6` (32px) top and bottom on phones, `--space-7` (48px) from 48rem.
- DOM order inside the article stays: art, then body.
- **Phones (< 48rem):** one column. Art full width, 16:10, then the body with margin-top `--space-5`.
- **48rem to < 60rem:** `display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); column-gap: var(--space-6); align-items: start`. Art goes to column 2 (`grid-column: 2; grid-row: 1`), body to column 1. At 768 each column is about 343px; art about 343×214.
- **≥ 60rem:** `grid-template-columns: minmax(0, 5fr) minmax(0, 6fr); column-gap: var(--space-8)`. At 1440 the body column is about 494px and the art about 593×371.
- **Art** `.project__art.sq`: `aspect-ratio: 16 / 10`, `overflow: hidden`, `border-radius: var(--r-md)` (phones) / `var(--r-lg)` (from 48rem), `background: var(--bg-elev)`, `box-shadow: inset 0 0 0 1px var(--ring-photo)` drawn above the image (use an `::after` ring like `.frame`, since an inset shadow sits under the img). Image `object-fit: cover`, lazy, async, width/height 1200×750. `sizes="(min-width: 60rem) 37rem, (min-width: 48rem) calc(50vw - 3rem), calc(100vw - 2rem)"`. Themed pairs keep `.img-dark` + `.img-light` (both lazy, so the hidden one is never fetched). No crop change: never square-crop these images (the keeploop banner and the charts would lose their edges).
- **Body** `.project__body`, a flex column, `max-width: 32rem`:
  - `.project__label`: `--fs-sm`, weight 500, `--text-faint`, sentence case as written in the HTML (remove `text-transform: uppercase` and the label tracking).
  - `h2.project__title`: `--fs-xl`, `--fw-heavy`, `--lh-snug`, `--tracking-tight`, `--text`, left-aligned (rows are lists, not headings over text), margin-top `--space-2`.
  - `.project__desc`: `--fs-base`, `--lh-copy`, `--text-muted`, margin-top `--space-3`.
  - `ul.chips` (outlined tags, Google Design style), margin-top `--space-4`, gap `--space-2`: each `li` `padding: var(--space-2) var(--space-3)`, `border: 1px solid var(--text-faint)`, `border-radius: var(--r-pill)`, `--fs-xs`, weight 500, `--lh-solid`, color `--text`. Not interactive, so no 44px rule.
  - `.project__foot`, margin-top `--space-5`: `display: flex; align-items: center; justify-content: space-between`. Left: `a.btn.btn--ghost.project__more` "Read more" + arrow (external ones keep the arrow rotated -45deg via `rotate` on the svg, never on the link). Right: the existing `.icon-star` (44px circle, star only).
- **Whole-row click** (LESSONS 2026-12-09): `article.project { position: relative; }`; `.project__more::after { content: ""; position: absolute; inset: 0; }`; `.project__more` has no transform at any state (`.project__more:active { transform: none; }` and drop `transform` from its transition); `.icon-star` keeps `position: relative; z-index: 1`. Test real mouse and touch clicks on each row's image, title and description, not just the button.
- **Hover** (inside `@media (hover: hover)`, mouse only) and **focus** (`.project:has(:focus-visible)`): the title gets `text-decoration: underline; text-decoration-thickness: 2px; text-underline-offset: 0.18em; text-decoration-color: var(--accent)`; the art ring becomes `--border-strong`; the Read more border becomes `--text`. No background fill, no lift, no scale. The star keeps its own accent fill on hover/focus.

**End block** `section.container.tech-end`, centered: margin-top `--space-9`, padding-bottom `--space-section`, no border (the last row's rule closes the list). H2 "More code on GitHub." with the section-heading style; `p` `--fs-base`, `--text-muted`, margin-top `--space-3`; `.btn-row` centered (`justify-content: center`), margin-top `--space-6`: the primary "GitHub profile" (the page's only filled button) and the ghost "Contact". Copy unchanged.

#### B. `/tech/join-order-bench/` (case study)

Wrapper `article.case` (replaces `article.brew.brew--case`). Three widths, all centered with `margin-inline: auto` and capped by the container (`width: min(100% - 2 * var(--gutter), <width>)`):
- **Text** `--prose`: full container on phones, 36rem from 48rem, **46rem from 60rem** (set `.case { --prose: 46rem; --measure: 46rem; }` inside the 60rem query, as `.brew` does).
- **Figure** `--prose-wide` (56rem): the flow, code, table and charts. Wider than the text from 60rem, as on Google Design.
- **Hero** `--content` (72rem): never wider than the 1200w source.

Top to bottom (vertical spacing in brackets is the gap above the item):

1. **Head** `header.case__head`, centered, text width, padding-top `--space-7` (phones) / `--space-9` (from 60rem): breadcrumb (`justify-content: center`; links keep 44px height) → H1 `.ed-title` "Does the database pick the right join order?" [`--space-3`] → `.byline` [`--space-4`], centered, `--fs-sm`, `--text-faint`, author link `--text-muted` weight 500.
2. **Hero** `figure.case__hero`, hero width [`--space-6` phones, `--space-8` from 60rem]: `div.case__hero-art.sq` 16:10, `--r-md` (phones) / `--r-lg` (from 48rem), `overflow: hidden`, `background: var(--bg-elev)`, 1px `--ring-photo` ring in an `::after`. Two images, width 1200, height 750, `srcset` 640w/1200w, `sizes="(min-width: 76rem) 72rem, calc(100vw - 2rem)"`, `decoding="async"`: `tech-join-order-dark-*` with `class="img-dark"` and `fetchpriority="high"` (eager, the LCP image, 8 KB at 640w / 18 KB at 1200w); `tech-join-order-light-*` with `class="img-light"`, `loading="lazy"` and `fetchpriority="high"` (an eager image downloads even when hidden; lazy keeps dark-mode visitors from fetching it). Alt text: reuse the Tech card's. `figcaption` [`--space-3`], left-aligned, `max-width: var(--measure)`, `--fs-sm`, `--lh-copy`, `--text-muted`: one sentence on what the chart shows, then a second line `Source: <a>join-order-bench on GitHub</a>` in `--fs-xs`, `--text-faint`. Content-researcher writes the caption from the alt-text facts (DuckDB top panel, Postgres bottom, log scale, DP pick, engine optimizer, left-to-right).
3. **Part 1, Brief** `section.case__part` `aria-labelledby="part-brief"` [`--space-section`]. Every part opens with `h2.case__part-title` ("Brief", "Method", "Outcome"; three new structural words, content-researcher may rename): text width, centered, `--fs-sm`, weight 500, `--text-faint`, a 1px `--border-strong` rule above it across the text width, `padding-top: var(--space-4)`. Then:
   - Standfirst `p.case__standfirst` (the current head lede, moved here) [`--space-6`]: left-aligned, `--fs-lg`, `--lh-copy`, `--text`.
   - Credit row `div.case__credit` [`--space-5`]: `display: flex; align-items: center; justify-content: space-between; gap: var(--space-4)`; `padding-block: var(--space-3)`; `border-block: 1px solid var(--border)`. Left: the credit `p` (`--fs-sm`, `--text-muted`, the v1 link in the link style). Far right: `.icon-star` (unchanged, 44px).
   - `div.case__sec` "At a glance" [`--space-8`]: `h3.case__title` then the existing `dl.stats` [`--space-5`] at text width, flat (no card). Scope the overrides as `.case .stats` (ai-income-lab also uses `.stats`): `dt` gets `--fw-heavy`; the first `dt` stays `--accent` (a DP value); everything else as today.
4. **Part 2, Method** `section.case__part` `aria-labelledby="part-method"` [`--space-chapter`]:
   - `div.case__sec`: `h3.case__title` "One command, five stages" [`--space-7` after the part title], the current lede as a body paragraph, then `ol.flow` [`--space-7`], figure width.
   - `div.case__sec` [`--space-section`]: `h3` "Taking the optimizer's hands off the wheel", body paragraph, then `figure.code` [`--space-7`], figure width.
5. **Part 3, Outcome** `section.case__part` `aria-labelledby="part-outcome"` [`--space-chapter`]:
   - `div.case__sec`: `h3` "On Postgres, the textbook DP won", body paragraph, `.table-scroll` [`--space-7`], `.results__note` [`--space-3`], the spread chart figure [`--space-8`].
   - `div.case__sec` [`--space-section`]: `h3` "The cost model is the weak link", body paragraph, model chart [`--space-7`], the second paragraph [`--space-7`], cards chart [`--space-7`].
   - `div.case__sec` [`--space-section`]: `h3` "Three commands", `figure.code` [`--space-5`], then the CI sentence as a body paragraph [`--space-5`].
   - Padding-bottom of the last part: `--space-chapter`.

Only the three part titles are landmarks (`section` + `aria-labelledby`); the `div.case__sec` blocks are not, so no two landmarks share a label. Heading outline: H1 → H2 part → H3 topic.

**Body paragraphs** `.case__sec > p` and `.case__part > p`: text width, left-aligned at every width, `--fs-article` (17-19px), `--lh-body`, `--text` (Google Design sets body copy in the full text color); gap between paragraphs `--space-4`; first paragraph after an H3 `--space-5`. Every former `.chapter__lede` paragraph becomes a body paragraph (no more 20-28px ledes in the body).

**Components, restyled flat** (`.flow`, `.code`, `.table-scroll`, `.results`, `.tk-*` are used only on this page, so edit them in place; scope `.stats` and `.chart-figure` overrides under `.case`):
- **`.flow`** (five stages): no boxes, no background, no glow, no arrows. Phones: one column; each `li` `padding-block: var(--space-4)`, `border-top: 2px solid var(--border-strong)`. From 48rem: `repeat(5, minmax(0, 1fr))`, `column-gap: var(--space-4)`, each `li` `padding-top: var(--space-4)` with the same 2px top rule. `li.is-key` (dbt build): top rule `--text` instead of `--border-strong`. Stage name in `--font-mono` (a pipeline command), `--fs-sm`, weight 500, `--text`; the `span` detail in `--font-sans`, `--fs-sm`, `--text-muted`, margin-top `--space-1`.
- **`.code`**: keeps its box (code needs a surface): `--bg-elev`, 1px `--border`, `--r-md`. A slim 44px header on `--surface` (file name left in `--text-faint` mono; icon-only copy right, as on GitHub, Jupyter and Quarto): a 32px square button, `--r-xs`, transparent until hover, a 44px hit area through `::before`; on success the copy icon becomes an `--accent` check for 2 s and a live region says "Copied to clipboard" (owner request 2026-12-10, replacing the "Copy" pill). The handler lives in `site.js`. Monochrome syntax: `.tk-k` `--text` weight 600, `.tk-f` `--text`, `.tk-s` `--text-muted`, `.tk-c` `--text-faint`.
- **Zoomable charts**: on desktop, a pill "Reset view" (counterclockwise arrow, `--bg-elev`, 1px `--border-strong`) appears at the chart's top right as soon as the view differs from the drawn one, and redraws the chart on click (owner request 2026-12-10). `window.chartReset(el, redraw)` in `site.js`; phones never zoom, so they never show it. Static charts (the datafromzero bar chart, the espresso chart) have none.
- **`.table-scroll`**: no box: border 0 except `border-block: 1px solid var(--border-strong)`, no background, no radius, no padding; still `overflow-x: auto`, `role="region"`, `tabindex="0"`, focusable with the global ring. `.results` cells: `padding: var(--space-3) var(--space-2)`, row hairlines `--border`; `thead th` in `--font-mono` (data-table header), `--fs-xs`, weight 500, `--text-faint`; body cells `--text-muted`; `td.is-best` `--accent`, `--fw-heavy`. `.results__note`: `--fs-sm`, `--text-faint`; keep the phone-only "Swipe…" span. `.results--nf` (Mini Wrangling's normal-form table, 2026-12-14): every column left-aligned and top-aligned, the fourth column wraps with `min-width: 13rem`. Mini Wrangling exhibits hold Plotly charts (`.exhibit .cc-chart--*`), one fixed height per chart with a matching CSS reserve so nothing shifts; palette: `--accent` for the group that passes, `--crema` for the contrast case, a neutral grey (`rgba(168,168,177,0.42)` dark, `rgba(79,79,87,0.3)` light) for the rest; legends anchor to the container's left edge; every chart has a `details.chart-table` fallback that scrolls sideways on phones.
- **Charts** `.case .chart-figure`: flat (border 0, background none, radius 0, **padding 0**), figure width. Keep `container-type: inline-size` on `.chart-figure`: with no padding the figure's content box is the chart's width, which is exactly the input `joinbench-charts.js` tests (`clientWidth < 640`), so the reserves stay correct: `.jb-chart--spread` 700/720px, `--model` 1040/640px, `--cards` 400/460px below/above a 640px container. Do not touch the `.jb-chart` reserve rules or the script. The `figcaption` stays on top: `.chart-figure__title` `--fs-base`, weight 600, `--text`; `.chart-figure__sub` `--fs-sm`, `--text-muted`, `max-width: var(--measure)`. After the `details.chart-table` add `p.chart-figure__source` (the class exists): `--fs-xs`, `--text-faint`, "Source: join-order-bench results CSVs" (charts are redrawn from the repo's results; wording to content-researcher). The Espresso chart (Coffee) keeps its elevated card: never edit the unscoped `.chart-figure` rules.
- **Width check at 768:** the container is about 718px, so charts get their desktop layout (≥ 640px) from about 700px viewport width up; test the reserves at 600, 640, 700 and 767px as well as 360/390/1440 (LESSONS 2026-11-14).

**Optional end list (needs owner OK; skip if not approved):** `section.case__related` [`--space-chapter`], content width: H2 "More projects" (section-heading style, left-aligned like Google's "Related") and a `ul.projects` with the other three rows from `/tech/`, identical markup, all images lazy.

#### C. Delete from the current build

- **HTML (both pages):** `<div class="ambient">`.
- **`/tech/` HTML:** `.brew-grid` on the list (use `ul.projects`), every `tcard*` class (`tcard`, `tcard__art`, `tcard__body`, `tcard__label`, `tcard__title`, `tcard__desc`, `tcard__foot`, `tcard__more`; rename to the `project*` equivalents), `socials--start`, `page-end` / `page-end__title` (use `tech-end`), `btn--primary` on the four Read more links (now `btn--ghost`).
- **Case study HTML:** `brew`, `brew--case`, `brew-head`, `brew-head__text`, `page-head__title` (use `ed-title`), `chapter`, `chapter--band`, `chapter--glance`, `chapter--warm`, `chapter--end`, `chapter__inner`, `chapter__title`, `chapter__lede`, `chapter__next`, `glance`, `glance--card`, `glance__title`, `case-meta`, `case-meta__credit`.
- **CSS:** every `.tcard*` rule, and `.tcard` from the shared selectors (`.brew-card, .tcard` in the squircle block, the card box, the 48rem padding rule, the focus and hover rules; the Coffee half stays); `.tech-head` (rewrite), `.socials--start`; `.page-end` from the four `:is(.about-cta, .page-end …)` selectors (only Tech used it; `.about-cta` keeps them); `.case-meta`, `.case-meta__credit`, `.brew--case …`, `.glance--card` and the 60rem block that centers them; `.flow li` box, `.is-key` glow and the `::after` arrows; the `.table-scroll` box. Keep `.brew-grid`, `.chapter*`, `.glance*`, the unscoped `.chart-figure` and `.stats` for Coffee and ai-income-lab.
- **Docs synced 2026-12-09** (owner approved): BRIEF §3 Tech row ("Coffee-style boxed card grid", "Coffee 'Chapters' style"), BRIEF §4 "A card treatment may be used on the Tech/Projects page", STATUS 2026-12-09 ("the case-study hero is text only"), and §2 here (ambient background is off on these two pages).

**Checks before QC:** no horizontal scroll at 360/390/768/1024/1440 in both themes; every touch target ≥ 44px (breadcrumb links, Read more, star, Copy, table region); real mouse and touch clicks on each Tech row's image, title and text; hero LCP image is the dark 640w/1200w file with `fetchpriority="high"`; CLS 0 while scrolling past all three charts at 390, 700 and 1440; Lighthouse mobile from a compressing server (`npx serve site`): Performance ≥ 90, Accessibility ≥ 95.

## 6. Motion

Every animation is gated on `prefers-reduced-motion: no-preference`; under `reduce`, all transitions and animations collapse to instant (including `animation-delay: 0s`, so staggers cannot reveal one by one), and GSAP is not loaded at all. Scroll reveals are retired site-wide (owner decision 2026-11-13): content is simply there, and the brew articles have no motion beyond hover feedback.

GSAP 3.15.1 is self-hosted in `site/assets/js/vendor/gsap-3.15.1/` (core, ScrollTrigger, ScrollSmoother, SplitText, ScrambleTextPlugin, MorphSVGPlugin; free under the GSAP Standard License). An inline loader in each page's `<head>` fetches only what that page uses, in order, then `site/assets/js/motion.js`: ScrollTrigger and ScrollSmoother on desktop pointers (`hover: hover` and `pointer: fine`) only; SplitText and ScrambleTextPlugin on Home; MorphSVGPlugin on Contact (the About write-on was removed 2026-12-09). A page with no intro loads no GSAP on phones. Pages whose intro starts hidden set `html.motion-intro` in the `<head>`, so the start state exists from first paint, with a 1.5s CSS safety net that shows everything if GSAP never arrives. ScrollSmoother wraps `main` and the footer in `#smooth-wrapper` / `#smooth-content` at runtime; the fixed header, ambient glow, cookie banner, and search dialog stay outside it, so never put `position: fixed` or `sticky` elements inside `main`. Native `element.scrollIntoView()` does not move the smoothed layer: scroll programmatically with `ScrollSmoother.get()?.scrollTo(el, true, "top 80px")` (fall back to native when it returns null). The smoother pauses while the search palette or the mobile menu is open, and focused elements glide into view with about 1 s of smoothing lag.

| Motion | Purpose |
|---|---|
| Home heading (GSAP SplitText, per letter) | Each letter enters from a fixed hand-picked cycle of upright moves (rise, drop, pop, stretch, slide), never rotating or wobbling. The "o" in "Welcome" (circle) and the "o" in "to" (square) start as small emerald shapes and become the letter. Letters land left to right in about 1.3s on desktop and 1s on phones, then one emerald light band sweeps across "John's Portfolio!". Hovering a letter replays its entrance (desktop pointers) |
| Home swash (GSAP, `strokeDashoffset`) | The emerald hand-drawn swash under "John's Portfolio!" draws once, after the letters land: 1.6s, `power1.inOut`, `autoRound: false` (GSAP's default px rounding would make a `pathLength="1"` stroke pop in instead of draw) |
| Home subtitle (GSAP ScrambleText) | Each of the three items decodes left to right in 0.55s. Screen readers keep the real text; the scramble runs in an `aria-hidden` overlay that is removed when it settles |
| Home portrait | Pops in straight from 0.9 to 1 scale; on desktop pointers it tilts toward the pointer by at most 4deg (`quickTo`, 0.5s) and levels on leave |
| Contact heading morph (GSAP MorphSVG) | "Let's talk." is inline SVG glyph outlines (Google Sans, one path per glyph, regenerated with `docs/tools/contact-glyphs.py`). Each glyph starts as a small solid emerald shape (circle, rounded square, pill; dots for the apostrophe and the full stop) and morphs into its letter left to right while the fill eases to the heading color. Once, upright, no shapes at rest, no typing |
| Smooth scrolling (GSAP ScrollSmoother, `smooth: 1.1`) | Inertial, glide-to-stop wheel/trackpad scrolling. Desktop pointers only (`hover: hover` and `pointer: fine`); phones and tablets keep native scrolling. Same-page anchors glide and land under the header; deep links (`/tech/#…`) land under the header too |
| Search palette open/close (CSS) | Spring open with staggered results (`--ease-spring`, `--dur-spring` 450ms), fast `--ease-exit` close, interruptible; reduced motion: opacity only |
| Portrait halo (slow conic rotation) | Draws the eye to the one hero visual |
| Home index emerald wipe, Contact tile spring, arrow nudge | Feedback that a row or tile is interactive. Home rows wipe `--accent` across on hover, focus and press (mouse-only hover). Contact tiles lift 3px and scale 1.08 with `--ease-spring`; reduced motion: color only |
| Cross-document View Transitions | Smooth page-to-page navigation where supported |
| Pulse on the "Open to internships" dot | Signals live availability (the only perpetual loop besides the halo) |

## 7. Accessibility

Skip link; visible focus ring (`--accent`, 2px, offset 3px); touch targets ≥ 44px; meaningful alt text; external links announce new tabs; `aria-current` on the active nav item; diagrams carry a text `aria-label`; color contrast ≥ 4.5:1 for text in both themes.

## 8. Imagery

Local WebP only (`site/assets/img/`), generated from originals kept outside the repo (`C:\Users\hmn19\Pictures\portfolio-originals\`). Responsive `srcset`/`sizes`, explicit dimensions (no CLS), `fetchpriority="high"` on the hero portrait, lazy-loading elsewhere.
