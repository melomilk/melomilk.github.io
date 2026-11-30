# Research notebook

My research notes site. Built with Astro, hosted free on GitHub Pages.

## Adding a note (on github.com, no installs)

1. Open the folder: `src/content/papers`, `src/content/ideas`, or `src/content/projects`.
2. Click **Add file → Create new file**.
3. Name it with lowercase words and hyphens, ending in `.md`, e.g. `latent-english-llama.md`. This becomes the page URL.
4. Copy the matching template from `templates/`, paste, and fill it in.
5. Click **Commit changes**. The site updates in about 1-2 minutes (watch the **Actions** tab).

To add to the reading list, edit `src/content/reading-list.yaml` and copy one block. Each `id` must be unique.

To change the site title or tagline, edit `src/site.config.ts`. To change colours, edit the top of `src/styles/global.css`.

## Rules that break the build if you forget them

- Dates are `YYYY-MM-DD`.
- `status` for ideas must be one of: `raw`, `exploring`, `project`, `dropped`. For projects: `active`, `paused`, `done`.
- `project:` must match a file name in `src/content/projects` (without `.md`).
- A title containing a colon must be in quotes: `title: "Do Llamas Work in English? On the..."`.
- If the build fails, the Actions tab shows a red X and the error message. The old version stays online until it's fixed.

## Running it locally (optional)

```
npm install
npm run dev
```
