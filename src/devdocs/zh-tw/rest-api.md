## 在本機執行 Bridge

使用 Python 3.11 或更新版本。在已啟用的虛擬環境中，於 OpenDeaf 公開原始碼的根目錄執行以下指令。Bridge 接受本機請求時毋須 API 金鑰。`OPENDEAF_LLM_API_KEY` 和 `OPENDEAF_ASR_API_KEY` 是連接選用後端的憑證。請讓服務只監聽本機迴環介面。私有遠端部署應由閘道處理驗證和 TLS。託管部署的網址和存取條件由營運方提供。[Bridge 設定](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/services/bridge/README.md#quickstart) · [應用程式設定及憑證](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/services/bridge/opendeaf_bridge/main.py#L74-L88)

```sh
python -m pip install -e '.[bridge]'
python -m uvicorn opendeaf_bridge.main:app --host 127.0.0.1 --port 8731
```

## 端點

| 方法及路徑 | 請求 | 回應 |
| --- | --- | --- |
| `GET /api/health` | 無請求主體 | `status` 及已設定的 LLM、ASR 和神經網絡後端 |
| `GET /api/v3/status` | 無請求主體 | 動作骨架、協議功能、樣本和模型狀態。查詢無須載入模型權重。 |
| `GET /api/v3/samples` | 無請求主體 | `samples` 清單，每項包含 `name` 和 `size_bytes` |
| `GET /api/v3/samples/{name}` | 清單上的樣本名稱 | `application/octet-stream` 格式的 OD3M 二進制資料。在網址末端加上 `/provenance` 可取得 JSON 來源資料。 |
| `POST /api/plan-sign` | JSON `text`，可選 `sign_language`、`spoken_language`、`written_script` | 字幕、手語詞標序列、非手部標記和配對到的片語 ID |
| `POST /api/chat` | 手語規劃欄位及 `confirmed_by_signer: true` | 標明由 AI 提供的回覆及 `suggested_sign_plan` |
| `POST /api/asr` | Multipart `file`，可選 `language`（預設為 `yue`） | `status`、`backend` 和語音轉錄 `text`。未設定 ASR 後端時，狀態為 `unconfigured`。 |
| `POST /api/v3/doc/translate` | JSON `text`，可選 `format`（`auto`、`txt`、`md`、`html`）、`sign_language`（預設為 `hksl`）和 `civic_strict` | 分句規劃、規劃層級、驗證報告及拒絕輸出的欄位 |
| `POST /api/v3/doc/upload` | Multipart `file`，上限為 10 MiB，可附加 `sign_language` 等表單欄位 | TXT、Markdown、HTML、DOCX 和 PDF 回傳文件結果。SRT 和 VTT 回傳帶時間碼的分段。 |
| `POST /api/v3/multimodal/translate` | Multipart `file`，表單欄位與文件上載相同 | 文件結果或帶時間碼的分段。用 `GET /api/v3/multimodal/capabilities` 查詢已安裝的 OCR 和媒體後端。 |

在 `http://127.0.0.1:8731/docs` 或 `/openapi.json` 查閱請求結構，包括 `/api/v3/civic/verify` 及選用的 `/api/neural-slg` 和 `/api/neural-slt` 端點。`/api/v3/doc/health` 列出格式，`/api/v3/doc/tiers` 顯示規劃層級的路由設定。文件結果以 JSON 規劃回傳。顯示動畫或請求動作前，請檢查 `abstain` 和 `frames_emitted_allowed`。[Bridge 路由](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/services/bridge/opendeaf_bridge/main.py) · [文件路由及結果欄位](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/services/bridge/opendeaf_bridge/doc_api.py#L731-L947)

## 範例及錯誤

```sh
curl -fsS http://127.0.0.1:8731/api/v3/doc/translate \
  -H 'Content-Type: application/json' \
  -d '{"text":"你好","format":"txt","sign_language":"hksl"}'
```

| 狀態碼 | 範例 |
| --- | --- |
| `400` | 手語使用者未確認聊天訊息，回傳 `{"detail":"Signer confirmation is required."}` |
| `404` | 找不到樣本，回傳 `{"detail":"OD3M sample not found."}` |
| `413` | 上載檔案超過端點的大小上限 |
| `422` | 缺少必填欄位，例如文件翻譯缺少 `text`。請查閱 `detail` 陣列。 |
| `502` / `503` | 上游服務失敗或後端未能使用。請查閱 `detail` 及部署的可用功能。 |
