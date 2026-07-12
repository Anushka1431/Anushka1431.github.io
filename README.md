# anushka-portfolio

Static portfolio site — no build step, no dependencies. Just HTML + CSS.

## Deploy on GitHub Pages (5 minutes)

1. Create a new repo named `<your-github-username>.github.io` (this makes the site live at that exact URL) — or any repo name if you prefer a `/repo-name` path.
2. Upload all files in this folder to the repo root (drag-and-drop on github.com works fine).
3. Repo → **Settings → Pages** → Source: `Deploy from a branch` → Branch: `main`, folder `/ (root)` → Save.
4. Wait ~1 minute. Site is live at `https://<username>.github.io`.

## Before going live — fill in the TODOs

Search the files for `TODO`:
- GitHub / LinkedIn / Google Scholar URLs (footer of every page + contact page)
- Links to your two published articles (`writing.html`)
- Your three recent favorite books (`beyond.html`)

## Structure

- `index.html` — home (hero + directory)
- `about.html` · `research.html` · `experience.html` · `writing.html` · `beyond.html` · `contact.html`
- `style.css` — all styling; palette + fonts defined in `:root` at the top
