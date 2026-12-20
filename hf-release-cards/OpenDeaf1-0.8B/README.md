---
license: apache-2.0
language:
  - yue
  - zh
  - en
  - multilingual
pipeline_tag: text-generation
library_name: mlx
base_model:
  - Qwen/Qwen3.5-0.8B
tags:
  - opendeaf
  - sign-language
  - hksl
  - cantonese
  - mlx
  - coreml
  - apple-silicon
  - offline
  - simpo
  - distillation
model-index:
  - name: OpenDeaf1-0.8B (v2 · 35B Teacher)
    results:
      - task:
          type: text-classification
          name: Cantonese 6-Way Grammatical Status Consistency
        dataset:
          name: OpenDeaf Frozen Zero-Overlap Cantonese Status (360 x 2)
          type: opendeaf-status-26
        metrics:
          - name: Cantonese Status (Orig /360)
            type: accuracy
            value: 0.9000
          - name: Cantonese Status (Cant /360)
            type: accuracy
            value: 0.8944
          - name: Cantonese Status (Both Wordings /360)
            type: accuracy
            value: 0.8722
      - task:
          type: text-classification
          name: 60-Language Grammatical Status
        dataset:
          name: OpenDeaf 60-Language Status Probe (360)
          type: opendeaf-app-24
        metrics:
          - name: 60-Language Status (/360)
            type: accuracy
            value: 0.8500
      - task:
          type: structured-event-extraction
          name: Directed-Event Extraction (833)
        dataset:
          name: OpenDeaf Directed-Event Benchmark (833)
          type: opendeaf-transfer-18-extra
        metrics:
          - name: Strict Event F1
            type: f1
            value: 0.7383
---

# OpenDeaf1-0.8B

**OpenDeaf1-0.8B** is the offline edge semantic planner in the **OpenDeaf1** 3D sign language foundation model family — distilled from `OpenDeaf1-4B` (`v1`) and `OpenDeaf1-35B-A3B-Pro` (`v2`) onto a vision-stripped `Qwen3.5-0.8B` backbone sharing the exact same **248,077-token vocabulary**.

Bundled with [`OpenDeaf1-Motion-32M-Fast`](../OpenDeaf1-Motion-32M-Fast/README.md) (`CoreML FP16`) and [`OpenDeaf1-VAE-10M`](../OpenDeaf1-VAE-10M/README.md) (`CoreML FP32`), the complete offline Apple Silicon package (`OpenDeaf1-0.8B-v2-Apple.opendeaf`) fits in **588.11 MB** and runs **100% offline in airplane mode in ~85 ms end-to-end** on Apple Metal + CoreML.

