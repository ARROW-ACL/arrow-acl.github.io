# ARROW website

Static website for ARROW, the ACL Reconstruction Rehabilitation Outcomes Workgroup, hosted on GitHub Pages. Plain HTML, CSS and JavaScript. Editors never need to run anything: a GitHub Action rebuilds the pages after each change (see [Search engines and AI tools](#search-engines-and-ai-tools)).

## Put it online

1. Create a GitHub repository (for example `arrow-acl/arrow-acl.github.io` for a site at the root of the account, or any repo name for a site at `username.github.io/repo-name`).
2. Upload everything in this folder, including the hidden `.nojekyll` file.
3. In the repo, go to **Settings → Pages**, set **Source** to "Deploy from a branch", choose `main` and `/ (root)`, and save.
4. The site goes live at the URL shown on that page within a minute or two.

To use a custom domain (for example `arrowacl.org`), enter it under **Settings → Pages → Custom domain** and add the DNS records GitHub lists there.

## Add headshots

From the repo root, run once:

```
bash scripts/fetch-photos.sh
```

This copies the headshots from the Wix mockup into `assets/people/`. Commit those files. Anyone without a photo shows their initials.

For new people, add a square image (at least 400×400) to `assets/people/` and set `photo` in their entry to the file name.

## Update content

Everything editable lives in **`assets/js/data.js`**:

| To change | Edit |
|---|---|
| Contact email, DART link, participant count | `site` |
| Member sites (list and map on the home page) | `sites` — each needs a name, city, and lat/lon for its map marker |
| Director and steering committee | `leadership` |
| Workgroup members (grouped by institution automatically) | `workgroup` |
| Papers | `publications` |
| Conference abstracts and posters | `abstracts` |

Copy an existing entry, change the values, and keep the commas between entries. You can edit the file directly on github.com with the pencil icon; the site updates after you commit. A minute or so later the GitHub Action adds a second commit, "Rebuild pages from data.js". That's expected.

If you edit on your own computer instead, run `node scripts/build.mjs` before committing (or let the Action do it after you push).

Page text (the About, goals, and DART descriptions) is in `index.html`.

## Preview locally

Open `index.html` in a browser. No server needed.

## Search engines and AI tools

Search engines and AI assistants (ChatGPT, Claude, Perplexity and others) mostly read a page's HTML without running its JavaScript. So the content from `data.js` is also written into the HTML pages themselves by `scripts/build.mjs`, which the **Build pages from data.js** Action runs after every push to `main`. The build also:

- adds structured data (schema.org JSON-LD) describing ARROW, DART, each publication (with DOI and PubMed links) and the people
- adds canonical and link-preview (Open Graph) tags to each page
- writes `sitemap.xml`, `robots.txt` and `llms.txt` (a plain-text summary of the site for AI tools)

Don't edit the generated parts of the HTML by hand. They sit between `<!--build:...-->` markers and are overwritten on the next build. Page text outside the markers is yours to edit as usual.

`robots.txt` takes effect because the site is at the root of its domain, `arrow-acl.github.io` (the repository is named `arrow-acl.github.io` for that reason). The old address, `arrow-acl.github.io/arrow/`, is served by a separate small repository, `ARROW-ACL/arrow`, that forwards visitors here. If you move the site again, also update `site.url` in `data.js`.

## Files

```
index.html          Home: about, goals, DART, member sites, recent papers, contact
people.html         Leadership and workgroup
publications.html   Papers and abstracts
404.html            Not-found page
assets/js/data.js   All editable content
assets/js/render.js Turns data.js into HTML (used by the browser and the build)
assets/js/site.js   Fills the page in the browser, draws the map
assets/css/style.css
assets/img/         Logo (light and dark versions), header mark, favicon
assets/js/us-map.js US state outlines for the sites map (generated; don't edit)
assets/people/      Headshots
scripts/build.mjs   Writes data.js content into the pages; makes sitemap, robots, llms.txt
scripts/fetch-photos.sh
.github/workflows/build.yml   Runs the build after each push to main
sitemap.xml, robots.txt, llms.txt   Generated; don't edit
```
