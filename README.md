# kenichisutan.github.io

Personal site for music, photos and writing. Built with Nuxt 4, Vue 3 and Nuxt Content, generated as static files and deployed to GitHub Pages by GitHub Actions on every push to `main`.

## Setup

Requires Node 26 (see `.nvmrc`).

```sh
nvm use
npm install
npm run dev
```

## Scripts

| Command               | What it does                                                            |
| --------------------- | ----------------------------------------------------------------------- |
| `npm run dev`         | Local dev server                                                        |
| `npm run build`       | Generate the static site into `.output/public` and add the CSP          |
| `npm run preview`     | Serve the built site locally                                            |
| `npm run check`       | Lint, format check, typecheck, tests and media metadata check           |
| `npm run lint:fix`    | Fix lint issues                                                         |
| `npm run format`      | Format everything with Prettier                                         |
| `npm run check:media` | Fail if any image or audio file still has metadata                      |
| `npm run audit`       | Fail on high/critical advisories not reviewed in `audit-allowlist.json` |

A pre-commit hook runs lint, format check and the media check.

## Writing content

- **Site name:** `site.name` in `app/app.config.ts`.
- **Show or hide sections:** `SECTIONS` in `shared/sections.ts`. A section set to `false` disappears from the menu, is left out of the build, and its pages return 404.
- **Drafts:** copy `content/drafts/TEMPLATE.md` and write in `content/drafts/`. That folder is gitignored and never built, so drafts stay private.
- **Blog posts:** move a finished draft into `content/blog/` to publish it.
- **Music:** add a Markdown file to `content/music/` with `title`, `date` and `audio` (a path under `public/`).
- **Photos:** add a YAML album to `content/photos/` with `title`, `date` and a list of `images` (`src`, `alt`, optional `caption`).

## Privacy and security

- Strip metadata from media before adding it. The media check blocks commits and deploys that still have it.
  - Images: `exiftool -all= -overwrite_original <file>`
  - Audio: `ffmpeg -i in.mp3 -map_metadata -1 -c copy out.mp3`
- Check photos for anything identifying in the frame (street signs, house numbers, documents, screens).
- Everything in `content/blog`, `content/music` and `content/photos` is public, including front matter: Nuxt Content ships it to the browser.
- Never commit secrets. Anything in Nuxt's public runtime config is visible to every visitor.
- Keep large media libraries out of the repo (GitHub's per-file limit is 100 MB).

## Project layout

```
app/
  components/    Vue components
  composables/   use* composables (Vue wrappers)
  lib/           Framework-free TypeScript (e.g. the audio engine)
  pages/         Routes
content/         Markdown and YAML content
public/          Static files served as-is
scripts/         Build and check scripts
test/            Vitest tests
```
