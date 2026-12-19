# opendeaf.ai — OpenDeaf1 Web Platform, Deaf Blind Evaluation Portal & Hugging Face Release Pack

Standalone Astro 5 static platform for **OpenDeaf1**, an open-weights 3D sign language foundation model family starting with Hong Kong Sign Language (HKSL) and Cantonese.

> **Honest Validation Status:** `"human_or_deaf_validation": false` across all pages and model cards until native Hong Kong Deaf signers and certified HKSL interpreters complete blind evaluation via `/eval/`.

## Routes

- `/` — English landing page (3-layer Open-Core model, real DGX Spark 3D HKSL videos, architecture SVG, sealed model matrix & benchmark chart)
- `/zh-tw/` — Standard written Taiwan Traditional Chinese landing page (zero Cantonese colloquialisms in prose)
- `/zh-cn/` — Mainland Simplified Chinese landing page
- `/api/` — Transparent self-serve prepaid credit pricing + interactive Spark Bridge playground (`http://localhost:8731` configurable) + dynamic Python SDK (`from opendeaf import OpenDeafModel`), cURL, and WebSocket `.od3m` snippets
- `/enterprise/` — Air-gapped institutional deployment (HK PCPD zero-cloud topology, `V1–V6` fail-closed guardrails, 20.6 ms official PDF proof, Deaf co-design pilot brief builder)
- `/eval/` — Bilingual (`繁體中文 + English`) caption-hidden blind evaluation studio for Hong Kong Deaf native signers & certified HKSL interpreters with `0.5× / 0.75× / 1.0×` playback speed, replay loop, structured 5-part rubric, post-submission ground-truth reveal, and SHA-256 hashed JSON receipt export (`opendeaf.deaf_blind_eval.v1`)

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
