# Allu Pragathi — Data Analyst Portfolio

A responsive GitHub Pages-ready portfolio built from the résumé and public GitHub projects. The visual direction is an original editorial dashboard style inspired by the Ruban Kumar reference: dark ink, warm accent, data-led project covers, site-wide 3D background layers, subtle 3D card tilt, and a light-theme option.

The hero showcase has three slides: profile and B.Tech education, three real GitHub project dashboards, and brief certificate highlights. Hovering over it advances one slide every 4.2 seconds and loops back to the start; moving the pointer away pauses it. Visitors can also use the arrow buttons, slide numbers, or left/right keyboard arrows. Autoplay is disabled for reduced-motion preferences.

## Files

- `index.html` — portfolio content and project links
- `styles.css` — layout, theme, visualizations, and responsive styling
- `project-media.css` — layout for actual dashboard PNGs from the linked GitHub repositories
- `script.js` — theme switch, project filters, menu, reveal motion, and scroll progress
- `assets/Data_Resume.pdf` — résumé download linked from the page

Featured project screenshots load from the PNGs committed in the public Olist, ride-hailing review, and IPL repositories, so the portfolio shows the real report work rather than mock dashboard artwork.

The Google Data Analytics Professional Certificate and upGrad Campus Data Science with ML program are shown from user-provided certificate scans and link to their verification pages. The Udemy SQL course card uses the certificate image on its public certificate page and links to verification.

## Preview locally

Open `index.html` in a browser. No build step is needed. Google Fonts are loaded online when available; local system fonts are used as fallbacks.

## Publish with GitHub Pages

1. Create a repository named `Allu-Pragathi.github.io` (or use a different repository and Pages URL).
2. Upload the contents of this folder to the repository root.
3. In **Settings → Pages**, publish from the `main` branch and `/ (root)`.
4. Wait for GitHub Pages to finish its first deployment, then open the URL shown in Pages settings.

Before publishing, review the résumé PDF included in `assets/` and decide whether you want its phone number and location public. The web page itself uses email, LinkedIn, and GitHub contact links.
