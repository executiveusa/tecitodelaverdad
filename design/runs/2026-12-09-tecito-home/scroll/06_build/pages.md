# Pages built in this run

| Page | Path | Route | Commit |
| --- | --- | --- | --- |
| Home | `/` (`app/page.js` renders `components/experience.js`) | Layers (proposed) | branch `scroll-world/editorial-rebuild`, see the pull request |

**Builder:** Claude (claude-opus-5-5), Claude Duet thread `cmsg_013xhtpU4inDneZFuNUnX8WtKLQUVf5jnJtuNfaQSWNAL9`, 2026-12-09.

## Engine

Copied unchanged from `executiveusa/vibe-engineering` `skills/scroll-world/vendor/scroll-craft/engine/` (pull request 100, head 1c7fee0) into `public/scrollcraft/`. `tests/scroll-engine.test.js` fails if either file changes.

- `scrollcraft.js` sha256 `4a419b3ede51f64790af7b56c0195ea01c98a84df8e0e768ebf343956b922f39`
- `scrollcraft.css` sha256 `e19eb3aa73b0944626ca56e6e427c76f44753481e04d60f4bac20e8cf1d7758a`

Mounted after hydration by `components/scroll-runtime.js`; re-measured when the language changes. Bespoke behaviour (the tag tear, the folio, layer preloading) lives in the page's own components and CSS.

## Where the planned layers plug in

`lib/scenes.js` lists chapter I's three planes (`public/scenes/p1/`, rates -0.7, -0.35, 0) and the cleaned poster. `components/layered-scene.js` always mounts the poster underneath and the planes over it (planes fade in once all have loaded, so the engine measures them from the first layout). Planes are overscanned 7% top and bottom so their travel never shows an edge. `phoneLayers` is empty: the phone uses the same stack with `object-position: 12% 50%`.

## Content changes on 2026-12-09

- First edition date: 1 de enero de 2027 (Bambu). The edition card reads "1 de enero de 2027 · Temporada Posada".
- The four houses are the four CDMX seasons: Posada, Jacaranda, Aguacero, Ofrenda, each with months and one line.

## Preflight (builder's container, 2026-12-09)

- `doctor.mjs`: node and ffmpeg ok; playwright-core, Chrome and KIE_AI_API_KEY missing (optional).
- `nano-banana.mjs generate "test" --dry-run`: request formed for `gemini-nano-banana-3`; nothing sent.
- The builder's network cannot reach `v3b.fal.media` or `*.vercel.app`, so local screenshots used a stand-in copy of plate s3 (a browser capture of the same image) for every fal.media image, and an empty catalog for the house book (it then shows its built-in pages).
