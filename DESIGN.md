---
name: Priyansh Kansara — The Lab Ledger
description: Evidence-first engineering portfolio rendered as an editorial benchmark sheet with hairline rules and dual-ground light/dark parity.
colors:
  emerald-signal: "#0d6f64"
  emerald-ink: "#0b5f55"
  emerald-wash: "#e8f6f2"
  emerald-hairline: "#b6e2d8"
  mint-signal-dark: "#3ddc97"
  mint-ink-dark: "#6ee7b7"
  pine-wash-dark: "#0e2a22"
  pine-hairline-dark: "#1d4c3c"
  paper-ground: "#fbfbfd"
  paper-elevated: "#ffffff"
  paper-sunken: "#f2f2f5"
  ink-primary: "#1d1d1f"
  ink-secondary: "#3d3d42"
  ink-muted: "#5c5c63"
  rule-subtle: "#e2e2e8"
  rule-strong: "#c8c8d1"
  obsidian-ground: "#0b0b0d"
  obsidian-elevated: "#141417"
  obsidian-sunken: "#111114"
  chalk-primary: "#f5f5f7"
  chalk-secondary: "#c9c9d0"
  chalk-muted: "#9a9aa4"
  slate-rule-dark: "#26262c"
  slate-rule-strong-dark: "#3a3a43"
typography:
  display:
    fontFamily: "Newsreader, Georgia, 'Times New Roman', serif"
    fontSize: "clamp(2.5rem, 1.85rem + 3vw, 4.15rem)"
    fontWeight: 500
    lineHeight: 1.02
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Newsreader, Georgia, 'Times New Roman', serif"
    fontSize: "clamp(1.5rem, 1.28rem + 0.95vw, 2.05rem)"
    fontWeight: 500
    lineHeight: 1.15
    letterSpacing: "-0.022em"
  title:
    fontFamily: "Newsreader, Georgia, 'Times New Roman', serif"
    fontSize: "1.375rem"
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: "-0.018em"
  title-sm:
    fontFamily: "Newsreader, Georgia, 'Times New Roman', serif"
    fontSize: "1.1875rem"
    fontWeight: 500
    lineHeight: 1.25
    letterSpacing: "-0.012em"
  lede:
    fontFamily: "IBM Plex Sans, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
    fontSize: "clamp(1.125rem, 1.04rem + 0.32vw, 1.3125rem)"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "-0.008em"
  body:
    fontFamily: "IBM Plex Sans, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
    fontSize: "1.03125rem"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "-0.008em"
  body-sm:
    fontFamily: "IBM Plex Sans, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.62
    letterSpacing: "-0.008em"
  mono-spec:
    fontFamily: "JetBrains Mono, ui-monospace, SFMono-Regular, Menlo, Consolas, monospace"
    fontSize: "0.86rem"
    fontWeight: 500
    lineHeight: 1.4
  mono-id:
    fontFamily: "JetBrains Mono, ui-monospace, SFMono-Regular, Menlo, Consolas, monospace"
    fontSize: "0.82rem"
    fontWeight: 500
    lineHeight: 1.5
  mono-meta:
    fontFamily: "JetBrains Mono, ui-monospace, SFMono-Regular, Menlo, Consolas, monospace"
    fontSize: "0.78rem"
    fontWeight: 400
    lineHeight: 1.4
rounded:
  focus: "3px"
  code: "4px"
  sm: "6px"
  pill: "999px"
spacing:
  s-1: "0.25rem"
  s-2: "0.5rem"
  s-3: "0.75rem"
  s-4: "1rem"
  s-5: "1.5rem"
  s-6: "2rem"
  s-7: "3rem"
  s-8: "4.5rem"
  s-9: "6rem"
