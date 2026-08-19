# Personal Website — Wenhua Tang

Neo-brutalist single-page portfolio. Zero dependencies, no build step — plain HTML, CSS, and vanilla JavaScript.

Implemented from the Claude Design project "个人网站UI改版方案" (`Personal_Web.dc.html`).

## Features

- Bilingual (EN / 中文) with one-click toggle; language preference persisted in `localStorage`
- Light / dark theme toggle; defaults to the system color scheme, persisted in `localStorage`
- Sticky navbar with scroll-spy section highlighting and a mobile burger menu
- Hash-routed detail views for projects (`#/project/<slug>`) and experience (`#/experience/<slug>`) — browser back button and deep links work
- Hero contact board that auto-hides when it would overlap the spec chips
- Copy-to-clipboard for email and WeChat with inline "copied" feedback
- Résumé downloads per language (`assets/resume-en.pdf`, `assets/resume-zh.pdf`)

## Structure

```
index.html          Entry point (fonts, meta, favicon)
styles/main.css     All styling; theme via CSS custom properties on [data-theme]
scripts/main.js     Content data (EN/ZH), templates, rendering, interactions
assets/             Résumé PDFs
```

## Local development

Any static file server works:

```bash
python3 -m http.server 4173
```

Then open http://localhost:4173.

## Deployment

The site is fully static — deploy the repository root to GitHub Pages, Cloudflare Pages, Netlify, or any static host.
