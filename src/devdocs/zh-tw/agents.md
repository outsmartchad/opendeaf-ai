## 搜尋及複製資料來源

按 **⌘ K** 或 **Ctrl K**，輸入問題，再以方向鍵選取段落。「複製給 AI」會將問題、所選文字及來源連結複製到剪貼簿。貼到編程助手前，請先核對內容。

如瀏覽器已有可用的本機模型，搜尋欄會顯示「使用本機 AI 搜尋」。按下後，模型會根據標題推薦段落。你亦可隨時使用關鍵字搜尋。兩種方式均在本機處理問題。

## 載入文件

[llms.txt](https://docs.opendeaf.ai/zh-tw/llms.txt) 是本地語言版本的頁面索引。[llms-full.txt](https://docs.opendeaf.ai/zh-tw/llms-full.txt) 包含全部指南。每頁亦可按「複製本頁」取得 Markdown。建立 HTTP 用戶端時，可使用 [OpenAPI 快照](https://docs.opendeaf.ai/openapi.json)，或從正在執行的 Bridge 取得 `/openapi.json`，以配合已安裝的版本。WebSocket 另有傳輸規格。

```sh
curl -fsSL https://docs.opendeaf.ai/zh-tw/llms.txt
curl -fsSL https://docs.opendeaf.ai/zh-tw/rest-api.md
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
