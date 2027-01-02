# Mahin Muntasim — Academic & Engineering Portfolio

Live site: **https://mahinmun2002.github.io/portfolio/**

Academic portfolio for **Mahin Muntasim**, Mechanical Engineering undergraduate at the **Military Institute of Science and Technology (MIST)** (expected 2027), focused on Computational Fluid Dynamics (CFD), heat transfer, thermal energy storage, coronary hemodynamics, and data-driven fluid mechanics.

## Structure

- `index.html` — Semantic single-page portfolio covering Research (3 Q1 papers, 2 manuscripts under peer review, undergraduate thesis), Projects, Industrial Experience (BITAC & Energypac), Skills, Background, and Contact.
- `styles.css` — Engineering Blueprint × CFD theme with dark/light mode support and responsive layouts.
- `assets/main.js` — Potential-flow cylinder canvas animation, scroll-spy navigation, theme switcher, and clipboard citation/BibTeX copy.
- `assets/industrial-experience/gallery.js` — Accessible `<dialog>` image lightbox with preloading and thumbnail navigation.
- `assets/` — Optimized WebP figures, CAD renders, hardware schematics, CV, and certificates.
- `.nojekyll` — Ensures GitHub Pages serves static assets directly.

## Local Preview

Open `index.html` directly in a browser, or serve locally with Node/Python:

```bash
npx serve .
```

## Research Explorer update

- Integrated three switchable Q1 publications within the main Research section; the original static paper list remains a no-JavaScript fallback.
- Added 22 original supplied research figures (plus two existing graphical abstracts), with thumbnail navigation and a keyboard-accessible full-figure dialog.
- Added viewport-triggered animated research metrics, a replay control, Methods/Findings with source references, and Citation/BibTeX actions. The site-wide theme controls both the existing portfolio and Research Explorer.
- Note: Paper 2 Figure 7 displays a 70:30 ML split; the manuscript text reports 80:20. The figure caption flags the discrepancy without altering the source image.

To publish on GitHub Pages, extract this archive and commit all contents (including `assets/research-figures/`) to the existing site root. Keep the full folder structure.
