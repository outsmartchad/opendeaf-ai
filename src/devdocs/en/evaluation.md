## Practical Local Checks

Run automated repository tests and local integrity checks before evaluating model outputs. No paid API keys or GPU nodes are required for the document verifier and firewall suites.

```sh
python3 -m venv .venv && source .venv/bin/activate
pip install -e ".[dev]"
pytest packages/doc_translator/tests
PYTHONPATH=.:packages/pose/python:models/opendeaf-motion \
  pytest scripts/data_engine/test_data_engine.py
```

The [deterministic verifier](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/packages/doc_translator/opendeaf_doc_translator/verifier.py) checks six properties before emitting motion frames. They cover `Status6` conservation (V1), exact rational quantities and identifiers (V2), span bounds and chronology (V3), spatial locus separation (V4), HKSL non-manual safety with `use_headshake=False` (V5), and provenance plus truncation checks (V6). In `civic_gov`, `medical`, and `legal` modes, `HighStakesAbstentionGate` returns `abstain_to_human` with zero frames when any rule fails.

## Metrics and Receipt Permissions

Model cards report automated scores across frozen suites including `status-26` (Cantonese six-way status), `app-24` (60-language status probe), `held107`, and `extra833` (directed event extraction). Motion cards report MPJPE in millimeters, retrieval `R@1`, and self-collision depth.

Every published planner `eval_receipt.json` carries identical safety flags alongside those scores.

- `human_or_deaf_validation` is `false`. Automated metrics track engineering regressions and leave native Deaf comprehension unverified.
- `allow_motion`, `allow_release`, `allow_speech`, and `verified_sign_plan` are all `false`.
- `policy` is set to `"research_noncommercial"` inside [0.8B eval_receipt.json](https://huggingface.co/OpenDeaf/OpenDeaf1-0.8B/blob/main/eval_receipt.json), [4B eval_receipt.json](https://huggingface.co/OpenDeaf/OpenDeaf1-4B/blob/main/eval_receipt.json), and [35B eval_receipt.json](https://huggingface.co/OpenDeaf/OpenDeaf1-35B-A3B-Pro/blob/main/eval_receipt.json).

For human perception testing, use the caption-hidden [Blind Evaluation Studio](https://opendeaf.ai/eval/). Ratings remain in browser `localStorage` and export a local SHA-256 JSON receipt (`opendeaf.deaf_blind_eval.v1`).

## Attribution and Licensing by Artifact

Check each component separately before redistribution. This summary documents public metadata for engineering review and provides no legal advice or blanket clearance.

| Artifact | Public License Notice | Key Source Link |
| --- | --- | --- |
| GitHub source code | Apache-2.0 | [LICENSE](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/LICENSE) |
| Planner metadata (`0.8B`, `0.8B-ONNX`, `4B`, `35B-A3B-Pro`) | Card tag `apache-2.0`, receipt `policy` says `research_noncommercial` | [OpenDeaf1-0.8B](https://huggingface.co/OpenDeaf/OpenDeaf1-0.8B) |
| Motion weights (`Motion-32M-Fast`, `VAE-10M`) | Card metadata `other` citing SignVerse-2M (`CC BY-NC 4.0`), raw `LICENSE` file is Apache-2.0 | [Motion-32M-Fast](https://huggingface.co/OpenDeaf/OpenDeaf1-Motion-32M-Fast), [VAE-10M](https://huggingface.co/OpenDeaf/OpenDeaf1-VAE-10M) |
| Bundled Tesseract OCR data (`webgpu/tessdata/`) | Apache-2.0 per manifest | [webgpu_manifest.json](https://huggingface.co/OpenDeaf/OpenDeaf1-0.8B/blob/main/webgpu/webgpu_manifest.json) |
| Optional VRM signers (`OpenDeaf_Sam.vrm`, `OpenDeaf_Amy.vrm`) | Embedded author/NC/no-mod/no-redistribution flags conflict with TLTMedia CC BY 4.0 notice | [CREDITS.md](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/apps/ios/OpenDeaf/Resources/CREDITS.md) |
| Training data firewall (Tiers A–D) | Enforced in code across permissive, share-alike, research/NC, and blocked sources | [license_guard.py](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/scripts/data_engine/license_guard.py), [charter](https://opendeaf.ai/charter/) |

## Limitations

Generated signing remains an assistive research preview. Qualified human sign language interpreters remain essential for medical, legal, financial, and emergency communication. The [charter](https://opendeaf.ai/charter/) page also contains an internal policy mismatch. Its Mobile section sets telemetry OFF by default. Its Chrome Extension supplement enables de-identified phrase sharing by default with a one-click opt-out (`X-OpenDeaf-No-Training: 1`).
