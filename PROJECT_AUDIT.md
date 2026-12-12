# Project Audit — Moi Tea Girls

**Audit date:** 10 December 2026  
**Scope:** Complete recursive review of `/home/isaac/moiteagirls/` before the rebuild.

## 1. Backup and preservation

The complete legacy application, its existing production bundle and the original research document were moved to:

- `_archive/pre-rebuild-2026-12-10/moi-tea-girls/`
- `_archive/pre-rebuild-2026-12-10/RESEARCH.original.md`

The original and archived research files had matching SHA-256 checksums at backup time. Reusable installed dependencies were retained in the root `node_modules`; the archive intentionally excludes generated dependencies. The new application lives at the project root, so the backup cannot participate in Vite resolution or production builds.

## 2. Inventory reviewed

The original tree contained one nested React application, one root research document and 44 legacy application/build files outside `node_modules`. Every first-party TypeScript/TSX file, stylesheet, configuration file, manifest, document, SVG and raster image was opened and reviewed. The existing `dist` HTML was checked against source. Third-party package contents were inventoried but not treated as school-authored material.

### Application and configuration

- React 19 + React DOM, TypeScript, Vite and `@vitejs/plugin-react`.
- `framer-motion`, `lucide-react` and `oxlint` already installed.
- Single-page anchor navigation; no router, backend, CMS, API, test suite or real form endpoint.
- Ten section components plus navigation, footer and an unused `ScrollReveal` utility.
- One global stylesheet and component-scoped CSS files; no Tailwind package despite many Tailwind-like class names.

### Documents and references

- `RESEARCH.md`: useful school facts, source URLs, licensing cautions and explicit lists of unknown facts.
- Template `README.md`: generic Vite information only; no school-specific operational guidance.
- **No original creative-reference screenshot was present anywhere in the directory.**
- **No existing browser screenshots or visual-QA reports were present.**
- **No authentic school photographs had been downloaded into the project.**
- No image licence grants, releases, attribution files or permission correspondence were present.

### Images, logos and icons

| Asset | Finding | Decision |
| --- | --- | --- |
| `src/assets/hero.png` | 343×361 transparent purple/black 3D layered-platform artwork; unrelated to a school or the supplied editorial hero direction. | Preserve only in archive; do not use. |
| `src/assets/react.svg` | Stock React logo. | Irrelevant; archive only. |
| `src/assets/vite.svg` | Stock Vite logo. | Irrelevant; archive only. |
| `public/favicon.svg` | Purple Vite-derived lightning artwork, not a school identity. | Replace with an original editorial monogram; do not present it as an official school badge. |
| `public/icons.svg` | Generic Bluesky, Discord, documentation, GitHub, social and X symbols, mostly unused. | Irrelevant; archive only. |
| Remote Unsplash photographs | Generic stock imagery, several described in alt text as Moi Tea students/campus without evidence. | Do not reuse those URLs or claims. |
| Remote Education News Hub photographs | Public reporting identifies them as Moi Tea students, but reuse permission is unconfirmed. | Reference-only; exclude from production until written permission is supplied. |
| KTGA “Moi Tea Girls” gallery | Authentic school-related source led by the school’s founder/sponsor, but no reuse licence was found. | Reference-only; retain source URL and request permission before use. |

## 3. Verified information worth preserving

Public sources reviewed on 10 December 2026 support the following, with source-quality caveats recorded in `RESEARCH.md`:

- Current directory name: **Moi Tea Girls Senior School**, formerly Moi Tea Girls Secondary School.
- Public, girls-only, boarding C1 senior school in Kericho Sub-County/County, Rift Valley, Kenya.
- Grades 10–12 under CBE; STEM, Social Sciences, and Arts & Sports pathways are associated with its C1 directory entry.
- Founded in 1996 by the Kenya Tea Growers Association (KTGA); KTGA independently confirms ongoing support for the school.
- Belgut Constituency, near the James Finlay tea estate; published location guidance says approximately 13 km from Kericho town.
- KNEC code `28512112`; UIC `FLFQ`.
- Reported 2025 KCSE cohort: 136 candidates, 127 with C+ or above, reported mean 8.66. These are third-party reported outcomes, not independently downloaded KNEC records.
- Kenya News Agency confirms that the school hosted a three-day CEMASTEA AI-in-education training for 120 senior-school teachers in April 2026.
- KTGA reports a 192-capacity dormitory commissioned in July 2026.
- Published contacts include `moiteag@gmail.com`, `0722384772`, and P.O. Box 1222, Kericho 20200. An alternate phone appears in another directory; conflicting numbers remain documented rather than silently merged.

