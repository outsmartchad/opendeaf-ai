# opendeaf.ai — OpenDeaf Web Platform, Deaf Blind Evaluation Portal & Hugging Face Release Pack

Standalone Astro 5 static platform for **OpenDeaf**, an open-weights real-time 3D sign language generation platform starting with Hong Kong Sign Language (HKSL) and Cantonese.

> **Honest Validation Status:** `"human_or_deaf_validation": false` across all pages and model cards until native Hong Kong Deaf signers and certified HKSL interpreters complete blind evaluation via `/eval/`.

## Routes

- `/` — English landing page (3-layer Open-Core model, real DGX Spark 3D HKSL videos, architecture SVG, sealed model matrix & benchmark chart)
- `/zh-tw/` — Standard written Taiwan Traditional Chinese landing page (zero Cantonese colloquialisms in prose)
- `/zh-cn/` — Mainland Simplified Chinese landing page
- `/docs/`, `/zh-tw/docs/` and `/zh-cn/docs/` — developer guides, Bridge reference and browser tools
- `/docs/openapi.json`, `/llms.txt` and `/llms-full.txt` — public schemas and assistant-readable guides
- `/api/` — model overview and developer documentation entry point
- `/enterprise/` — Private on-premise deployment, V1–V6 checks and a local pilot brief builder
- `/charter/` — Data rights, licensing and community review in English and Traditional Chinese
- `/eval/` — Bilingual (`繁體中文 + English`) caption-hidden blind evaluation studio for Hong Kong Deaf native signers & certified HKSL interpreters with `0.5× / 0.75× / 1.0×` playback speed, replay loop, structured 5-part rubric, post-submission ground-truth reveal, and SHA-256 hashed JSON receipt export (`opendeaf.deaf_blind_eval.v1`)

## Developer documentation

The opening sequence introduces OpenDeaf, describes its mission and follows a Cantonese message through the components. The full [table of contents](https://docs.opendeaf.ai/contents/) is generated from the same group definitions as the sidebar. Keep equivalent H2 and H3 sections in the same order across translations so changing language preserves the current section. The responsive illustrations under `public/docs/art/` are fictional scenes. They do not demonstrate specific signs. New filenames need a corresponding entry in the Worker allowlist and its tests.

Keep a page in each language under `src/devdocs/` with matching slugs. Navigation, page titles and descriptions live in `src/data/docs.ts`. The renderer generates local section search, Markdown, alternate language links and a sitemap from that same source. Search runs locally. A browser with an available built-in language model can optionally choose from numbered section headings. The search interface accepts only an index into the existing list and falls back to keywords. Copying a question and its source to the clipboard is a separate user action. The API playground builds commands for a local bridge. The browser does not upload text or OD3M bytes.

Use Node 22.18+ and run `npm ci`, `npm run check`, `npm run build`, then `npm run verify`. Check the examples against the revision in `src/data/docs.ts` when changing the public source snapshot. Capture `/openapi.json` from a clean local bridge without configured backends. Keep only the selected fields of the four synthetic request fixtures in `src/data/bridge-examples.json`.

[docs.opendeaf.ai](https://docs.opendeaf.ai/) is the primary entry point. The Pages deployment carries the full documentation. The read-only Worker in `deploy/` maps a dedicated documentation hostname to those same built files. It forwards no client credentials, request bodies or query strings. Redeploy the Worker only when changing the routing code, using an authenticated Cloudflare session and `wrangler deploy --config deploy/wrangler.jsonc`. Keep tokens outside the repository.

## Hugging Face Release Pack

Located under `hf-release-cards/`:
- `hf-release-cards/OpenDeaf1-0.8B/README.md`
- `hf-release-cards/OpenDeaf1-4B/README.md`
- `hf-release-cards/OpenDeaf1-35B-A3B-Pro/README.md`
- `hf-release-cards/OpenDeaf1-Motion-32M-Fast/README.md`
- `hf-release-cards/OpenDeaf1-VAE-10M/README.md`

## Build & Verification

```bash
npm run check   # astro check + tsc --noEmit
npm run build   # static Astro production build into dist/
npm run verify  # link/anchor/media integrity, SVG balance, zh-TW/zh-CN prose audit, HF YAML validation
```