components:
  action-primary:
    backgroundColor: "{colors.emerald-wash}"
    textColor: "{colors.emerald-ink}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.pill}"
    padding: "0 1rem"
    height: "44px"
  contact-pill:
    backgroundColor: "{colors.paper-ground}"
    textColor: "{colors.emerald-ink}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.pill}"
    padding: "0 1rem"
    height: "44px"
  inline-code:
    backgroundColor: "{colors.paper-sunken}"
    textColor: "{colors.ink-primary}"
    typography: "{typography.mono-id}"
    rounded: "{rounded.code}"
    padding: "0.06em 0.34em"
  skip-link:
    backgroundColor: "{colors.paper-elevated}"
    textColor: "{colors.emerald-ink}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.sm}"
    padding: "0.65rem 1rem"
  ledger-row:
    backgroundColor: "{colors.paper-ground}"
    textColor: "{colors.ink-secondary}"
    typography: "{typography.body-sm}"
    padding: "1.5rem 0"
  pr-row:
    backgroundColor: "{colors.paper-ground}"
    textColor: "{colors.ink-secondary}"
    typography: "{typography.body-sm}"
    padding: "0.78rem 0"
---

# Design System: Priyansh Kansara — The Lab Ledger

## Overview

**Creative North Star: "The Lab Ledger"**

The portfolio treats engineering evidence like a calibrated lab notebook: quiet surfaces, crisp typographic hierarchy, strict horizontal hairline rules, and zero decorative ornament. Editorial display serifs anchor identity and sections, technical sans carries analytical prose within a 64ch measure, and tabular monospace isolates versions, PR IDs, and telemetry.

Structural separation relies on 1px horizontal rules and generous vertical whitespace rather than boxed cards, drop shadows, or eyebrow kickers. Light (`#fbfbfd`) and dark (`#0b0b0d`) modes share full WCAG AA parity via `prefers-color-scheme`.

Confirmed visual rejections: shadowed rounded card-grid stacks, kicker/eyebrow pills above headings, one-sided left accent bars on lists, gradient text, and monospace as decorative costume.

**Key Characteristics:**
- Self-hosted variable fonts in `public/fonts/`: `Newsreader` (display), `IBM Plex Sans` (body), and `JetBrains Mono` (code/IDs/metrics).
- Flat, zero-shadow hierarchy built from 1px horizontal rules (`--line` and `--line-strong`).
- Dual-ground light and dark parity anchored by one calibrated emerald-teal accent family.
- Direct, high-contrast interactive states with 44px minimum touch targets on primary and contact links.

## Colors

Quiet neutral ground paired with one calibrated emerald-teal accent shifting luminance cleanly between daylight paper and obsidian dark mode.

### Primary
- **Emerald Signal** (`#0d6f64`) / **Mint Signal Dark** (`#3ddc97`): Focus rings, caret color, active borders.
- **Emerald Ink** (`#0b5f55`) / **Mint Ink Dark** (`#6ee7b7`): Text links, role descriptor, mono metadata, PR IDs.
- **Emerald Wash** (`#e8f6f2`) / **Pine Wash Dark** (`#0e2a22`): Primary action pill fill and text selection highlight.
- **Emerald Hairline** (`#b6e2d8`) / **Pine Hairline Dark** (`#1d4c3c`): Resting link underlines and primary pill border.

### Neutral
- **Paper Ground** (`#fbfbfd`) / **Obsidian Ground** (`#0b0b0d`): Page canvas.
- **Paper Elevated** (`#ffffff`) / **Obsidian Elevated** (`#141417`): Floating skip-link surface.
- **Paper Sunken** (`#f2f2f5`) / **Obsidian Sunken** (`#111114`): Inline code chip background.
- **Ink Primary** (`#1d1d1f`) / **Chalk Primary** (`#f5f5f7`): Headings, bold leads, inline code text.
- **Ink Secondary** (`#3d3d42`) / **Chalk Secondary** (`#c9c9d0`): Benchmark summaries, PR impacts, body prose.
- **Ink Muted** (`#5c5c63`) / **Chalk Muted** (`#9a9aa4`): Labels, proof line, report links, footer.
- **Rule Subtle** (`#e2e2e8`) / **Slate Rule Dark** (`#26262c`): Row dividers and section borders.
- **Rule Strong** (`#c8c8d1`) / **Slate Rule Strong Dark** (`#3a3a43`): Top ledger rules, scrollbar thumb, secondary pill borders.

