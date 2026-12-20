---
license: apache-2.0
language:
  - yue
  - zh
  - en
  - multilingual
pipeline_tag: text-generation
library_name: vllm
base_model:
  - Qwen/Qwen4-35B-A3B
tags:
  - opendeaf
  - sign-language
  - hksl
  - cantonese
  - moe
  - simpo
  - civic-pdf
  - on-premise
model-index:
  - name: OpenDeaf1-35B-A3B-Pro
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
            value: 0.9972
          - name: Cantonese Status (Cant /360)
            type: accuracy
            value: 1.0000
          - name: Cantonese Status (Both Wordings /360)
            type: accuracy
            value: 0.9972
      - task:
          type: text-classification
          name: 60-Language Grammatical Status
        dataset:
          name: OpenDeaf 60-Language Status Probe (360)
          type: opendeaf-app-24
        metrics:
          - name: 60-Language Status (/360)
            type: accuracy
            value: 0.9889
      - task:
          type: text-classification
          name: 60-Language Actor Direction
        dataset:
          name: OpenDeaf 60-Language Actor Direction (360)
          type: opendeaf-app-24
        metrics:
          - name: Actor Direction (/360)
            type: accuracy
            value: 0.9556
      - task:
          type: structured-event-extraction
          name: Directed-Event Extraction (833)
        dataset:
          name: OpenDeaf Directed-Event Benchmark (833)
          type: opendeaf-transfer-18-extra
        metrics:
          - name: Strict Event F1
            type: f1
            value: 0.8059
---

# OpenDeaf1-35B-A3B-Pro

**OpenDeaf1-35B-A3B-Pro** is the flagship Mixture-of-Experts semantic discourse engine in the **OpenDeaf1** family (**3B active / 35B total parameters** across 256 routed experts + 40 shared experts, sharing the exact **248,077-token vocabulary** with `OpenDeaf1-4B` and `OpenDeaf1-0.8B`).

Post-trained in **pure unquantized BF16** on a single desktop **NVIDIA DGX Spark** (128 GB unified memory) in **77 minutes** with **0 NaNs**, it reaches **360/360 (100%)** on Hong Kong Cantonese grammatical status, **356/360 (98.9%)** across 60 languages, **170/178 (95.5%)** on natural Cantonese, **344/360 (95.6%)** on 60-language actor direction, and **0.8059 F1** on 833-sentence directed event extraction — while pairing with our Apache-2.0 license-audited document pipeline to parse real 4-page official Hong Kong government PDFs in **20.6 ms**.

