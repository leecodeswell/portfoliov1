# ares — ares-web.com

Lee Thompson's site, live at **https://ares-web.com/**:

- `/` is the home page: a particle portrait, then the portfolio, the live sites, services and contact.
- `/desk/` is the interactive portfolio, a book on a desk that you open and page through.
- `/services/` is the services site and its two apps.

## The desk

The desk, mug,
notepad and pencil are rendered in Blender (Cycles) and baked into textures; the book and the pile of
books beside it are live WebGL (React Three Fiber), and the pages show the projects exactly as their
sites render — unlit, ungraded.

## Run it

**Codespace:** open the repo in a Codespace. It installs and starts automatically and opens the
forwarded port (5173). To restart it yourself:

```bash
npm run serve
```

**Locally:** `npm install`, then `npm run dev` for development or `npm run serve` for the
production build.

> Quality: WebGL always renders on the GPU of the computer viewing the page, never in the cloud
> (a Codespace only serves files). If the page looks soft or stutters, the browser has hardware
> acceleration off; the site shows a warning when that happens (Chrome: Settings → System).

## Layout

| Path | What |
| --- | --- |
| `src/three/` | Scene: desk, book (page curl, covers, live page), book pile, camera, contact card |
| `src/content/` | Page list (`projects.ts`) and painted pages (contents, intro, contact) |
| `src/ShelfPanel.tsx` | The pile's books when opened: links, privacy policy |
| `public/pages/` | Captured page stills (3840×2270) and motion clips |
| `public/live/cologne/` | The live cologne hero, with its libraries vendored in `vendor/` (no CDN) |
| `capture/` | Playwright scripts that capture pages from the live sites (`node capture/capture.mjs`) and the desk still on the home page (`node capture/deskstill.mjs`) |
| `blender/scripts/` | Scene build, preview renders, light bake + glTF export, cover textures |
| `scripts/deploy.mjs` | `npm run deploy`: builds and publishes to the `gh-pages` branch |
| `hub/` | Everything served outside `/desk/`, plain HTML with no build step: the home page (`index.html`, `portrait.png`, `work/`), `services/`, `welcome/` |
| `onboarding/` | Client document templates (not deployed) |

The live cologne page is a trimmed copy of the cologne site's hero in `public/live/cologne`, so it is
same-origin everywhere and loads fast; its libraries are served from the site itself, pinned, rather
than from a CDN. Every other page is a capture (`capture/`). The AUREL pages are captured from a local
2× build of the LuxuryCar site (see `capture/shots.mjs`).

## Publish

`npm run deploy` builds the desk and force-pushes the whole site to the `gh-pages` branch, which
GitHub Pages serves at ares-web.com (`hub/CNAME`):

- `/` and everything else outside `/desk/` is `hub/`, copied as it is.
- `/desk/` is the desk portfolio (production builds use the `/desk/` base; the dev server stays at `/`).