### Named Rules
**The Calibrated Emerald Rule.** Reserve the emerald-teal accent strictly for interactive links, keyboard focus rings, caret color, selection wash, and concise role/metadata tags — never flood large backgrounds or decorative blocks with accent chroma.

**The Dual-Ground Parity Rule.** Every light-mode neutral and accent token maps one-to-one to a dark-mode counterpart via `@media (prefers-color-scheme: dark)`; maintain at least 4.5:1 contrast for body copy and 3:1 for large display text in both modes.

## Typography

**Display / Body / Mono Fonts:** Self-hosted variable WOFF2 files in `/fonts/` (`font-display: swap`, `font-weight: 400 700`), latin subsets preloaded for `Newsreader` and `IBM Plex Sans`. `Newsreader` (`Georgia`, `'Times New Roman'`, serif) anchors names, sections, and repo titles. `IBM Plex Sans` (`-apple-system`, `BlinkMacSystemFont`, `'Segoe UI'`, sans-serif) handles analytical prose. `JetBrains Mono` (`ui-monospace`, `SFMono-Regular`, `Menlo`, `Consolas`, monospace) renders code, versions, PR IDs, and spec values.

### Hierarchy
- **Display** (`Newsreader`, 500, `clamp(2.5rem, 1.85rem + 3vw, 4.15rem)`, lh `1.02`, tracking `-0.03em`): Hero name (`h1`).
- **Headline** (`Newsreader`, 500, `clamp(1.5rem, 1.28rem + 0.95vw, 2.05rem)`, lh `1.15`, tracking `-0.022em`): Section headings (`h2`).
- **Title / Title Small** (`Newsreader`, 500, `1.375rem` ledger / `1.1875rem` tooling): Repository titles and sub-headings.
- **Lede** (`IBM Plex Sans`, 400, `clamp(1.125rem, 1.04rem + 0.32vw, 1.3125rem)`, lh `1.5`, `max-width: 58ch`): Hero statement.
- **Body / Body Small** (`IBM Plex Sans`, 400, `1.03125rem` base / `0.9375rem` rows, lh `1.5–1.62`, `max-width: 64ch`): Prose, impacts, actions.
- **Mono Spec / ID / Meta** (`JetBrains Mono`, `0.86rem` spec / `0.82rem` PR ID / `0.78rem` meta): Real identifiers, versions, and code chips (`0.86em`).

### Named Rules
**The Tabular Telemetry Rule.** Apply `font-variant-numeric: tabular-nums` to spec strip values, benchmark narratives, metadata lines, and PR identifiers so numbers align cleanly; restrict `JetBrains Mono` to real identifiers, versions, code, and measurements.

## Layout

Single-column container (`max-width: 64rem`, centered), gutters `clamp(1rem, 4vw, 2rem)`, prose measure `64ch`. Breakpoint `48rem` shifts stacked mobile layouts to desktop grids:
- **Hero spec strip (`dl.facts`):** 2 cols → 4 cols (`gap: 1rem 2rem`).
- **Benchmark ledger (`.ledger-row`):** 1 col → 2 cols (`minmax(15rem, 18.5rem) 1fr`, `gap: 2rem`).
- **Verification tooling (`.other-grid`):** 1 col → 3 equal cols (`gap: 2rem`).
- **PR index (`.pr-row`):** 1 col → 2 cols (`minmax(16.5rem, 20.5rem) 1fr`, `gap: 1.5rem`).
- **Approach (`.principle-row`):** 1 col → 2 cols (`minmax(15rem, 18.5rem) 1fr`, `gap: 2rem`).

Section top padding `clamp(3rem, 6.5vw, 4.5rem)` keeps headings optically closer to their content than to the section above.

## Elevation & Depth

Strictly flat with **no box-shadow**. Hierarchy uses 1px horizontal hairlines, subtle tonal shifts (`--bg-sunken`, `--accent-wash`, `--bg-elev`), weight/scale contrast, and whitespace.

**The Zero-Shadow Ledger Rule.** Never add decorative `box-shadow` cards, colored halos, or elevated list-item panels; distinguish interactive priority using hairline contrast (`--line-strong` vs `--line`), emerald-wash tinting, and crisp underline transitions.

