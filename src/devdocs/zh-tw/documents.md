## 處理管線與輸出範圍

[`doc_api.py`](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/services/bridge/opendeaf_bridge/doc_api.py) 的文件端點會把輸入送入 `opendeaf_doc_translator` 合規管線。每個請求依序經過授權防火牆檢查、結構化匯入、[`SourceLedger`](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/packages/doc_translator/opendeaf_doc_translator/ledger.py) 語意抽取、[`TwoTierRouter`](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/packages/doc_translator/opendeaf_doc_translator/router.py) 路由、V1 至 V6 驗證及 [`HighStakesAbstentionGate`](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/packages/doc_translator/opendeaf_doc_translator/verifier.py) 閘門評估。

這些 HTTP 端點回傳結構化 JSON 子句規劃、精確有理數數值紀錄、驗證報告，以及可供 `/api/v3/motion/stream` 使用的選用 `stream_payload` 交接物件。連續 3D 虛擬人動作影格需由獨立的動作模型執行期合成，自動化規則檢查亦屬軟體驗證資訊（`"human_or_deaf_validation": false`）。

## 透過 HTTP 翻譯文字

於連接埠 `8731` 啟動本機橋接伺服器後，向 `POST /api/v3/doc/translate` 傳送 JSON 請求。`format` 欄位支援 `txt`、`md`、`html` 或 `auto`。`domain` 欄位支援 `general`、`civic`、`civic_gov`、`medical`、`legal` 或 `news`。

```sh
curl -s -X POST http://127.0.0.1:8731/api/v3/doc/translate \
  -H "Content-Type: application/json" \
  -d '{"text":"長者醫療券每年金額為 HK$2,000；如尚未登記，切勿提交重複申請。","format":"txt","sign_language":"hksl","domain":"civic_gov"}'
```

在未設定 `OPENDEAF_PRO35_ENDPOINT` 的情況下，橋接伺服器會以 `verified_deterministic_fallback` 模式執行 Tier 2，並回傳 HTTP `200`、經檢查的子句陣列與 `stream_payload` 物件。

> **文字檢查通過後，動作服務仍可拒絕播放。** 本例的 `frames_emitted_allowed` 為 `true`，但預設 WebSocket 服務會對這個高風險 `stream_payload` 傳回 `safety_blocked`。請保留原文並停止播放。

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

## 上載 Markdown 檔案與個人資料遮蔽

`POST /api/v3/doc/upload` 支援以 multipart 表單上載 `txt`、`md`、`html`、`docx`、`pdf`、`srt` 與 `vtt` 檔案。建立一個包含公共熱線（`1823`）及虛構個人電話號碼（`9123-4567`）的 Markdown 測試檔案。

```markdown
# 長者醫療券須知

- 每年金額為 HK$2,000，唔使親身排隊。
- 查詢請致電 1823，切勿向他人透露個人電話 9123-4567。
```

將上例儲存為目前目錄下的 `notice.md`，再使用 `curl` 上載。

```sh
curl -s -X POST http://127.0.0.1:8731/api/v3/doc/upload \
  -F "file=@./notice.md;type=text/markdown" \
  -F "sign_language=hksl" \
  -F "domain=civic_gov"
```

回應包含三個區塊及一個已識別的電話號碼。`redacted_excerpt`、`clauses[].text` 及 `clauses[].stream_payload.text` 會保留 `1823`，並將範例電話號碼改為 `[HK_PHONE]`。

> **請保護整份回應。** `quantities[].surface` 及 `clauses[].quantities[].surface` 仍可包含完整號碼。`clauses[].gloss_tokens` 亦可能顯示各個數字。請勿將整份 JSON 寫入日誌或轉發。

## 讀取有文字層的 PDF

在 Bridge 的環境執行 `python -m pip install pypdf` 並重新啟動服務。請準備一份可選取文字、不含敏感資訊的短文件，命名為 `notice.pdf`。

```sh
curl -fsS http://127.0.0.1:8731/api/v3/doc/upload \
  -F 'file=@./notice.pdf;type=application/pdf' \
  -F 'pdf_backend=pypdf' -F 'sign_language=hksl'
```

檢查 `block_count` 和 `redacted_excerpt`，確認文字是否正確擷取。若是圖像掃描檔，請先在 `/api/v3/multimodal/capabilities` 查閱可用的 OCR 功能。

## 驗證失敗與中止輸出機制

當 V1 至 V6 檢查偵測到衝突時，安全閘門會採故障關閉策略並阻斷下游動作指令。傳送一段中英文金額不一致的雙語通知（`HK$500` 與 `HK$800`）。

```sh
curl -s -X POST http://127.0.0.1:8731/api/v3/doc/translate \
  -H "Content-Type: application/json" \
  -d '{"text":"申請人必須繳交 HK$500。\n\nApplicants must pay HK$800.","format":"txt","sign_language":"hksl","domain":"civic_gov"}'
```

橋接伺服器會回傳 HTTP `200`，其中 `verification.passed` 為 `false`、違規代碼為 `V6_SECTION_10B_CONFLICT`、`abstain` 為 `true`、`gate_action` 為 `"abstain_to_human"`、`frames_emitted_allowed` 為 `false`，且每個子句的 `stream_payload` 皆為 `null`。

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

## HTTP 錯誤代碼與上載限制

無效請求或遭授權防火牆封鎖的匯入後端會回傳明確的 HTTP 狀態碼，規則實作於 [`doc_api.py`](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/services/bridge/opendeaf_bridge/doc_api.py) 與 [`firewall.py`](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/packages/doc_translator/opendeaf_doc_translator/ingest/firewall.py)。

| 狀態碼 | 觸發原因 |
| --- | --- |
| `400` | 不支援的副檔名、MIME 類型不符、損毀的 DOCX 或 PDF 內容，或指定遭封鎖的 `pdf_backend`（例如 `pymupdf`、`mineru`） |
| `413` | 上載檔案超過 10 MiB、DOCX 解壓後超過限制，或擷取的文字過長 |
| `422` | `/api/v3/doc/translate` 的 `text` 為空、只含空白、超過 1,000,000 個字元，或 JSON 欄位無效 |
| `502` | 已設定的選用 OCR、VLM 或 ASR 後端回傳無效回應 |
| `503` | 請求所需的選用多媒體或 OCR 後端尚未安裝，或受本機迴環私隱策略封鎖 |
