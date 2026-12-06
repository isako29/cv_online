# Corneil Ekofo — Online CV

Bilingual (**EN / FR**) static CV website for **Corneil Ekofo — IT Support Analyst**.

## Structure

- `index.html` — Semantic HTML5 layout and toolbar controls.
- `styles/main.css` — Responsive design system with light/dark theme tokens and `@media print` PDF layout.
- `src/data/cvData.js` — Single source of truth for English and French CV content.
- `src/app.js` — DOM rendering, language switcher (`EN`/`FR`), theme switcher, skill category filters, copy-to-clipboard, and print/PDF export.

## Features

- **Bilingual EN / FR toggle** (saved in `localStorage`, also supports `?lang=fr` or `?lang=en`).
- **Light / Dark mode** (respects system preference and persists selection).
- **Interactive skill category filtering** (`All`, `Support & ITSM`, `Systems & Cloud`, `Networking`, `Hardware & Collab`).
- **Print / PDF export**: automatically displays all skills and formats cleanly for Letter/A4 printing.
- **Zero dependencies**: pure HTML, CSS, and ES6 modules.

## Run Locally

Because `src/app.js` uses native ES modules (`type="module"`), serve the directory over HTTP rather than `file://`:

```bash
python3 -m http.server 8080
```

Then open `http://localhost:8080`.

## Updating CV Content

Edit `src/data/cvData.js` to update contact details, skills, experience, projects, or education in English (`locales.en`) and French (`locales.fr`).