The rebuild will not publish unverified leadership, motto, mission, enrolment, clubs, teams, complete facility inventories, fees or claims of currently open admissions.

## 4. Functionality worth preserving

- Clear anchor-based access to About, Academics, Student Life, Admissions, News and Contact.
- Direct email, telephone and map/area actions using published contact information.
- Ministry of Education placement link rather than a fabricated direct-application workflow.
- Documented academic outcomes and news with outbound source links.
- Reduced-motion support, responsive navigation and semantic section structure, all to be reimplemented correctly.

## 5. Legacy design and engineering problems

### Visual/design

- The requested intense-orange editorial hero was replaced with an ivory three-column layout, blurred coloured circles and a conventional framed stock photograph.
- “MOI / TEA / GIRLS” was split across multiple headings in a narrow centre column rather than composed as a width-spanning typographic surface.
- Stock photographs were labelled as actual Moi Tea students and campus, creating a material misrepresentation risk.
- Repeated card grids, repeated blurred circles and repeated section headers made the page templated.
- Class-name collisions (for example reused `__title` selectors within the same component) overrode intended hierarchy.
- Footer CSS was authored but never imported, leaving the footer effectively unstyled.
- A fake utility-class system was incomplete: many classes used in markup had no corresponding CSS.
- The logo, favicon and social assets were generic template residue, not a coherent identity.

### Motion and interaction

- Most section animations used `animate` rather than `whileInView`, so they fired on page load instead of when scrolled into view.
- `ScrollReveal` was unused and itself used `animate` with `viewport`, which does not provide the intended reveal behaviour.
- Global `useScroll()` values drove unrelated elements across the entire page rather than scoped section progress.
- The navigation’s `scrolled` class was styled but never set.
- The brand was a `div role="button"` with no keyboard activation handler.
- The admissions form displayed a success `alert` without sending data anywhere.
- “Admissions Open” and several activity/facility claims exceeded available evidence.
- An unverified `https://moiteagirls.ac.ke` canonical-style Open Graph URL was hard-coded.

### Architecture/performance

- All photography was remote and unoptimised, with no local responsive variants or reliable loading fallback.
- Four font families were loaded although Inter was unnecessary.
- Desktop and mobile compositions were mostly scaled versions of the same layout, with fragile fixed heights and large gallery rows.
- There were no automated browser checks, viewport screenshots, accessibility checks or build-time QA beyond TypeScript.

## 6. Dependencies retained

- React / React DOM
- Vite / TypeScript / `@vitejs/plugin-react`
- Framer Motion (Motion API)
- Lucide React
- Oxlint

No Tailwind, Astro, Redux or general-purpose UI framework will be added. Playwright will be used only as a development-time browser-QA tool.

## 7. Rebuild direction

The new site will use an original editorial system rather than legacy components or CSS:

1. Orange 85–100vh hero, near-width lime Oswald lettering, an organic ivory field, deep-green geometry and a central licensed representative student photograph with explicit disclosure.
2. Asymmetric About composition led by the verified 1996 founding story and Kericho setting.
3. Academic results presented as a reported editorial record with sources, followed by a distinct three-pathway CBE composition.
4. Photography-led Student Life and Arts & Sports sections without invented club or team claims.
5. Boarding/facilities narrative limited to verified boarding status and the documented 192-place dormitory.
6. Ministry-led admissions guidance, a real `mailto:` enquiry action and no false submission success.
7. Verified news only, with dates and external reporting links.
8. Separate responsive compositions for desktop, tablet and mobile; scoped transform-based motion and full reduced-motion fallbacks.
9. Local optimised WebP imagery, a documented source/licence inventory, SEO/social metadata and a fresh favicon explicitly treated as a design monogram rather than an official crest.

## 8. Production asset rule

No identifiable person, building or campus in representative photography will be called a Moi Tea student, teacher or facility. Representative imagery will be disclosed in the site footer and described accurately in alternative text. Authentic school images remain excluded until the school or rights holder supplies written reuse permission.