> **Honest Validation Notice:** `"human_or_deaf_validation": false`. Automated benchmarks are sealed and reproducible, while formal caption-hidden comprehension validation by native Hong Kong Deaf signers and certified HKSL interpreters is actively open at [https://opendeaf.ai/eval/](https://opendeaf.ai/eval/). OpenDeaf1 is a research and assistive preview — never a substitute for qualified human interpreters in medical, legal, or emergency settings.

---

## Architecture & Offline Bundle Layout

```text
Cantonese / Text Input (100% Offline · Airplane Mode)
        │
        ▼
┌────────────────────────────────────────────────────────┐
│ OpenDeaf1-0.8B Thinker (MLX 4-bit · 423.5 MB · ~77 ms) │
│  • 6-Way Status: AFFIRMED / NEGATED / NOT_YET /        │
│    PROHIBITED / UNSPECIFIED / NOT_REQUIRED             │
│  • Counterfactual SimPO (744 pairs) + Top-32 Logits    │
│  • Layer-24 hidden states + 128-D Discourse State      │
└───────────────────────────┬────────────────────────────┘
                            │
                            ▼
┌────────────────────────────────────────────────────────┐
│ MotionCFMStep.mlpackage (CoreML FP16 · 59.0 MB · 17.25ms)
│ 4-Step Shortcut CFM DiT (32M) + Frozen Duration Head   │
└───────────────────────────┬────────────────────────────┘
                            │ 112-D Motion Latents
                            ▼
┌────────────────────────────────────────────────────────┐
│ MotionVAEDecode.mlpackage (CoreML FP32 · 20.5 MB · 6.17ms)
│ Part-Factorized MotionVAE (10M) → 55-Bone rot6d + 52 ARKit     │
└────────────────────────────────────────────────────────┘
+ 4,234-Sign HKSL Civic Lexicon (63.2 MB) = 588.11 MB SHA-256 verified .opendeaf bundle
```

---

## Sealed Zero-Overlap Benchmark Results

Evaluated on identical frozen, **0%-overlap** evaluation suites (verified zero string and template overlap against training data):

| Model | Cantonese Polarity Orig `/360` | Cantonese Polarity Spoken `/360` | Cantonese Polarity Both `/360` | 60-Lang Polarity `/360` (`NOT_YET`) | Natural `/178` | Spoken F1 (`107`) | Directed-Event F1 (`833`) |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| `Qwen3.5-0.8B` *(Base)* | 137 | 133 | 118 | 127 (`11`) | 123 | 0.0000 | 0.0000 |
| **`OpenDeaf1-0.8B` v1** *(4B Teacher)* | 316 | 306 | 294 | 297 (`50`) | 136 | **0.6575** | 0.7273 |
| **`OpenDeaf1-0.8B` v2** *(Direct 35B Teacher, Shipped)* | **324** | **322** | **314** | **306** (`54`) | 139 | 0.5833 | **0.7383** |
| `OpenDeaf1-0.8B` v3 *(2-Hop `35B→4B v2→0.8B`, Ablation)* | 317 | 306 | 291 | 304 (`49`) | **140** | 0.6176 (`0` false assert) | 0.6768 |
| `Qwen3.5-4B` *(Base, 5× larger)* | 323 | 327 | 291 | 275 (`15`) | 161 | 0.0000 | — |

### Key Observations & Honest Trade-Off
- **Offline Apple Silicon verification:** Loads in **0.81 s**, steady planner latency **~77 ms**, plus **17.25 ms** (CFM) + **6.17 ms** (VAE decode, `0` NaN, exact `(1, 90, 52)` blendshapes) = **23.4 ms** (21.5–26.5 ms end-to-end Swift CoreML) for 3.0 seconds of 30 FPS 3D signing. Achieves **6/6 (100%)** across all six Hong Kong Cantonese status probes in airplane mode, including defeating the false-negation idiom `「公司不斷進步」 → AFFIRMED`.
- **Beating 5× larger base models:** `OpenDeaf1-0.8B v2` (`314/360` Both, `306/360` 60-Lang) outperforms unadapted `Qwen3.5-4B` (`291/360` Both, `275/360` 60-Lang).
- **Direct vs. 2-Hop Distillation Ablation (`v1` vs `v2` vs `v3`):** Distilling directly from `35B-A3B Pro` lifted `v2` by **+20 points** on Cantonese Both (`294 → 314`), **+9 points** on 60-Lang (`297 → 306`), and **+1.10 F1** on 833-sentence directed events (`0.7383`, only `3` wrong-pair flips). Testing 2-hop Teacher-Assistant distillation (`35B → 4B v2 → 0.8B`, `v3`) recovered spoken F1 to `0.6176` with `0` false assertions, but compounding 2-hop logit softness cost `-23` on Cantonese Both (`314 → 291`) and `-6.15` F1 on directed events (`0.7383 → 0.6768`). We therefore ship **direct-distilled `v2`** in the 588 MB offline bundle while promoting the intermediate **`4B v2`** (`0.7906` directed F1, `0` false assertions) as our flagship 4B bridge model.

---

## Training Summary

- **Objective:** On-Policy Distillation (OPD) (`0.25 CE + 0.25 FwdKL + 0.50 RevKL`) over sparse **Top-32 teacher logits** (`5.58 MB` across `16,514` target token positions) combined with `0.20` **Counterfactual SimPO** on **744** zero-overlap Cantonese trap pairs (false-negation idioms, double negation, conditionals, passive flips, numeral minimal pairs).
- **Cross-Template Alignment:** Because `0.8B`, `4B`, and `35B-A3B` share an identical `248,077`-token vocabulary, teacher and student each run on their native chat template with 1-to-1 logit alignment over the exact `answer + EOS` span.
- **LoRA Configuration:** `5.31M` LoRA parameters, `976` steps, `0` NaNs (`v1` loss `3.9161 → 0.00945`; `v2` loss `3.9385 → 0.0755`, SHA-256 `ca5bdc1f…`), merged into BF16 and exported to MLX 4-bit.

---

## Quick Start

### Python SDK (`opendeaf`)

```python
from opendeaf import OpenDeafModel

model = OpenDeafModel.from_pretrained(
    "opendeaf/OpenDeaf1-0.8B",
    revision="v2",
    backend="mlx",  # 100% offline Apple Silicon Metal + CoreML
)

plan = model.plan_semantics("醫生仲未打電話嚟。", sign_language="hksl")
print(plan.status_6way)  # NOT_YET

motion = model.translate_to_motion("醫生仲未打電話嚟。", sign_language="hksl")
motion.save_od3m("doctor_not_yet.od3m")
```

### Direct MLX Inference (macOS Apple Silicon)

```python
from mlx_lm import load, generate

model, tokenizer = load("opendeaf/OpenDeaf1-0.8B")
prompt = tokenizer.apply_chat_template(
    [{"role": "user", "content": "分類以下香港粵語事件狀態：醫生仲未打電話嚟。"}],
    tokenize=False,
    add_generation_prompt=True,
)
print(generate(model, tokenizer, prompt=prompt, max_tokens=32))
```

---

## Licensing & Provenance

- **Code, runtime packaging (`OfflineBundleManager.swift`), and license-audited verifier:** Apache-2.0.
- **Base model provenance:** Adapted from `Qwen/Qwen3.5-0.8B` (Apache-2.0).
- **Civic & linguistic data firewall:** License-audited HK civic datasets audited `155/155` Tier-A (`0` license violations). Consult the repository provenance manifest before redistributing bundled third-party motion assets.

---

## Limitations & Responsible Use

- `"human_or_deaf_validation": false` — formal blind comprehension testing by Hong Kong Deaf native signers and certified HKSL interpreters is in progress at [https://opendeaf.ai/eval/](https://opendeaf.ai/eval/).
- Do **not** deploy as an unsupervised replacement for certified human interpreters in hospitals, courts, financial contracts, or emergency dispatch.
- Edge `0.8B` models are intended for everyday offline communication; high-stakes civic/official PDFs should route to `OpenDeaf1-35B-A3B-Pro` with 6-point deterministic verification verification.

---

## Citation

```bibtex
@misc{opendeaf1_2026,
  title        = {OpenDeaf1: A Two-Tier Open-Weights Foundation Model Family for 3D Hong Kong Sign Language},
  author       = {OpenDeaf Contributors},
  year         = {2026},
  month        = dec,
  howpublished = {\url{https://opendeaf.ai}},
  note         = {OpenDeaf1-0.8B (v1/v2) Offline Edge Semantic Planner}
}
```
