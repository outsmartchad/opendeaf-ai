## Install and start the bridge

The local bridge in [`services/bridge`](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/services/bridge/README.md) is a FastAPI application defined in [`opendeaf_bridge/main.py`](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/services/bridge/opendeaf_bridge/main.py). It starts with zero API keys, zero cloud accounts, and zero model weights.

Install the root package with the `bridge` extra from [`pyproject.toml`](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/pyproject.toml) and launch Uvicorn on loopback.

```sh
git clone https://github.com/OpenDeaf/opendeaf.git
cd opendeaf
git checkout --detach bea8d48cef752f70f6f0f5641aa316f49dbd4d70
python3 -m venv .venv
source .venv/bin/activate
pip install -e ".[bridge]"
python -m uvicorn opendeaf_bridge.main:app --host 127.0.0.1 --port 8731
```

## Health and capability endpoints

Query the read-only health and status endpoints to confirm the bridge is running and inspect active backends.

```sh
curl -s http://127.0.0.1:8731/api/health
curl -s http://127.0.0.1:8731/api/v3/doc/health
curl -s http://127.0.0.1:8731/api/v3/status
```

`GET /api/health` (also served at `GET /health`) reports fallback and neural runtime states.

```json
{
  "status": "ok",
  "llm_backend": "local-fallback",
  "asr_backend": "local-fallback",
  "neural_backend": "unconfigured",
  "neural_supported_sign_languages": ["hksl", "csl", "asl"],
  "neural_max_text_tokens": 47,
  "neural_max_slt_frames": 600,
  "supported_languages": {
    "spoken": ["yue", "zh", "en"],
    "sign": ["hksl", "csl", "asl", "family"],
    "written": ["zh-Hant-HK", "zh-Hans", "en"]
  }
}
```

`GET /api/v3/doc/health` confirms the clean-room document pipeline in [`doc_api.py`](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/services/bridge/opendeaf_bridge/doc_api.py).

```json
{
  "status": "ok",
  "package": "opendeaf_doc_translator",
  "supported_formats": ["txt", "md", "html", "docx", "pdf"],
  "license_firewall": "apache-2.0-clean-room"
}
```

`GET /api/v3/status` inspects [`MotionV3Runtime`](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/services/bridge/opendeaf_bridge/motion_v3_runtime.py) without loading checkpoints. When motion weights are absent, `v3_model_ready` and `can_synthesize` report `false` while bundled diagnostic `.od3m` fixtures remain listed in `available_samples`.

```json
{
  "schema_id": "opendeaf.motion.v3",
  "rig_id": "opendeaf.vrm55.v1",
  "fps": 30,
  "v3_model_ready": false,
  "can_synthesize": false,
  "model_state": "unconfigured",
  "capabilities": ["provenance_v1", "clause_plan_v1", "incremental_commits_v1"],
  "available_samples": [
    "diag_index_pip_100deg",
    "diag_open_hands",
    "diag_palm_turnover_fixed_elbow",
    "diag_thumb_index_pinch"
  ]
}
```

Two additional inspection routes report routing metadata and local media tools without probing remote hosts. Call `GET /api/v3/doc/tiers` to see active document planner modes and `GET /api/v3/multimodal/capabilities` to see detected OCR, PDF, and ASR dependencies.

## Optional backend configuration

Configure optional local inference servers or checkpoints through environment variables.

| Variable | Purpose |
| --- | --- |
| `OPENDEAF_CORS_ORIGINS` | Comma-separated browser origins (defaults to `http://localhost:5173` and `http://127.0.0.1:5173`, wildcard `*` is ignored) |
| `OPENDEAF_LLM_BASE_URL` | Base URL for an `ollama` or `openai-compatible` server used by `/api/plan-sign` and `/api/chat` |
| `OPENDEAF_LLM_BACKEND` | Explicit LLM adapter (`ollama` or `openai-compatible`) |
| `OPENDEAF_LLM_MODEL` | Model identifier sent to the configured LLM server (defaults to `qwen3:8b`) |
| `OPENDEAF_ASR_BASE_URL` | Base URL for a `sensevoice`, `whisper.cpp`, or `openai-compatible` server used by `/api/asr` |
| `OPENDEAF_PRO35_ENDPOINT` | Optional Tier 2 endpoint, such as a `/v1/status6` server started via [`pro35_server.py`](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/services/bridge/opendeaf_bridge/pro35_server.py) |
| `OPENDEAF_V3_UNIFIED_MODEL` | Local unified motion checkpoint directory for `/api/v3/motion/stream` (alternative to `OPENDEAF_V3_VAE_CKPT` plus `OPENDEAF_V3_CFM_CKPT`) |
| `OPENDEAF_ASR_ENDPOINT`, `OPENDEAF_VLM_ENDPOINT` | Audio and vision endpoints for `/api/v3/multimodal/translate` |
| `OPENDEAF_REDACT_REMOTE_PII` | Defaults to `1`. Masks indexed PII on selected text paths and restricts the two multimodal endpoints to loopback. |

## Privacy defaults and failure modes

**Audio can leave your device.** [`/api/asr`](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/services/bridge/opendeaf_bridge/main.py#L365-L391) sends recordings to `OPENDEAF_ASR_BASE_URL`. The loopback check in [`media_backends.py`](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/packages/doc_translator/opendeaf_doc_translator/media_backends.py#L32-L54) applies only to the separate multimodal endpoints. For local processing, bind the ASR service to loopback and verify the configured URL before supplying recordings.

Configuration errors surface directly in health and stream responses. Setting `OPENDEAF_LLM_BASE_URL` or `OPENDEAF_ASR_BASE_URL` to a non-HTTP scheme causes `GET /api/health` to return HTTP `503`. Sending a `synthesize` command to WebSocket `/api/v3/motion/stream` without configured motion checkpoints returns `{"type": "error", "code": "v3_model_unavailable", "message": "OpenDeaf Motion checkpoints are unavailable."}` and closes the socket while document endpoints remain available.
