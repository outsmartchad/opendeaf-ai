## Pipeline stages and output scope

The document endpoints in [`doc_api.py`](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/services/bridge/opendeaf_bridge/doc_api.py) route input through the clean-room `opendeaf_doc_translator` pipeline. Each request passes through the license firewall, structured ingestion, [`SourceLedger`](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/packages/doc_translator/opendeaf_doc_translator/ledger.py) extraction, [`TwoTierRouter`](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/packages/doc_translator/opendeaf_doc_translator/router.py), V1-V6 verification, and [`HighStakesAbstentionGate`](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/packages/doc_translator/opendeaf_doc_translator/verifier.py).

These HTTP endpoints return structured JSON clause plans, rational quantity records, verification reports, and optional `stream_payload` handoff objects for `/api/v3/motion/stream`. Continuous 3D avatar frames require a separate motion checkpoint runtime, and automated verification checks remain software diagnostics (`"human_or_deaf_validation": false`).

## Translate text over HTTP

Start the local bridge on port `8731` and send a JSON payload to `POST /api/v3/doc/translate`. The `format` field accepts `txt`, `md`, `html`, or `auto`. The `domain` field accepts `general`, `civic`, `civic_gov`, `medical`, `legal`, or `news`.

```sh
curl -s -X POST http://127.0.0.1:8731/api/v3/doc/translate \
  -H "Content-Type: application/json" \
  -d '{"text":"長者醫療券每年金額為 HK$2,000；如尚未登記，切勿提交重複申請。","format":"txt","sign_language":"hksl","domain":"civic_gov"}'
```

Without a live `OPENDEAF_PRO35_ENDPOINT`, the bridge runs Tier 2 in `verified_deterministic_fallback` mode and returns HTTP `200` with verified clauses and `stream_payload` objects.

> **A plan can pass while motion is blocked.** This example returns `frames_emitted_allowed: true`, but its high-stakes `stream_payload` receives `safety_blocked` from the default WebSocket server. Keep the source text visible and stop playback.

```json
{
  "document_id": "doc_62cc586ef8d3",
  "source_sha256": "62cc586ef8d31dd62011687fe6bf434961cfe27b5489f6a0db355bfd5eeb2945",
  "tier_used": "tier2_pro_doc",
  "tier_backend_mode": "verified_deterministic_fallback",
  "verification": {
    "passed": true,
    "checked_rules": ["V1", "V2", "V3", "V4", "V5", "V6"],
    "violations": []
  },
  "abstain": false,
  "gate_action": "emit",
  "frames_emitted_allowed": true,
  "clauses": [
    {
      "clause_id": "c_1",
      "text": "長者醫療券每年金額為 HK$2,000",
      "status6": "ASSERTED",
      "gloss_tokens": ["IX_L1", "長者", "二", "千_UNIT", "港元", "醫療券", "每年金額為"]
    },
    {
      "clause_id": "c_2",
      "text": "如尚未登記",
      "status6": "NOT_YET",
      "gloss_tokens": ["如", "登記", "未"]
    },
    {
      "clause_id": "c_3",
      "text": "切勿提交重複申請",
      "status6": "PROHIBITED",
      "gloss_tokens": ["申請", "提交重複", "不可以"]
    }
  ]
}
```

## Upload a Markdown file with PII masking

`POST /api/v3/doc/upload` accepts multipart uploads for `txt`, `md`, `html`, `docx`, `pdf`, `srt`, and `vtt` files. Create a small Markdown notice containing a public hotline (`1823`) and a synthetic personal phone number (`9123-4567`).

```markdown
# 長者醫療券須知

- 每年金額為 HK$2,000，唔使親身排隊。
- 查詢請致電 1823，切勿向他人透露個人電話 9123-4567。
```

Save the example as `notice.md` in the current directory and upload it with `curl`.

```sh
curl -s -X POST http://127.0.0.1:8731/api/v3/doc/upload \
  -F "file=@./notice.md;type=text/markdown" \
  -F "sign_language=hksl" \
  -F "domain=civic_gov"
```

The response contains three blocks and one detected phone number. It keeps `1823` and replaces the example number with `[HK_PHONE]` in `redacted_excerpt`, `clauses[].text` and `clauses[].stream_payload.text`.

> **Protect the entire response.** `quantities[].surface` and `clauses[].quantities[].surface` can still contain the raw number. `clauses[].gloss_tokens` can expose its digits. Avoid logging or forwarding the JSON.

## Read a text PDF

Install `pypdf` in the bridge environment with `python -m pip install pypdf` and restart the bridge. Use a short, non-sensitive file with selectable text named `notice.pdf`.

```sh
curl -fsS http://127.0.0.1:8731/api/v3/doc/upload \
  -F 'file=@./notice.pdf;type=application/pdf' \
  -F 'pdf_backend=pypdf' -F 'sign_language=hksl'
```

Inspect `block_count` and `redacted_excerpt` for extraction errors. For image-only scans, check the OCR options at `/api/v3/multimodal/capabilities` first.

## Verification failure and abstention

When V1-V6 checks detect a conflict, the gate fails closed and blocks downstream motion payloads. Submit a bilingual Chinese and English notice with conflicting amounts (`HK$500` and `HK$800`).

```sh
curl -s -X POST http://127.0.0.1:8731/api/v3/doc/translate \
  -H "Content-Type: application/json" \
  -d '{"text":"申請人必須繳交 HK$500。\n\nApplicants must pay HK$800.","format":"txt","sign_language":"hksl","domain":"civic_gov"}'
```

The bridge returns HTTP `200` with `verification.passed` set to `false`, violation code `V6_SECTION_10B_CONFLICT`, `abstain` set to `true`, `gate_action` set to `"abstain_to_human"`, `frames_emitted_allowed` set to `false`, and `stream_payload` set to `null` on every clause.

```json
{
  "document_id": "doc_fcbacbf6b94e",
  "verification": {
    "passed": false,
    "violations": [
      {
        "rule": "V6",
        "code": "V6_SECTION_10B_CONFLICT",
        "message": "Cap. 1 Section 10B quantity_mismatch: ZH quantities=[('500', 'None')] vs EN quantities=[('800', 'None')]"
      }
    ]
  },
  "abstain": true,
  "gate_action": "abstain_to_human",
  "frames_emitted_allowed": false,
  "wire_event": {
    "type": "abstain",
    "action": "abstain_to_human",
    "frames": 0
  }
}
```

## HTTP errors and upload limits

Invalid requests and blocked ingestion backends fail with explicit HTTP status codes enforced in [`doc_api.py`](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/services/bridge/opendeaf_bridge/doc_api.py) and [`firewall.py`](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/packages/doc_translator/opendeaf_doc_translator/ingest/firewall.py).

| Status | Trigger |
| --- | --- |
| `400` | Unsupported file extension, MIME mismatch, malformed DOCX or PDF input, or a blocked `pdf_backend` such as `pymupdf` or `mineru` |
| `413` | File above 10 MiB, expanded DOCX over its limit or excessive extracted upload text |
| `422` | Empty, whitespace-only or over 1,000,000 characters in `text`, or invalid JSON fields on `/api/v3/doc/translate` |
| `502` | Configured optional OCR, VLM, or ASR backend returned an invalid response |
| `503` | Requested optional media or OCR backend is uninstalled or blocked by the loopback privacy policy |
