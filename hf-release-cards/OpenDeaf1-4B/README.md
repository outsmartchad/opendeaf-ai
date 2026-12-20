---
license: apache-2.0
language:
  - yue
  - zh
  - en
  - multilingual
pipeline_tag: text-generation
library_name: transformers
base_model:
  - Qwen/Qwen3.5-4B
tags:
  - opendeaf
  - sign-language
  - hksl
  - cantonese
  - realtime
  - bridge
  - lora
model-index:
  - name: OpenDeaf1-4B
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
            value: 0.9861
          - name: Cantonese Status (Cant /360)
            type: accuracy
            value: 0.9806
          - name: Cantonese Status (Both Wordings /360)
            type: accuracy
            value: 0.9694
      - task:
          type: text-classification
          name: 60-Language Grammatical Status
        dataset:
          name: OpenDeaf 60-Language Status Probe (360)
          type: opendeaf-app-24
        metrics:
          - name: 60-Language Status (/360)
            type: accuracy
            value: 0.9083
      - task:
          type: structured-event-extraction
          name: Directed-Event Extraction (833)
        dataset:
          name: OpenDeaf Directed-Event Benchmark (833)
          type: opendeaf-transfer-18-extra
        metrics:
          - name: Strict Event F1
            type: f1
            value: 0.7906
---

# OpenDeaf1-4B

**OpenDeaf1-4B** is the real-time live bridge semantic planner in the **OpenDeaf1** 3D sign language foundation model family. Built on a vision-stripped `Qwen3.5-4B` backbone (~**2.5 GB** Q4 footprint), it powers live speech-to-3D-HKSL mobile companion streaming (**59 ms** ping · **110 ms** TTFT · **36.5 ms** 4-step 3D motion generation) and serves as the Layer-24 hidden-state conditioning encoder for [`OpenDeaf1-Motion-32M-Fast`](../OpenDeaf1-Motion-32M-Fast/README.md).

> **Honest Validation Notice:** `"human_or_deaf_validation": false`. Automated semantic and geometric metrics are sealed; formal caption-hidden evaluation by Hong Kong Deaf native signers and certified HKSL interpreters is open at [https://opendeaf.ai/eval/](https://opendeaf.ai/eval/).

---

## Architecture Role

```text
Live Speech (ASR) / Mobile Chat Text
        │
        ▼
┌────────────────────────────────────────────────────────┐
│ OpenDeaf1-4B Thinker (~2.5 GB Q4 · 59 ms ping / 110ms) │
│  • 6-Way Status (357/360 Cant Orig · 353/360 Both)     │
│  • 60-Lang NOT_YET recovered: 15/60 → 56/60            │
│  • Emits Layer-24 features + 128-D Discourse State     │
└───────────────────────────┬────────────────────────────┘
                            │
                            ▼
    OpenDeaf1-Motion-32M-Fast (36.5 ms) → OpenDeaf1-VAE-10M → .od3m (30 FPS)
```

---

## Sealed Zero-Overlap Benchmark Results

| Model | Cantonese Polarity Orig `/360` | Cantonese Polarity Spoken `/360` | Cantonese Polarity Both `/360` | 60-Lang Polarity `/360` (`NOT_YET`) | Natural `/178` | Spoken F1 (`107`) | Directed-Event F1 (`833`) |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| `Qwen3-4B` *(Base)* | 308 | 284 | 260 | 310 (`57`) | 148 | 0.0000 | — |
| `Qwen3.5-4B` *(Base)* | 323 | 327 | 291 | 275 (`15`) | 161 | 0.0000 | — |
| `OpenDeaf1-4B v1` *(Balanced SFT)* | **357** | **356** | **353** | **327** (`56`) | **162** | 0.7356 (`1` false assert) | 0.7634 (`698/833`) |
| **`OpenDeaf1-4B v2` *(35B-Distilled, Promoted)*** | 355 | 353 | 349 | **327** (`54`) | **162** | **0.7436 (`92/107` · `0` false assert)** | **0.7906 (`720/833` · `4` wrong pair)** |

### Negative Ablation That Shaped OpenDeaf1-4B
Out of the box, `Qwen3.5-4B` collapsed to **15/60 (25%)** on cross-lingual `NOT_YET`, misclassifying 42/60 sentences as plain `NEGATED`. Surgical low-rank MLP adaptation on **3,904** strictly zero-overlap balanced rows recovered `NOT_YET` to **56/60** and lifted Cantonese Both from **291 → 353 / 360** without losing natural Cantonese fluency (`161 → 162 / 178`).

| Training Strategy (4B Backbone) | Held-Out Spoken F1 (`107`) | Directed-Event F1 (`833`) | Empty-Sentence Errors | 60-Lang Status (`/360`) |
| --- | ---: | ---: | ---: | ---: |
| **Balanced SFT Only (`OpenDeaf1-4B`, shipped)** | **0.7356** | **0.7634** | 49 | **327** |
| Mixing 744 Counterfactuals directly into SFT *(rejected ablation)* | 0.6753 *(-0.060)* | 0.7429 | 20 *(-59%)* | 317 *(-10)* |

Mixing 744 single-letter counterfactual traps directly into SFT diluted structured event-extraction training ratio from `63.1% → 53.0%` and dropped spoken F1 by 6.0 points — motivating our separation of counterfactual traps into **SimPO** preference optimization in `0.8B` and `35B-A3B Pro`.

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

result = model.translate_to_motion(
    text="我今日仲未食午飯唔使等我",
    sign_language="hksl",
)
result.save_od3m("live_bridge.od3m")
```

### Transformers Usage

```python
import torch
from transformers import AutoModelForCausalLM, AutoTokenizer

model_id = "opendeaf/OpenDeaf1-4B"
tokenizer = AutoTokenizer.from_pretrained(model_id)
model = AutoModelForCausalLM.from_pretrained(
    model_id,
    torch_dtype=torch.bfloat16,
    device_map="auto",
)

messages = [{"role": "user", "content": "Extract HKSL clause status and roles: 病人畀醫生轉介。"}]
inputs = tokenizer.apply_chat_template(messages, return_tensors="pt", add_generation_prompt=True).to(model.device)
out = model.generate(inputs, max_new_tokens=96, do_sample=False)
print(tokenizer.decode(out[0][inputs.shape[-1]:], skip_special_tokens=True))
```

---

## Licensing, Provenance & Limitations

- **License:** Apache-2.0 code & adapted weights (`base_model: Qwen/Qwen3.5-4B`, Apache-2.0).
- **Internal reproducibility map:** Shipped checkpoint corresponds to audit tag `r30m17` (rejected counterfactual-SFT ablation: `r31m17`); frozen suites `status-26`, `app-24`, `spoken-20-held`, `transfer-18-extra`.
- **Honest limitations:** `"human_or_deaf_validation": false`. Never deploy without human interpreter oversight in medical, legal, or emergency settings.

---

## Citation

```bibtex
@misc{opendeaf1_4b_2026,
  title        = {OpenDeaf1-4B: Real-Time Cantonese-to-HKSL Semantic Planner & Conditioning Backbone},
  author       = {OpenDeaf Contributors},
  year         = {2026},
  month        = dec,
  howpublished = {\url{https://opendeaf.ai}}
}
```
