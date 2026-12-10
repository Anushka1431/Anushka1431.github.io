# Anushka Pawar: portfolio

One-page static site (HTML, CSS, a little JavaScript). No build step.

## Files

- `index.html`: the whole site. Sections: About, Experience, Research papers, Selected projects, Writing, Extracurriculars, Contact.
- `style.css`, `script.js`: styling and the small bits of interaction (hero scene graph, experience filter, section links).
- `about.html`, `experience.html`, `research.html`, `writing.html`, `beyond.html`, `contact.html`: old page addresses. Each one redirects to its section on `index.html`, so links you already sent still work.
- `assets/figures/*.svg`: one diagram per published paper, plus Locus.

## Section links

Every section has its own link: `/#about`, `/#experience`, `/#research`, `/#projects`, `/#writing`, `/#extracurriculars`, `/#contact`. Hover a section title and click `#` to copy its link.

## Photos (drop these in `assets/`)

- `anushka.jpg`: portrait, about 4:5 (for example 800 x 1000). Shown in the hero. Until it exists, the page shows your initials.
- `volleyball.jpg`: you playing volleyball. Portrait works best (4:5, for example 800 x 1000). Shown as a tilted print in Extracurriculars.
- `artwork.jpg`: a photo of your artwork, same 4:5 shape.

If either photo is missing, its print is hidden and the text stays.

Unpublished work (for example the long-video paper) stays off the site until it's public.

## Swapping in a paper's real figure

Each paper row in `index.html` shows `assets/figures/<name>.svg`. Replace the file, or change the `src` to your own PNG or SVG, for example `assets/figures/tidier.png`. The current SVGs are simple redraws of each idea.

## Deploy

Push to the `main` branch of `Anushka1431.github.io`. GitHub Pages serves it at https://anushka1431.github.io.