## Shapes

Sharp horizontal rows (`0px`) paired with small functional radii: `3px` on `:focus-visible` outlines, `4px` on inline code chips (`1px solid --line`), `6px` on the skip-link (`1px solid --line-strong`), and `999px` on pill actions (`min-height: 44px`).

## Components

- **Primary Action Pill (`.action-primary` / `.contact-primary`):** Tinted `--accent-wash` fill, `1px solid --accent-line`, `--accent-ink` text, `999px` radius, `padding: 0 1rem`, `min-height: 44px`. Hover darkens border to `--accent`; focus uses `2px solid --accent` outline (`3px` offset).
- **Secondary Contact Pill (`.contact-links a`):** Transparent fill, `1px solid --line-strong`, `--accent-ink` text, `999px` radius, `padding: 0 1rem`, `min-height: 44px`. Hover shifts border to `--accent` and text to `--ink`.
- **Spec Strip (`dl.facts`):** Hairline top/bottom (`1px solid --line`); `dt` muted `0.8125rem`, `dd` `JetBrains Mono` `0.86rem` tabular-nums.
- **Benchmark Ledger Row (`.ledger-row`):** Top rule `--line-strong`, row dividers `--line`, `padding: 1.5rem 0`. Title link in `Newsreader`, mono meta in `--accent-ink`, optional report link (`min-height: 44px`, inline 13×13 SVG arrow translating `(1.5px, -1.5px)` on hover), impact prose in `--ink-2` (`64ch`).
- **Verification Tooling Grid (`.other-grid`):** Hairline-topped 3-column row (`CiteSure`, `Vishwas`, `UARTScope`), zero box borders or shadows.
- **Upstream PR Index Row (`.pr-row`):** `padding: 0.78rem 0`, `--line` divider, `JetBrains Mono` `0.82rem` link (`overflow-wrap: anywhere`) paired with `--ink-2` impact.
- **Approach Row (`.principle-row`):** Hairline-divided `dt`/`dd` pairs (`padding: 1rem 0`), zero side borders.
- **Inline Code Token (`code`):** `--bg-sunken` fill, `1px solid --line`, `4px` radius, `0.06em 0.34em` padding, `0.86em` `JetBrains Mono`.
- **Skip Link (`.skip-link`):** Off-screen until `:focus-visible`, floating on `--bg-elev`, `1px solid --line-strong`, `6px` radius, `0.65rem 1rem` padding.

## Do's and Don'ts

### Do:
- **Do** keep every font self-hosted in `public/fonts/` with `font-display: swap` and variable weight range `400 700` (`Newsreader`, `IBM Plex Sans`, `JetBrains Mono`).
- **Do** separate benchmark entries, PR rows, and Approach items with `1px` horizontal hairlines (`--line` and `--line-strong`) and generous top spacing above section headings (`clamp(3rem, 6.5vw, 4.5rem)`).
- **Do** maintain exact light/dark token parity inside `@media (prefers-color-scheme: dark)` and theme browser surfaces (`::selection`, `caret-color`, `scrollbar-color`, `:focus-visible`).
- **Do** keep interactive primary links and report links at `min-height: 44px` and wrap reading prose to `64ch` with `tabular-nums`.
- **Do** draw UI arrows as crisp inline SVG strokes matching text weight instead of Unicode glyphs.

### Don't:
- **Don't** place an eyebrow or kicker pill above `h1` or section headings.
- **Don't** enclose benchmark items, secondary tools, or PR rows in shadowed rounded card boxes (`box-shadow` is banned on content surfaces).
- **Don't** add one-sided left vertical border stripes (`border-left: 3px`) to lists or callouts.
- **Don't** substitute overused system or trend sans fonts (`Inter`, `Roboto`, `Plus Jakarta Sans`, `Space Grotesk`) for the committed `Newsreader` + `IBM Plex Sans` pairing.
- **Don't** use `JetBrains Mono` outside code tokens, package versions, PR IDs, or quantitative telemetry.
