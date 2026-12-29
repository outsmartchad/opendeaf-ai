## 連接 Bridge

本機 Bridge 啟動後，連接 `ws://127.0.0.1:8731/api/v3/motion/stream`。請讓預設服務只監聽本機迴環介面。公開版本接受 WebSocket 升級請求時毋須驗證。私有遠端部署應使用具備驗證的 `wss://` 閘道，並在閘道限制瀏覽器的來源。公開原始碼定義本機協議。託管部署的存取權由營運方提供。[連線處理程式](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/services/bridge/opendeaf_bridge/main.py#L1214-L1285)

1. 查詢 `GET /api/v3/status`，讀取 `capabilities`、`available_samples`、`model_state`、`can_synthesize` 和 `v3_model_ready`。此查詢無須載入權重。`configured_cold` 表示有需要時可嘗試載入。
2. 在連線後 10 秒內，發送一個最多 16,384 字元的 JSON 文字物件。使用 `{"type":"sample","name":"diag_thumb_index_pinch"}` 播放內置診斷動作，毋須模型權重。模型設定完成後，可用 `{"type":"synthesize","text":"你好","sign_language":"hksl"}` 為符合條件的輸入生成動作。每項請求使用新的連線。
3. `chunk_size` 可設為每個資料塊 1 至 65,535 幀（預設為 6）。可用 `first_chunk_frames` 和 `steady_chunk_frames` 分別設定首個及後續資料塊的大小。加入 `"capabilities":["provenance_v1"]` 可取得來源資料。啟用其他擴充功能前，先查詢伺服器公布的狀態。[指令欄位](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/services/bridge/opendeaf_bridge/main.py#L684-L738) · [狀態及樣本](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/services/bridge/opendeaf_bridge/motion_v3_runtime.py#L683-L728)

即使本版公佈的功能沒有列出 `civic_receipt_v1`，文件服務仍可能回傳這個標記。收到 `safety_blocked` 必須停止。文件處理成功並不代表可以播放。

## 讀取串流

JSON `start` 包含串流 UUID、骨架 ID 及雜湊值、30 fps 和 `t0_us`。適用的 `provenance` 和 `loci` 快照會先於引用其元資料版本的資料塊送達。每條 WebSocket 二進制訊息包含一個 OD3M 資料塊。驗證串流識別資料和元資料版本，追蹤連續的絕對幀索引，並用結束旗標找出不計入串流的結束索引 `first_frame_index + frame_count`。絕對索引為 `i` 的幀，其時間為 `t0_us + floor(i * 1_000_000 / 30)` 微秒。連線關閉本身不足以確認完整接收。[傳輸次序及時間](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/packages/pose/spec/motion-v3/wire.md#envelope-ordering-historical-revisions-gaps-and-exclusive-final-end)

JSON `error` 控制訊息表示請求失敗。常見錯誤碼包括 `invalid_request`、`sample_not_found`、`v3_model_unavailable`、`v3_model_busy` 和 `safety_blocked`。遇到安全攔截或公共事務驗證的 `abstain` 控制訊息時，保留原文並提供真人傳譯選項。改用備用樣本需要主動啟用，且受資格限制。啟用時應要求來源資料，將標記為 `sample_fallback` 的動作清楚標示為樣本。[公共事務驗證](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/services/bridge/opendeaf_bridge/main.py#L1127-L1166) · [備用樣本及錯誤](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/services/bridge/opendeaf_bridge/main.py#L1203-L1274)

## 檢視診斷串流

啟動 Bridge 後，在本機 HTTP 頁面的開發者主控台執行以下程式碼，或以 Node.js 22 或更新版本執行。範例讀取資料塊標頭供檢視。顯示動畫前，請按協議進行完整驗證。

```javascript
const ws = new WebSocket("ws://127.0.0.1:8731/api/v3/motion/stream");
ws.binaryType = "arraybuffer";
let sawFinal = false;

ws.addEventListener("open", () => {
  ws.send(JSON.stringify({
    type: "sample",
    name: "diag_thumb_index_pinch",
    capabilities: ["provenance_v1"],
  }));
});

ws.addEventListener("message", ({ data }) => {
  if (typeof data === "string") {
    const control = JSON.parse(data);
    if (control.type === "error" || control.type === "abstain") {
      console.error(control);
    } else {
      console.log(control);
    }
    return;
  }

  const header = new DataView(data);
  if (header.byteLength < 40 || header.getUint32(0) !== 0x4f44334d) {
    console.error("Invalid OD3M header");
    ws.close();
    return;
  }

  const first = header.getUint32(24, true);
  const count = header.getUint16(28, true);
  sawFinal = (header.getUint16(6, true) & 1) !== 0;
  console.log({ first, count, final: sawFinal });
});

ws.addEventListener("error", () => console.error("WebSocket failed"));
ws.addEventListener("close", () => {
  if (!sawFinal) console.error("Stream closed before the final chunk");
});
```