> **Honest Validation Notice:** `"human_or_deaf_validation": false`. Automated semantic, numeral, and document safety checks are sealed; formal blind Deaf signer & certified HKSL interpreter comprehension validation is actively open at [https://opendeaf.ai/eval/](https://opendeaf.ai/eval/).

---

## Architecture & Civic Document Pipeline

```text
Official PDF / DOCX / HTML / Cantonese Discourse
        │
        ▼
┌────────────────────────────────────────────────────────┐
│ License-Audited opendeaf_doc_translator (Apache-2.0 · 20.6ms)
│  • PCPD Non-Destructive PII Span Indexing              │
│  • Zero-Float Base-10,000 Exact Rational Numerals      │
│  • Character-Level [lo, hi) Source-Span Traceability  │
└───────────────────────────┬────────────────────────────┘
                            │
                            ▼
┌────────────────────────────────────────────────────────┐
│ OpenDeaf1-35B-A3B-Pro (3B active / 35B MoE · ~20GB Q4) │
│  • 360/360 Cant Status · 356/360 60-Lang · 0.8059 F1   │
│  • 6-Point Deterministic Verifier + Human Escalation    │
└───────────────────────────┬────────────────────────────┘
                            │ ClausePlanV2 + 128-D State
                            ▼
    OpenDeaf1-Motion-32M-Fast (36.5 ms) → OpenDeaf1-VAE-10M → 30 FPS .od3m
```

---

## Sealed Zero-Overlap Benchmark Results

| Model | Cantonese Polarity Orig `/360` | Cantonese Polarity Spoken `/360` | Cantonese Polarity Both `/360` | 60-Lang Polarity `/360` (`NOT_YET`) | Natural `/178` | Spoken F1 (`107`) | Directed-Event F1 (`833`) |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| `Qwen4-35B-A3B` *(Base)* | 357 | 353 | 351 | 342 (`57`) | 169 | 0.2083 | 0.3506 |
| **`OpenDeaf1-35B-A3B-Pro`** | **359** | **360** | **359** | **356** (`58`) | **170** | **0.7470** | **0.8059** |

### Granular Sealed Breakdown (`OpenDeaf1-35B-A3B-Pro`)
- **Cantonese Status:** `360/360 (100%)` on Cantonese wording; `359/360 (99.7%)` across both wordings (**0** shared errors, **60/60** exact `冇` vs `仲未` minimal pairs, **59/60** all six classes twice).
- **60-Language Status:** `356/360 (98.9%)` with per-class counts `[60, 59, 58, 59, 60, 60]`.
- **60-Language Actor Direction:** `344/360 (95.6%)`.
- **Directed-Event Benchmark (`833`):** `0.8059` strict F1 (**723/833** exact, **0.9738** grammar F1, only **2** wrong actor-recipient pairs out of 833).
- **Real Official Government PDF Proof:** Real 4-page Hong Kong Department of Health *Elderly Health Care Voucher* PDF (`853 KB`) parsed in **20.6 ms** → **11** structural blocks → **190** clauses → **129** verified rational quantity obligations (`2023 年 11 月 13 日`, `65 歲`, `11 個`, `一年`), all `V1–V6` checks green.

---

## Single-Machine Pure BF16 Training Engineering

Training the `105.84 GiB` (`33` safetensors shards) MoE flagship in unquantized BF16 on one `121.7 GiB` DGX Spark without shutting down the live mobile bridge:
- **NVMe `os.pread` PLE Offload:** Streamed only deduplicated batch rows of the `38.15 GiB` read-only Per-Layer Embedding (PLE) table from NVMe (`0.00 GiB` RAM) and stripped `2.43 GiB` unused vision/MTP weights, leaving `65.26 GiB` active model parameters.
- **Page-Cache Discipline:** Evicted Linux page cache per shard with `posix_fadvise(POSIX_FADV_DONTNEED)` — loaded in **122.85 s** (`peak CUDA = 71.91 GB`, `19 GiB` free headroom).
- **Run Receipt:** `16.22M` FP32 LoRA across 220 `shared_expert` + attention projections, **488** SFT + SimPO steps in **4,625.2 s (~77 min)**, **0** NaNs (`loss 0.8901 → 0.00257`), shadow-merged across only the 8 touched shards in **13.25 s** (audit tag `od1pro35`, SHA-256 `ca8eabbf…`, evaluated via native vLLM in `645.1 s`).

---

## Quick Start

### Python SDK (`opendeaf`)

```python
from opendeaf import OpenDeafModel

model = OpenDeafModel.from_pretrained(
    "opendeaf/OpenDeaf1-35B-A3B-Pro",
    motion_model="opendeaf/OpenDeaf1-Motion-32M-Fast",
    vae_model="opendeaf/OpenDeaf1-VAE-10M",
)

# Parse an official Hong Kong government PDF with V1-V6 fail-closed verification
doc = model.translate_document(
    "elderly_voucher_hk.pdf",
    sign_language="hksl",
    domain="civic",
    civic_strict=True,
)
print(len(doc.clauses), len(doc.source_ledger.quantities), doc.verification_v1_v6)
```

### Self-Hosted vLLM OpenAI-Compatible Server (Private On-Premise)

```bash
vllm serve opendeaf/OpenDeaf1-35B-A3B-Pro \
  --dtype bfloat16 \
  --host 127.0.0.1 \
  --port 8000
```

---

## Licensing, On-Premise Privacy & Limitations

- **License:** Apache-2.0 code, license-audited `opendeaf_doc_translator`, and adapted checkpoints (audited `155/155` Tier-A HK civic datasets: `42/42` bilingual `info.gov.hk` press releases, `75` `DATA.GOV.HK` datasets / `620` resources, `40` LegCo records; `0` license violations).
- **Hong Kong PDPO (Cap. 486) Privacy Architecture:** Designed for private on-premise deployment in hospitals and government agencies with zero external cloud transfer and 6-point deterministic verification with human-in-the-loop escalation on clinical dosages and legal liability.
- **Honest limitations:** `"human_or_deaf_validation": false`. Always pair institutional pilots with certified HKSL interpreters and Deaf community co-design ([https://opendeaf.ai/enterprise/](https://opendeaf.ai/enterprise/)).

---

## Citation

```bibtex
@misc{opendeaf1_pro35b_2026,
  title        = {OpenDeaf1-35B-A3B-Pro: Flagship Cantonese/Multilingual Sign-Planning & Civic Document Discourse Engine},
  author       = {OpenDeaf Contributors},
  year         = {2026},
  month        = dec,
  howpublished = {\url{https://opendeaf.ai}}
}
```
