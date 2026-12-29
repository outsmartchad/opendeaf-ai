## Run the bridge locally

Use Python 3.11 or newer. From the root of a public OpenDeaf checkout, run the following in an activated virtual environment. The bridge accepts local requests without an API key. `OPENDEAF_LLM_API_KEY` and `OPENDEAF_ASR_API_KEY` are outbound credentials for optional backends. Keep the listener on loopback. For a private remote deployment, enforce authentication and TLS at your gateway. Obtain the URL and access terms for any hosted deployment from its operator. [Bridge setup](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/services/bridge/README.md#quickstart) · [App setup and credentials](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/services/bridge/opendeaf_bridge/main.py#L74-L88)

```sh
python -m pip install -e '.[bridge]'
python -m uvicorn opendeaf_bridge.main:app --host 127.0.0.1 --port 8731
```

## Routes

| Method and path | Request | Response |
| --- | --- | --- |
| `GET /api/health` | No body | `status` and configured LLM, ASR and neural backends |
| `GET /api/v3/status` | No body | Motion rig, protocol capabilities, samples and model state. The check reads state without loading checkpoints. |
| `GET /api/v3/samples` | No body | `samples` with `name` and `size_bytes` |
| `GET /api/v3/samples/{name}` | Sample name from the list | OD3M bytes as `application/octet-stream`. Append `/provenance` to the URL for JSON provenance. |
| `POST /api/plan-sign` | JSON `text` and optional `sign_language`, `spoken_language`, `written_script` | Caption, gloss sequence, non-manual marker tags and matched phrase IDs |
| `POST /api/chat` | Same fields as sign planning plus `confirmed_by_signer: true` | Labeled AI reply and `suggested_sign_plan` |
| `POST /api/asr` | Multipart `file` and optional `language` (default `yue`) | `status`, `backend` and transcript `text`. Without an ASR backend, status is `unconfigured`. |
| `POST /api/v3/doc/translate` | JSON `text` with optional `format` (`auto`, `txt`, `md`, `html`), `sign_language` (default `hksl`) and `civic_strict` | Clause plans, tier, verification report and abstention fields |
| `POST /api/v3/doc/upload` | Multipart `file` up to 10 MiB, plus optional form fields such as `sign_language` | Document result for TXT, Markdown, HTML, DOCX or PDF. SRT and VTT return timed segments. |
| `POST /api/v3/multimodal/translate` | Multipart `file` and the same form fields as document upload | Document result or timed segments. Check `GET /api/v3/multimodal/capabilities` for installed OCR and media backends. |

Open `http://127.0.0.1:8731/docs` or fetch `/openapi.json` for request schemas, `/api/v3/civic/verify` and the optional `/api/neural-slg` and `/api/neural-slt` routes. `/api/v3/doc/health` reports formats and `/api/v3/doc/tiers` reports planner routing. Document results are JSON plans. Check `abstain` and `frames_emitted_allowed` before rendering or requesting motion. [Bridge routes](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/services/bridge/opendeaf_bridge/main.py) · [Document routes and result fields](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/services/bridge/opendeaf_bridge/doc_api.py#L731-L947)

## Example and errors

```sh
curl -fsS http://127.0.0.1:8731/api/v3/doc/translate \
  -H 'Content-Type: application/json' \
  -d '{"text":"你好","format":"txt","sign_language":"hksl"}'
```

| Status | Example |
| --- | --- |
| `400` | `{"detail":"Signer confirmation is required."}` from chat without confirmation |
| `404` | `{"detail":"OD3M sample not found."}` for an unknown sample |
| `413` | Upload exceeds the route's byte limit |
| `422` | Missing required field, such as `text` for document translation. Inspect the `detail` array. |
| `502` / `503` | Upstream failure or unavailable backend. Inspect `detail` and check the instance's capabilities. |
