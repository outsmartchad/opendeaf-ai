---
license: other
license_name: apache-2.0-code-with-upstream-dataset-provenance
license_link: https://opendeaf.ai/enterprise/#guardrails
language:
  - yue
  - zh
  - en
pipeline_tag: any-to-any
library_name: coreml
tags:
  - opendeaf
  - sign-language
  - hksl
  - 3d-motion
  - flow-matching
  - shortcut-cfm
  - dit
  - coreml
  - apple-silicon
model-index:
  - name: OpenDeaf1-Motion-32M-Fast
    results:
      - task:
          type: 3d-sign-language-generation
          name: 96 Held-Out 3D HKSL Clips (Predicted Duration)
        dataset:
          name: OpenDeaf Held-Out 3D HKSL Validation (96 Clips)
          type: opendeaf-3d-val-96
        metrics:
          - name: Body Joint Error MPJPE (mm)
            type: mpjpe_mm
            value: 84.11
          - name: Hands Joint Error MPJPE (mm)
            type: mpjpe_mm
            value: 86.26
          - name: Fingertips Error MPJPE (mm)
            type: mpjpe_mm
            value: 107.59
          - name: Continuous Sentence Body MPJPE (mm)
            type: mpjpe_mm
            value: 82.85
          - name: Isolated Sign Retrieval R@1
            type: recall_at_1
            value: 0.423
          - name: Body Self-Collision (mm)
            type: penetration_mm
            value: 0.0
---

# OpenDeaf1-Motion-32M-Fast

**OpenDeaf1-Motion-32M-Fast** is a **32M-parameter 4-Step Shortcut Conditional Flow Matching (CFM) Diffusion Transformer (DiT)** that generates continuous **112-D 3D sign language motion latents** directly from OpenDeaf semantic planner representations (`Layer-24` hidden states + explicit **128-D discourse state vector**).

Distilled from a 10-step CFM teacher down to **4 ODE steps** while strictly freezing all 9 tensors of the duration predictor (`0.0` parameter drift), it outperformed its own 10-step teacher on **every geometric and retrieval metric** while running **3.61× faster** — **36.5 ms** per clip on NVIDIA DGX Spark and **17.25 ms** (`MotionCFMStep.mlpackage`, `59.0 MB` CoreML FP16) on Apple Silicon for 90 frames (3.0 seconds of 30 FPS 3D signing).

