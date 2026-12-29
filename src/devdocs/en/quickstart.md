## Prerequisites and installation

OpenDeaf runs offline document planning with Python 3.11 or newer. The standalone [`opendeaf-doc-translator`](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/packages/doc_translator/pyproject.toml) package requires only `pydantic` and works without API keys, cloud accounts, GPUs, or model weight downloads.

Run these commands in Bash or Zsh to check out the tested revision and install the package in a virtual environment.

```sh
git clone https://github.com/OpenDeaf/opendeaf.git
cd opendeaf
git checkout --detach bea8d48cef752f70f6f0f5641aa316f49dbd4d70
python3 -m venv .venv
source .venv/bin/activate
pip install -e ./packages/doc_translator
```

## Check the first three clauses

Paste this into the same terminal. The notice states an amount, sets a condition and prohibits a duplicate application.

```sh
python - <<'PY'
from opendeaf_doc_translator import TwoTierRouter, ingest_txt
text = "長者醫療券每年金額為 HK$2,000；如尚未登記，切勿提交重複申請。"
result = TwoTierRouter().translate(ingest_txt(text, domain="civic_gov"))
print([c.status for c in result.plan.clauses])
PY
```

Expected output

```text
['ASSERTED', 'NOT_YET', 'PROHIBITED']
```

## Inspect the full plan

Use [`ingest_txt`](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/packages/doc_translator/opendeaf_doc_translator/ingest/markup.py) and [`TwoTierRouter`](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/packages/doc_translator/opendeaf_doc_translator/router.py) to parse a short civic notice into a verified clause plan.

```python
import json
from opendeaf_doc_translator import TwoTierRouter, ingest_txt

text = "長者醫療券每年金額為 HK$2,000；如尚未登記，切勿提交重複申請。"
doc = ingest_txt(text, domain="civic_gov")
result = TwoTierRouter().translate(doc)

print(json.dumps({
    "source_sha256": result.document.sha256,
    "selected_tier": result.routing.selected_tier,
    "verification_passed": result.verification.passed,
    "gate_action": result.gate.action,
    "quantities": [
        {
            "surface": q.surface,
            "value": f"{q.value_num}/{q.value_den}",
            "unit": q.unit_canonical,
            "glosses": list(q.glosses),
        }
        for q in result.ledger.quantities
    ],
    "clauses": [
        {
            "id": c.clause_id,
            "status": c.status,
            "text": result.document.slice_span(c.source_span),
            "glosses": [u.gloss for u in c.sign_units],
            "use_headshake": c.nmm.use_headshake,
        }
        for c in result.plan.clauses
    ],
}, ensure_ascii=False, indent=2))
```

Running this script produces deterministic JSON with a source SHA-256 digest, exact rational quantity parsing (`2000/1` `HKD`), 6-way clause status tags (`ASSERTED`, `NOT_YET`, `PROHIBITED`), and HKSL gloss tokens.

```json
{
  "source_sha256": "62cc586ef8d31dd62011687fe6bf434961cfe27b5489f6a0db355bfd5eeb2945",
  "selected_tier": "tier2_pro_doc",
  "verification_passed": true,
  "gate_action": "emit",
  "quantities": [
    {
      "surface": "HK$2,000",
      "value": "2000/1",
      "unit": "HKD",
      "glosses": ["二", "千_UNIT", "港元"]
    }
  ],
  "clauses": [
    {
      "id": "c_1",
      "status": "ASSERTED",
      "text": "長者醫療券每年金額為 HK$2,000",
      "glosses": ["IX_L1", "長者", "二", "千_UNIT", "港元", "醫療券", "每年金額為"],
      "use_headshake": false
    },
    {
      "id": "c_2",
      "status": "NOT_YET",
      "text": "如尚未登記",
      "glosses": ["如", "登記", "未"],
      "use_headshake": false
    },
    {
      "id": "c_3",
      "status": "PROHIBITED",
      "text": "切勿提交重複申請",
      "glosses": ["申請", "提交重複", "不可以"],
      "use_headshake": false
    }
  ]
}
```

## Structured plans and 3D motion

This quickstart produces a structured text and JSON planning bundle (`SourceDocument`, `SourceLedger`, `ClausePlanV2`, and `VerificationReport`). Every clause carries character offsets, exact rational values, gloss tokens, and non-manual marker flags checked by [`BidirectionalVerifier`](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/packages/doc_translator/opendeaf_doc_translator/verifier.py).

`TwoTierRouter` chooses a planner tier from document risk and structure. Short single-clause general utterances route to `tier0_deterministic`, and civic, medical, or legal domains route directly to `tier2_pro_doc` with deterministic fallback when no external server is configured. The six deterministic checks (V1 through V6) verify 6-way clause polarity, rational numeral round-tripping, clause nesting order, 3D spatial locus separation, HKSL non-manual marker rules (`use_headshake` remains `false`), and SHA-256 source provenance without silent truncation.

Continuous 3D avatar motion (`.od3m` binary frames on the `opendeaf.vrm55.v1` rig) is a separate runtime layer that requires motion model checkpoints (`OpenDeaf1-Motion-32M-Fast` and `OpenDeaf1-VAE-10M`). Gloss arrays and verification checks represent structured intermediate plans. Full Hong Kong Sign Language (HKSL) signing requires spatial grammar, facial expressions, and community review. The repository reports `"human_or_deaf_validation": false`, so medical, legal, financial, and emergency communication requires qualified human interpreters.

## Run the package tests

Install the test extra and execute the clean-room unit suite to verify your local environment.

```sh
pip install -e "./packages/doc_translator[dev]"
pytest packages/doc_translator/tests
```

Optional PDF and image tests skip automatically when `pypdf` and `Pillow` are absent.
