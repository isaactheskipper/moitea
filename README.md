# Moi Tea Girls — Editorial Website

A fresh React + TypeScript + Vite implementation for Moi Tea Girls Senior School (formerly Moi Tea Girls Secondary School), Kericho, Kenya.

## Commands

```bash
npm install
npm run dev       # http://127.0.0.1:5175
npm run build     # TypeScript + production Vite build
npm run lint      # Oxlint
npm run preview   # production preview on port 4173
npm run qa        # Playwright browser and responsive checks
```

Playwright uses the installed Google Chrome at `/usr/bin/google-chrome`. Set `PLAYWRIGHT_CHROMIUM_EXECUTABLE` to use another Chromium executable.

## Structure

- `src/components/` — navigation, footer, brand, links and reusable media/motion primitives.
- `src/sections/` — the eleven main homepage sections; the footer completes the required twelve-part page.
- `src/data/` — sourced school content, news, pathways and photography credits.
- `src/styles/` — tokens, global styles and separate component/section stylesheets.
- `public/images/` — locally optimised representative photography and responsive variants.
- `tests/` — Playwright visual, interaction, image, motion and overflow checks.
- `screenshots/` — generated QA screenshots at the five required viewport sizes.

## Documentation

- `PROJECT_AUDIT.md` — complete legacy inventory, backup location and rebuild rationale.
- `RESEARCH.md` — verified facts, source caveats and excluded claims.
- `ASSETS.md` — image sources, licences, transformations and representation disclosures.

The pre-rebuild implementation and original research are preserved under `_archive/pre-rebuild-2026-12-10/` and are excluded from the application.

## Content and imagery policy

Academic outcomes are labelled as third-party reported outcomes and linked to their sources. No unverified leadership, motto, clubs, facilities, admissions status or achievements are presented as fact.

All people and places in production photography are representative, not Moi Tea students or campus. Authentic school photographs are excluded until written reuse permission and original assets are supplied.

The admissions enquiry form only drafts an email in the visitor’s mail application. It does not submit an application, store personal data or display a false success message.
