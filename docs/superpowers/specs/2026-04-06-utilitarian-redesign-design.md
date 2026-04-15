# Utilitarian Portfolio Redesign — Design Spec
**Date:** 2026-04-06  
**Branch:** new_design  
**Approach:** Option B — CSS overhaul + targeted HTML tweaks

---

## Overview

Refactor the existing single-page portfolio (`index.html`, `styles.css`) to adopt a Swiss/International typographic utilitarian aesthetic. The JS (`script.js`) is untouched. HTML changes are additive only (new elements, no structural rearrangement).

---

## Color Palette

| Variable          | Value     | Usage                                      |
|-------------------|-----------|--------------------------------------------|
| `--color-bg`      | `#0D0D0D` | Hero and footer (dark bookends)            |
| `--color-surface` | `#FBF9F5` | All content sections (warm off-white)      |
| `--color-primary` | `#4B0082` | Headings, borders, CTA fills, accents      |
| `--color-secondary`| `#2B4C7E`| Secondary text, social icon default state  |
| `--color-tertiary`| `#007ACC` | Links, tech tags, dash prefixes, nav logo  |
| `--color-ink`     | `#1C1C1C` | Body text on light backgrounds             |
| `--color-muted`   | `#A09C96` | Subdued text (hero bio, footer)            |
| `--color-rule`    | `#D0CCC6` | Hairline dividers on light sections        |
| `--color-surface-text`| `#FBF9F5` | Text on dark backgrounds              |

---

## Typography

- **Font family:** `IBM Plex Sans` (Google Fonts), weights 400/500/600/700
  - Replace `Inter` import in `<head>`
  - Update `--font-family` CSS variable
- **All-caps labels:** `letter-spacing: 0.15em`, `font-weight: 600`, `font-size: 0.75rem`
- **Section markers format:** `§ 01 — PROFILE` (replaces "About Me", "Skills & Technologies", etc.)
- **Line height:** `1.5` globally (down from `1.6`)
- **Transitions:** shortened to `0.15s ease`

---

## Global Rules

- **Zero border-radius** everywhere: buttons, cards, image, tags, resume container — all hard rectangles
- **No box-shadow** — borders handle all visual separation
- **No decorative pseudo-elements** (remove the offset frame from `.image-wrapper::before`)
- Existing fade-in / scroll reveal animations and mobile nav JS remain unchanged

---

## Navigation

| Property | Value |
|----------|-------|
| Background | `#0D0D0D` |
| Bottom border | `1px solid #4B0082` |
| Logo `JG` | `#007ACC`, uppercase, weight 700 |
| Nav links | Uppercase, `letter-spacing: 0.1em`, weight 500, `#FBF9F5` |
| Active link indicator | `2px solid #4B0082` top border (replaces underline animation) |
| Mobile hamburger | Unchanged behavior |

---

## Hero Section (dark)

**Layout:** Two-column flex row — text left (~60%), barcode right (~40%).  
**Background:** `#0D0D0D`  
**Bottom boundary:** Full-width `1px` rule in `#4B0082`

### Text column
- Small label above name: `PORTFOLIO — 2026` — all-caps, `#007ACC`, `0.15em` tracking
- Name: `JACK GRACE` — uppercase, `clamp(3rem, 10vw, 6rem)`, weight 700, `#FBF9F5`
- Title: `SOFTWARE ENGINEER` — uppercase, `clamp(1rem, 3vw, 1.5rem)`, weight 600, `#4B0082`, tracked
- Bio paragraph: existing text, `#A09C96`, `font-size: 1rem`
- CTA button: hard rectangle (`border-radius: 0`), `#4B0082` fill, `#FBF9F5` text, `border: 2px solid #4B0082`

### Barcode column
- **New HTML element** added inside `.hero-content`: `<div class="hero-barcode">`
- Contains an inline SVG barcode — alternating vertical bars of varying widths
- Encodes decorative serial: `JG-2026-SWE`
- Bar color: `#FBF9F5` on dark background
- Below bars: `<p class="barcode-label">JG-2026-SWE</p>` and `<p class="barcode-sub">TORONTO, CA</p>` in small monospaced-style tracked text, `#A09C96`
- On mobile (`<768px`): barcode column hidden (`display: none`)

---

## About Section (`§ 01 — PROFILE`)

- **Background:** `#FBF9F5`
- **Top border:** `1px solid #4B0082`
- Section title text changed from `About Me` → `§ 01 — PROFILE`
- Section title styled: all-caps, `#4B0082`, `letter-spacing: 0.15em`, `font-size: 0.85rem`, weight 600 — remove the `::after` line decoration
- Two-column grid preserved (`3fr 2fr`)
- Body text: `#1C1C1C`, `line-height: 1.6`
- Photo: `border-radius: 0`, `border: 2px solid #4B0082` — remove `.image-wrapper::before` pseudo-element entirely

---

## Skills Section (`§ 02 — CAPABILITIES`)

- **Background:** `#FBF9F5`
- **Top border:** Full-width `1px solid #D0CCC6`
- Section title: `§ 02 — CAPABILITIES`
- Skill category cards:
  - `border-radius: 0`
  - `border: 1px solid #D0CCC6`
  - `background: #FBF9F5`
  - Hover: border changes to `1px solid #4B0082`, no lift/transform
- Category `h3`: all-caps, `#4B0082`, `border-left: 2px solid #007ACC`, `padding-left: 8px`
- Skill list items: replace `▹` prefix with `—` in `#007ACC`

---

## Projects Section (`§ 03 — WORK`)

- **Background:** `#FBF9F5`
- **Top border:** Full-width `1px solid #D0CCC6`
- Section title: `§ 03 — WORK`
- Project cards:
  - `border-radius: 0`
  - `border: 1px solid #D0CCC6`
  - `background: #FBF9F5`
  - Hover: `border-left: 3px solid #4B0082`, no lift/transform
- Project images: `object-fit: cover`, `border-radius: 0`
- Tech tags (`.project-tech li`):
  - Remove pill shape (`border-radius: 0`)
  - `border: 1px solid #007ACC`
  - `color: #007ACC`
  - `background: transparent`
- Project title: `#1C1C1C`, weight 600
- Project description: `#2B4C7E`
- Link icons: `#2B4C7E` default, `#4B0082` on hover

---

## Resume Section (`§ 04 — RESUME`)

- **Background:** `#FBF9F5`
- **Top border:** Full-width `1px solid #D0CCC6`
- Section title: `§ 04 — RESUME`
- Resume container: `border-radius: 0`, `border: 1px solid #D0CCC6`
- Download button: same hard-rectangle style as hero CTA
- Social links: `#2B4C7E` default, `#4B0082` on hover, `transform: none` (remove lift)

---

## Footer

- **Background:** `#0D0D0D` (mirrors hero — dark bookend)
- **Top border:** `1px solid #4B0082`
- Text: `Designed & Built by Jack Grace` — all-caps, `letter-spacing: 0.1em`, `#A09C96`, `font-size: 0.8rem`

---

## Files Changed

| File | Change type |
|------|-------------|
| `styles.css` | Full overhaul of CSS variables, typography, all component styles |
| `index.html` | Additive: section titles updated to `§ XX — LABEL` format; `<div class="hero-barcode">` with inline SVG added to hero |
| `script.js` | No changes |

---

## Out of Scope

- No changes to section structure or order
- No new sections
- No changes to JS behavior
- No changes to resume PDF or project images
