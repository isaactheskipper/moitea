# Asset and Image Source Inventory

**Reviewed:** 10 December 2026

## Production representation notice

No production photograph is represented as an authentic image of Moi Tea Girls students, staff, buildings or campus. The student and activity photographs are licensed representative editorial imagery. The Kenya farmland photograph is a representative Kenyan landscape, not a verified view of the school or a confirmed Kericho location. The website repeats this distinction in its footer and uses accurate alternative text.

## Production raster assets

All files are stored locally in `public/images/`. Pexels images are used under the [Pexels licence](https://www.pexels.com/license/), which permits website use and modification. Attribution is not required by the licence but is retained here for provenance.

| Production file | Visual use | Creator / source | Licence and transformation | Representation |
| --- | --- | --- | --- | --- |
| `hero-student.webp` | Central transparent hero cutout | iLead Rwanda, [Pexels 30649799](https://www.pexels.com/photo/confident-student-outdoors-in-school-uniform-30649799/) | Pexels licence. Background removed locally with `rembg`/U2Net, alpha-cropped and exported as 1071×1794 WebP. | A student photographed in Rwanda; **not a Moi Tea student**. |
| `kenya-fields.webp` | About / regional landscape | Lil Kym Kenya, [Pexels 19510350](https://www.pexels.com/photo/aerial-view-of-green-croplands-in-the-countryside-19510350/) | Pexels licence. Resized and WebP-optimised; responsive derivative generated. | Representative Kenyan farmland; **not a verified Moi Tea campus or confirmed Kericho view**. |
| `academic-collaboration.webp` | Academic section | Tosin Olowoleni, [Pexels 34211750](https://www.pexels.com/photo/african-school-students-engaged-in-classroom-activity-34211750/) | Pexels licence. WebP-optimised; responsive derivative generated. | Nigerian classroom collaboration; **not Moi Tea students**. |
| `stem-student.webp` | STEM editorial image | R F / RF studio, [Pexels 3825461](https://www.pexels.com/photo/focused-african-american-teenage-chemist-working-on-formula-in-scientific-center-3825461/) | Pexels licence. WebP-optimised; responsive derivative generated. | Representative science student; **not a Moi Tea student or laboratory**. |
| `student-community.webp` | Student-life gallery | Tosin Olowoleni, [Pexels 34162710](https://www.pexels.com/photo/smiling-schoolchildren-in-uniform-share-a-moment-34162710/) | Pexels licence. WebP-optimised; responsive derivative generated. | Nigerian students; **not Moi Tea students**. |
| `student-corridor.webp` | Student-life gallery / transition | Tosin Olowoleni, [Pexels 34211744](https://www.pexels.com/photo/diverse-high-school-girls-in-classroom-setting-34211744/) | Pexels licence. WebP-optimised; responsive derivative generated. | Nigerian students; **not Moi Tea students**. |
| `student-friendship.webp` | Student-life gallery | Andy Coffie, [Pexels 36830932](https://www.pexels.com/photo/smiling-african-students-inside-classroom-36830932/) | Pexels licence. WebP-optimised; responsive derivative generated. | Ghanaian students; **not Moi Tea students**. |
| `sports-students.webp` | Arts & Sports / activity image | Mary Taylor, [Pexels 5896972](https://www.pexels.com/photo/smiling-diverse-schoolgirls-looking-at-camera-5896972/) | Pexels licence. WebP-optimised; responsive derivative generated. | Representative students on a sports court; **not Moi Tea students or facilities**. |

Each non-hero image also has a `-900.webp` responsive derivative. Original downloaded research copies remain outside the production bundle in `.research/originals/`; that research directory is excluded from deployment.

## Identity and icons

- `public/favicon.svg`: original MT editorial monogram drawn for this rebuild using the selected palette. It is not represented as an official school crest.
- `src/components/BrandMark.tsx`: matching original interface monogram.
- Interface icons: Lucide React, ISC licence, loaded from the installed package rather than copied SVG files.
- Fonts: Playfair Display and Manrope loaded from Google Fonts with `display=swap`; all are open-font-family choices specified in the creative brief.

## Excluded authentic-school references

The following sources appear to contain authentic school imagery but do not provide an explicit reusable licence in the reviewed material. They are intentionally absent from the production build:

- Education News Hub photographs listed in `RESEARCH.md`, also embedded in the Newsblaze school guide.
- [KTGA Moi Tea Girls gallery](https://ktga.or.ke/envira/moi-tea-girls/).

**Replacement path:** obtain original files and written web-publication permission from the school/rights holder, verify that depicted people may be shown, then update this inventory and the representative-photography disclosure.

## Legacy assets rejected

Preserved only under `_archive/pre-rebuild-2026-12-10/`:

- `hero.png`: unrelated purple 3D platform artwork.
- `favicon.svg`: purple Vite-derived artwork.
- `icons.svg`: unrelated template social icons.
- `react.svg` and `vite.svg`: framework logos.
- Remote Unsplash URLs previously labelled as Moi Tea students/campus without evidence.

## Build/performance policy

- Hero cutout is eagerly loaded; below-the-fold images use native lazy loading and asynchronous decoding.
- Images have explicit dimensions and CSS aspect ratios to avoid layout shift.
- Responsive `srcSet`/`sizes` reduces mobile transfer size.
- A styled loading background and accessible failure state are provided by the reusable image component.
- No remote stock image is required at runtime.
