## 載入文件

[llms.txt](https://opendeaf.ai/zh-tw/docs/llms.txt) 是本地語言版本的頁面索引。[llms-full.txt](https://opendeaf.ai/zh-tw/docs/llms-full.txt) 包含全部指南。每頁亦可按「複製本頁」取得 Markdown。建立 HTTP 用戶端時，可使用 [OpenAPI 快照](https://opendeaf.ai/docs/openapi.json)，或從正在執行的 Bridge 取得 `/openapi.json`，以配合已安裝的版本。WebSocket 另有傳輸規格。

```sh
curl -fsSL https://opendeaf.ai/zh-tw/docs/llms.txt
curl -fsSL https://opendeaf.ai/zh-tw/docs/rest-api.md
```

## 嘗試整合任務

將以下提示詞連同 REST 及文件指南交給編程助手。

```text
為本機 127.0.0.1:8731 的 OpenDeaf Bridge 編寫 Python 用戶端。
只用標準程式庫。先檢查 /api/v3/doc/health。
將簡短測試通告傳送至 /api/v3/doc/translate，然後列印各分句狀態。
若缺少必要欄位、驗證失敗、abstain 為真，或 frames_emitted_allowed 為假，
請傳回原文並停止。測試金額一致及金額矛盾的雙語通告。
不可將文字傳送至外部服務。
```

## 核對建議的程式碼

使用虛構的文字在本機測試，並對照公開的原始碼核對匯入的套件。Bridge 提供 HTTP API。這些範例無需託管的 MCP 伺服器或 `@opendeaf/sdk` 套件。
