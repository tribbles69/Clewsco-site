# clewsco-site

The public Clewsco hub page. Static, no build step, no framework, served by GitHub Pages.

**Public repo: nothing private goes here.** Plans, ideas and the dashboard live in the private `tribbles69/clewsco` repo.

## Turn on GitHub Pages
Settings → Pages → Deploy from a branch → `main`, folder `/ (root)`. It appears at `https://tribbles69.github.io/clewsco-site/`.

## Files
- `index.html`: the hub (lines, the not-for-profits, contact)
- `privacy.html`: privacy notice
- `site.css`: styles (system fonts only, light and dark)
- `config.js`: **the one place to change site-wide details**
  - `CONTACT_EMAIL`: leave empty until the address exists; the contact line stays hidden until then
  - `ARCHIVE_URL`: switch to the Archive's own site once it's split from the church site

## When the domain is bought
Add a file called `CNAME` containing just the domain, point its DNS at GitHub Pages, and tick Enforce HTTPS.

## When a line goes live
Change its card in `index.html` from a `<div class="card">` with `tag soon` to an `<a class="card" href="…">` with `tag live`, like the Ironlog card.
