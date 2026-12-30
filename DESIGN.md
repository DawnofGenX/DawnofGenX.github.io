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

<!-- impeccable:design-map -->
Name: Priyansh Kansara — The Lab Ledger
Colors: primary: emerald-signal #0d6f64; neutral: paper-ground #fbfbfd; primary: emerald-ink #0b5f55; primary: emerald-wash #e8f6f2; primary: emerald-hairline #b6e2d8 (+19 more in the sidecar)
Fonts: Newsreader (display, headline, title, title-sm); IBM Plex Sans (lede, body, body-sm); JetBrains Mono (mono-spec, mono-id, mono-meta)
Type sizes: display clamp(2.5rem, 1.85rem + 3vw, 4.15rem), headline clamp(1.5rem, 1.28rem + 0.95vw, 2.05rem), title 1.375rem, title-sm 1.1875rem, lede clamp(1.125rem, 1.04rem + 0.32vw, 1.3125rem) (+5 more in the frontmatter)
Spacing: s-1 0.25rem, s-2 0.5rem, s-3 0.75rem, s-4 1rem, s-5 1.5rem, s-6 2rem, s-7 3rem, s-8 4.5rem, s-9 6rem
Radius: focus 3px, code 4px, sm 6px, pill 999px
North Star: "The Lab Ledger"
Rules:
- The Calibrated Emerald Rule. Reserve the emerald-teal accent strictly for interactive links, keyboard focus rings, caret color, selection wash, and concise role/metadata tags — never flood large backgrounds or decorative blocks with accent chroma.
- The Dual-Ground Parity Rule. Every light-mode neutral and accent token maps one-to-one to a dark-mode counterpart via `@media (prefers-color-scheme: dark)`; maintain at least 4.5:1 contrast for body copy and 3:1 for large display text in both modes.
- The Tabular Telemetry Rule. Apply `font-variant-numeric: tabular-nums` to spec strip values, benchmark narratives, metadata lines, and PR identifiers so numbers align cleanly; restrict `JetBrains Mono` to real identifiers, versions, code, and measurements.
- The Zero-Shadow Ledger Rule. Never add decorative `box-shadow` cards, colored halos, or elevated list-item panels; distinguish interactive priority using hairline contrast (`--line-strong` vs `--line`), emerald-wash tinting, and crisp underline transitions.
Don't:
- Don't place an eyebrow or kicker pill above `h1` or section headings.
- Don't enclose benchmark items, secondary tools, or PR rows in shadowed rounded card boxes (`box-shadow` is banned on content surfaces).
- Don't add one-sided left vertical border stripes (`border-left: 3px`) to lists or callouts.
- Don't substitute overused system or trend sans fonts (`Inter`, `Roboto`, `Plus Jakarta Sans`, `Space Grotesk`) for the committed `Newsreader` + `IBM Plex Sans` pairing.
- Don't use `JetBrains Mono` outside code tokens, package versions, PR IDs, or quantitative telemetry.
Components (8): Spec Strip (`dl.facts`), Approach Row (`.principle-row`), Skip Link (`.skip-link`), Primary Action Pill, Secondary Contact Pill, Inline Code Token, Skip Link, Benchmark Ledger Row
Map: public/fonts/
Full: .impeccable/design-full.md (read a section when you need its detail)