> **Honest Validation Notice:** `"human_or_deaf_validation": false`. Automated MPJPE, retrieval R@1, and facial L2 contrast prove engineering progress — not native Deaf signing readability without captions. Help test 3D clips blind at [https://opendeaf.ai/eval/](https://opendeaf.ai/eval/).

---

## Architecture & Conditioning

```text
OpenDeaf Thinker (0.8B / 4B / 35B-A3B)
   ├── Layer-24 Continuous Hidden States ──► Cross-Attention
   └── 128-D Discourse State Vector ───────► Zero-Init Residual Injection (20% CFG dropout)
        • 6 hard status bits + 6 calibrated probabilities
        • 5 HKSL non-manual flags (Sze 2022)
        • 7-slot 3D spatial loci (SIGNER, ADDRESSEE, L1, R1, L2, R2, CENTER)
        • 8 grammatical relation types
                                │
                                ▼
┌────────────────────────────────────────────────────────────────┐
│ OpenDeaf1-Motion-32M-Fast (Shortcut CFM DiT · 32M Params)      │
│  • Straight-line Optimal Transport paths (4 ODE steps)         │
│  • Frozen 9-tensor Duration Predictor (0.0 drift)              │
│  • Opposite-Status Contrastive Foils (NEGATED ↔ NOT_YET,       │
│    PROHIBITED ↔ NOT_REQUIRED) + 1.5× Facial Loss Weighting     │
└───────────────────────────────┬────────────────────────────────┘
                                │ 112-D Continuous Motion Latents (36.5 ms Spark / 17.25 ms CoreML)
                                ▼
                   OpenDeaf1-VAE-10M (Part-Factorized MotionVAE)
```

---

## Sealed 3D Motion Benchmark Results

Evaluated blind across **96 held-out 3D validation clips** using **predicted duration** (never oracle ground-truth length) plus **24 Cantonese `冇` vs `仲未` minimal contrast pairs** with post-hoc facial overlays completely disabled:

| 3D Motion Metric (96 Held-Out Clips · Predicted Duration) | Legacy `Qwen3-4B` (10-Step) | Adapted `OpenDeaf-4B` (10-Step Teacher) | **`OpenDeaf1-Motion-32M-Fast` (4-Step Shortcut)** |
| --- | ---: | ---: | ---: |
| Body Joint Error MPJPE *(mm, lower is better)* | 91.42 | 85.15 | **84.11** *(-8.0%)* |
| Hands Joint Error MPJPE *(mm)* | 91.39 | 87.31 | **86.26** *(-5.6%)* |
| Fingertips Error MPJPE *(mm)* | 114.09 | 109.10 | **107.59** *(-5.7%)* |
| Continuous Sentence Body MPJPE *(mm)* | 92.77 | 84.12 | **82.85** *(-10.7%)* |
| Isolated Sign Retrieval R@1 *(higher is better)* | 34.6% | 38.5% | **42.3%** *(+7.7 pt)* |
| Body Self-Collision *(mm)* | 0.0 | 0.0 | **0.0** |
| Native `冇` vs `仲未` Facial L2 Contrast *(no overlay)* | — | 0.3180 | **0.2981** *(94% retained)* |
| Generation Latency per Clip *(DGX Spark)* | 131.8 ms | 131.8 ms | **36.5 ms** *(3.61× faster)* |
| Apple Silicon CoreML Latency *(90 frames / 3.0 s)* | — | — | **17.25 ms** (`59.0 MB` FP16) |

---

## Quick Start

### Python SDK (`opendeaf`)

```python
from opendeaf import OpenDeafModel

model = OpenDeafModel.from_pretrained(
    "opendeaf/OpenDeaf1-4B",
    motion_model="opendeaf/OpenDeaf1-Motion-32M-Fast",
    vae_model="opendeaf/OpenDeaf1-VAE-10M",
)

motion = model.translate_to_motion("醫生仲未打電話嚟。", sign_language="hksl", ode_steps=4)
print(f"Frames: {motion.num_frames} @ {motion.fps} FPS")
motion.save_od3m("not_yet_4step.od3m")
```

### Apple Silicon CoreML Export Details (`coremltools 9.0` + PyTorch 2.16)
- Exported via `torch.export.export()` + `core_aten_decompositions()` with FX passes rewriting `aten.__and__ → logical_and` and decomposing `logit(x) → log(x / (1 - x))`.
- Runs `MotionCFMStep.mlpackage` (`59.0 MB`) in `FLOAT16` across Apple Neural Engine + GPU in **17.25 ms** total across 4 ODE steps.

---

## Licensing & Provenance Disclosure

- **Model architecture code, training scripts & CoreML runtime:** Apache-2.0.
- **Upstream motion dataset provenance:** Motion pretraining incorporates upstream 3D sign language datasets carrying their own research/non-commercial license terms (e.g., SignVerse-2M under CC BY-NC 4.0). Consult the item-level provenance manifest in the OpenDeaf repository before commercial redistribution of motion checkpoint weights.

---

## Honest Limitations

- `"human_or_deaf_validation": false` — geometric MPJPE and retrieval R@1 do not guarantee effortless blind comprehension by Deaf signers.
- Subtle fingerspelling and fast wrist-relative transitions remain active areas of improvement; submit clip-level handshape and facial grammar critiques at [https://opendeaf.ai/eval/](https://opendeaf.ai/eval/).

---

## Citation

```bibtex
@misc{opendeaf1_motion32m_2026,
  title        = {OpenDeaf1-Motion-32M-Fast: Discourse-Conditioned 4-Step Shortcut Flow Matching for 3D Sign Language},
  author       = {OpenDeaf Contributors},
  year         = {2026},
  month        = dec,
  howpublished = {\url{https://opendeaf.ai}}
}
```
