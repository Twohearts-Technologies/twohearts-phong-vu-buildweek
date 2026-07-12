---
name: Phong Vũ Demo — Blue System
description: Palette unification of the Twohearts pitch template around Phong Vũ brand blue.
colors:
  brand: "#1435C3"          # deep indigo — primary CTA, headline accent, "red"-tone markers
  brand-wash: "#EAF1FD"     # pale blue — hero + card washes  (--th-teal-lightest)
  azure: "#1B84D8"          # secondary accent — borders, arrows, links, "teal"-tone tags  (--th-teal)
  navy: "#10256B"           # dark bands + eyebrow/link text  (--th-teal-dark)
  cyan: "#8AD4F7"           # accents on dark bands  (--th-teal-light)
  ink: "#1B1B1B"
  ink-2: "#4A4A4A"
  ink-muted: "#79839C"      # blue-grey muted text  (--th-ink-3)
  line: "#DDE3F1"           # blue-grey borders  (--th-line)
  surface: "#FFFFFF"
  surface-sunken: "#F3F6FC" # blue-tinted section background
  footer-accent: "#A9C7FF"  # light periwinkle — footer headline accent
  success: "#1FAE62"        # kept green — semantic "delivered/checked" metrics only
rounded:
  sm: "8px"
  md: "12px"
  lg: "18px"
  xl: "28px"
  pill: "999px"
---

## Overview

Phong Vũ (P1) AI-sales-agent pitch microsite for enterprise retail decision-makers.
Personality: confident, trustworthy, corporate-tech. This is a **consistency retune**, not a
new system — the page inherited Twohearts' blue-**green** teal environment, which clashed with
the deep-indigo brand accent. The green content was the tell.

## Colors

The whole environment now shares the brand's blue hue family, drawn from the Phong Vũ logo
(deep indigo wordmark + cyan mark):

- **Deep indigo `#1435C3`** — the one brand accent: primary CTA, hero headline accent, pipeline
  input / demo-tag "red"-tone markers. Passed through code as the `brandColor` theme prop.
- **Azure `#1B84D8`** — secondary accent: secondary-CTA outline, pipeline arrows, link hover,
  card borders, "teal"-tone tags. Distinct enough from indigo to keep primary/secondary contrast.
- **Navy `#10256B`** — dark bands (Problem section, Footer) and dark text-on-light (eyebrows,
  links). White-on-navy ≈ 15:1.
- **Cyan `#8AD4F7`** — light accents on the navy bands (stat numbers, footer eyebrow).
- **Pale blue `#EAF1FD` / sunken `#F3F6FC`** — section and card washes; replaces the old cyan-white.
- **Green `#1FAE62`** kept **only** for the success checkmarks on the metrics list — semantic,
  not decorative; pairs with a text label, never color-alone.

Implementation note: the token names stay `--th-teal*` in `src/styles/theme.css` so every existing
`var(--th-teal*)` reference across components cascades from one edit. Hardcoded teal `rgba()`
shadows/glows/focus-rings were retuned to navy `rgba(15,28,90,x)` and brand `rgba(20,53,195,x)`.

## Do's and Don'ts

- **Do** route all environment color through `--th-teal*`; drive the single brand accent through
  the `brandColor` prop (`theme.brandColor`, default `#1435C3`).
- **Don't** reintroduce green/teal environment colors — keep green for success semantics only.
- **Don't** raise the azure secondary accent to the indigo primary's saturation, or the two CTAs
  stop reading as primary vs secondary.
