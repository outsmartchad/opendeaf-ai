## 安裝並啟動橋接伺服器

[`services/bridge`](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/services/bridge/README.md) 內的本機橋接服務是一個 FastAPI 應用程式，入口定義於 [`opendeaf_bridge/main.py`](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/services/bridge/opendeaf_bridge/main.py)。預設啟動毋須任何 API 金鑰、雲端帳戶或模型權重。

從 [`pyproject.toml`](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/pyproject.toml) 安裝含 `bridge` 額外依賴的根套件，並於本機迴環位址啟動 Uvicorn。

```sh
git clone https://github.com/OpenDeaf/opendeaf.git
cd opendeaf
git checkout --detach bea8d48cef752f70f6f0f5641aa316f49dbd4d70
python3 -m venv .venv
source .venv/bin/activate
pip install -e ".[bridge]"
python -m uvicorn opendeaf_bridge.main:app --host 127.0.0.1 --port 8731
```

## 健康檢查與能力端點

查詢唯讀健康與狀態端點，確認伺服器已正常啟動並檢視啟用中的後端狀態。

```sh
curl -s http://127.0.0.1:8731/api/health
curl -s http://127.0.0.1:8731/api/v3/doc/health
curl -s http://127.0.0.1:8731/api/v3/status
```

`GET /api/health`（同時對應別名 `GET /health`）會回報後備模式與神經執行期狀態。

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

`GET /api/v3/doc/health` 會確認 [`doc_api.py`](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/services/bridge/opendeaf_bridge/doc_api.py) 的合規文件處理管線狀態。

```json
{
  "status": "ok",
  "package": "opendeaf_doc_translator",
  "supported_formats": ["txt", "md", "html", "docx", "pdf"],
  "license_firewall": "apache-2.0-clean-room"
}
```

`GET /api/v3/status` 會以唯讀方式檢查 [`MotionV3Runtime`](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/services/bridge/opendeaf_bridge/motion_v3_runtime.py)，過程中不會觸發檢查點載入。未設定動作權重時，`v3_model_ready` 與 `can_synthesize` 均為 `false`，同時內置的診斷 `.od3m` 樣本仍會列於 `available_samples`。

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

另外兩個檢查端點會在不探測遠端主機的前提下回報路由資訊及本機多媒體依賴。呼叫 `GET /api/v3/doc/tiers` 可查看文件規劃層級設定，呼叫 `GET /api/v3/multimodal/capabilities` 可檢視已偵測到的 OCR、PDF 與 ASR 工具狀態。

## 選用後端設定

透過環境變數可接駁選用的本機推理伺服器或模型檢查點。

| 環境變數 | 用途 |
| --- | --- |
| `OPENDEAF_CORS_ORIGINS` | 逗號分隔的瀏覽器來源清單（預設為 `http://localhost:5173` 及 `http://127.0.0.1:5173`，忽略萬用字元 `*`） |
| `OPENDEAF_LLM_BASE_URL` | 供 `/api/plan-sign` 與 `/api/chat` 呼叫的 `ollama` 或 `openai-compatible` 伺服器基礎網址 |
| `OPENDEAF_LLM_BACKEND` | 明確指定 LLM 介面類型（`ollama` 或 `openai-compatible`） |
| `OPENDEAF_LLM_MODEL` | 傳送至已設定 LLM 伺服器的模型名稱（預設為 `qwen3:8b`） |
| `OPENDEAF_ASR_BASE_URL` | 供 `/api/asr` 使用的 `sensevoice`、`whisper.cpp` 或 `openai-compatible` 語音辨識伺服器網址 |
| `OPENDEAF_PRO35_ENDPOINT` | 選用的 Tier 2 端點，例如以 [`pro35_server.py`](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/services/bridge/opendeaf_bridge/pro35_server.py) 啟動的 `/v1/status6` 伺服器 |
| `OPENDEAF_V3_UNIFIED_MODEL` | 供 `/api/v3/motion/stream` 載入的本機統一動作檢查點目錄（亦可改設 `OPENDEAF_V3_VAE_CKPT` 配合 `OPENDEAF_V3_CFM_CKPT`） |
| `OPENDEAF_ASR_ENDPOINT`, `OPENDEAF_VLM_ENDPOINT` | `/api/v3/multimodal/translate` 使用的語音與視覺端點 |
| `OPENDEAF_REDACT_REMOTE_PII` | 預設為 `1`，在部分文字流程遮蔽已索引的個人資料，並將上述兩個多媒體端點限制在本機。 |

## 私隱預設值與失敗模式

**錄音可能傳送至外部。** [`/api/asr`](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/services/bridge/opendeaf_bridge/main.py#L365-L391) 會將錄音傳送至 `OPENDEAF_ASR_BASE_URL`。[`media_backends.py`](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/packages/doc_translator/opendeaf_doc_translator/media_backends.py#L32-L54) 的本機限制只適用於另外兩個多媒體端點。如需本機處理，請將語音服務綁定至本機迴環位址，並在傳送錄音前核實網址。

設定錯誤會直接於健康檢查與串流回應中呈現。若將 `OPENDEAF_LLM_BASE_URL` 或 `OPENDEAF_ASR_BASE_URL` 設為非 HTTP 協定，`GET /api/health` 會回傳 HTTP `503`。在未設定動作檢查點時向 WebSocket `/api/v3/motion/stream` 發出 `synthesize` 指令，伺服器會回傳 `{"type": "error", "code": "v3_model_unavailable", "message": "OpenDeaf Motion checkpoints are unavailable."}` 並關閉連線，同時文件翻譯端點保持可用。
