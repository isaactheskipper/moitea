# Moi Tea Girls Senior School — Design System

**Source of truth for the 2026 editorial refinement.**
Generated from the UI-UX Pro Max workflow (verified domain matches) and the fixed brand palette supplied by the school brief.

## 1. Design direction

**Name:** Tea Country Editorial
**Reference style:** Editorial Grid / Magazine (`editorial-grid-magazine`) with a premium serif/sans pairing.
**Mood:** heritage, academic confidence, quiet ambition, young-women leadership.
**Mechanics:** asymmetric grids, oversized type, generous ivory whitespace, full-bleed photography, thin rules, one strong organic shape per viewport.

The skill's automated `--design-system` matcher returned app-oriented styles (Claymorphism / Liquid Glass) that do not fit a senior school; per the skill's retry rule those outputs were rejected. The direction here is built from the verified style and typography domain results: *Editorial Grid / Magazine* and *Luxury Minimalist / Classic Elegant*.

## 2. Colour

Fixed, supplied by the school. Never substitute.

| Token | Value | Role |
| --- | --- | --- |
| `--tea` | `#1B5E20` | Authority: headlines, primary buttons, dark sections |
| `--lime` | `#7CB342` | Accent: rules, numerals, highlights, focus support |
| `--ivory` | `#FDFBF7` | Breathing space and page ground |
| `--charcoal` | `#1A1A1A` | Body text and editorial dark grounds |
| `--orange` | `#FF8A00` | Bold moments: hero field, admission moments, accents |

Derived only for depth and contrast: `--tea-deep #123F16`, `--ivory-deep #F6F1E7`, `--orange-deep #E67700`, and translucent ink rules.

Contrast rules: body copy on ivory is charcoal (≈16:1). Ivory on tea ≈ 8:1. Charcoal on orange ≈ 8:1. Lime is never used for body copy on ivory; it is a decorative accent, a large display fill, or a text accent on deep green (≈4.3:1 at large sizes).

## 3. Typography

Two families. No third family. Oswald removed.

| Role | Family | Weights | Notes |
| --- | --- | --- | --- |
| Display & headings | **Playfair Display** | 400 / 500 / 600 / 700, italic 400–600 | Editorial high-contrast serif. Oversized hero, page titles, section headlines, pull quotes. |
| Body, UI, navigation, labels, buttons | **Manrope** | 400 / 500 / 600 / 700 / 800 | Humanist-geometric sans. 17px body, 1.7 line-height. |

Scale:

| Token | Size |
| --- | --- |
| `--text-xs` | 0.78rem — labels only, uppercase, 0.14em tracking |
| `--text-sm` | 0.9rem — captions and meta |
| `--text-base` | 1.0625rem — body |
| `--text-lg` | clamp(1.15rem, 1.15vw, 1.35rem) — lead paragraphs |
| `--text-xl` | clamp(1.4rem, 1.8vw, 1.75rem) |
| `--text-h3` | clamp(1.65rem, 2.3vw, 2.5rem) |
| `--text-h2` | clamp(2.75rem, 5vw, 5.5rem) |
| `--text-h1` | clamp(3.25rem, 6.4vw, 7.25rem) |
| Hero display | clamp(5.5rem, 13.5vw, 13rem) |

Rules: body never below 16px on mobile; max measure 65–70ch; no uppercase for paragraphs; labels only uppercase; optical negatives tracking on serif display (`-0.04em` to `-0.06em`) and neutral tracking on sans.

## 4. Space & layout

- 4pt base, 8pt rhythm. Section spacing `clamp(6rem, 9vw, 10rem)`.
- Page gutter `clamp(1.25rem, 4.2vw, 5rem)`. Content max `96rem`.
- Breakpoints: 1440 / 1180 / 1024 / 900 / 780 / 640 / 440 / 360.
- Grids are asymmetric: 0.8/1.2, 1.15/0.85, 1.4/0.6. Avoid identical card grids.
- Section grounds alternate: ivory → charcoal → green → orange → ivory. Never two orange sections adjacent.
- One primary organic shape per viewport. No repeated blobs.

## 5. Components

### Buttons
Sharp, editorial rectangles (`2px` radius), 56px min-height, uppercase Manrope 700 at 0.78rem with `0.08em` tracking. Split trailing icon cell separated by a 1px hairline.
- Primary: tea ground, ivory text, lime arrow.
- Secondary: 1px outline, transparent, current-colour text.
- Bold moment: orange ground, charcoal text.
- On-dark: ivory ground, tea text.
- Hover: ground shifts one step darker, arrow translates 3px, 220ms `--ease-editorial`. Focus: 3px orange ring, 3px offset. Active: 1px press. Disabled: 0.45 opacity.

### Links
Text actions use a 1px current-colour underline and an arrow that moves on hover. No colour-only affordance.

### Navigation
Fixed 5.5rem header. Transparent over the hero, ivory with hairline on scroll. Serif monogram plus Manrope wordmark. Active page: tea colour + 6px orange dot. Admissions always a primary button. Mobile: full-height ivory editorial menu, serif 2.2rem links, orange numerals, contact details at the base.

### Page heroes
Shared masthead structure with four variants (split, poster, image, compact), individual ground colours and page folio numerals. No page repeats another page's hero.

## 6. Motion

- Entrance: 24px rise + fade, 700ms, `cubic-bezier(0.22, 1, 0.36, 1)`.
- Reveal on scroll once, 18% threshold.
- Hover: 180–280ms; arrow 3px; image scale ≤1.03.
- Page transition: 320ms fade/6px shift; exit faster than enter.
- No scroll hijacking, no heavy parallax (max 24px image drift), no looping decoration.
- Full `prefers-reduced-motion` fallback.

## 7. Accessibility

- Visible `:focus-visible` ring on every interactive element.
- 44px minimum targets; 8px minimum separation.
- Semantic landmarks, one `h1` per page, sequential headings.
- Alt text names the subject and states that representative photography is not Moi Tea.
- Form labels are persistent; errors/status are live regions.
- Colour is never the only carrier of meaning.

## 8. Anti-patterns

No emoji icons, no generic pill buttons, no glassmorphism cards, no random border radii, no gradient buttons, no Tailwind/Redux, no invented school facts, no claims that representative photography is authentic Moi Tea imagery.
