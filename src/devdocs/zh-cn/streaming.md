## 连接 Bridge

本地 Bridge 启动后，连接 `ws://127.0.0.1:8731/api/v3/motion/stream`。请让默认服务仅监听本地回环接口。公开版本接受 WebSocket 升级请求时无需认证。私有远程部署应使用带认证的 `wss://` 网关，并在网关限制浏览器来源。公开源码定义本地协议。托管部署的访问权限由运营方提供。[连接处理程序](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/services/bridge/opendeaf_bridge/main.py#L1214-L1285)

1. 查询 `GET /api/v3/status`，读取 `capabilities`、`available_samples`、`model_state`、`can_synthesize` 和 `v3_model_ready`。此查询无需加载权重。`configured_cold` 表示可尝试按需加载。
2. 在连接后的 10 秒内发送一个最多 16,384 字符的 JSON 文本对象。使用 `{"type":"sample","name":"diag_thumb_index_pinch"}` 播放内置诊断动作，无需模型权重。模型配置完成后，可用 `{"type":"synthesize","text":"你好","sign_language":"hksl"}` 为符合条件的输入生成动作。每个请求使用新的连接。
3. `chunk_size` 可设为每个数据块 1 至 65,535 帧（默认为 6）。可用 `first_chunk_frames` 和 `steady_chunk_frames` 分别配置首个及后续数据块的大小。加入 `"capabilities":["provenance_v1"]` 可获取来源信息。启用其他扩展前，先查询服务器公布的状态。[命令字段](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/services/bridge/opendeaf_bridge/main.py#L684-L738) · [状态和样本](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/services/bridge/opendeaf_bridge/motion_v3_runtime.py#L683-L728)

即使本版公布的功能没有列出 `civic_receipt_v1`，文档服务仍可能返回这个标记。收到 `safety_blocked` 必须停止。文档处理成功并不代表可以播放。

## 读取数据流

JSON `start` 包含流 UUID、骨架 ID 和哈希值、30 fps 以及 `t0_us`。如果有 `provenance` 和 `loci` 快照，它们会先于引用其元数据版本的数据块送达。每条 WebSocket 二进制消息包含一个 OD3M 数据块。验证流标识和元数据版本，追踪连续的绝对帧索引，并用结束标志确定不计入流的结束索引 `first_frame_index + frame_count`。绝对索引为 `i` 的帧，其时间为 `t0_us + floor(i * 1_000_000 / 30)` 微秒。仅凭连接关闭无法确认完整接收。[传输顺序和时间](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/packages/pose/spec/motion-v3/wire.md#envelope-ordering-historical-revisions-gaps-and-exclusive-final-end)

JSON `error` 控制消息表示请求失败。常见错误码包括 `invalid_request`、`sample_not_found`、`v3_model_unavailable`、`v3_model_busy` 和 `safety_blocked`。遇到安全拦截或公共事务验证的 `abstain` 控制消息时，请保留原文并提供人工手语翻译选项。切换到备用样本需要主动启用，并受资格限制。启用时应请求来源信息，将标记为 `sample_fallback` 的动作明确标为样本。[公共事务验证](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/services/bridge/opendeaf_bridge/main.py#L1127-L1166) · [备用样本和错误](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/services/bridge/opendeaf_bridge/main.py#L1203-L1274)

## 查看诊断流

启动 Bridge 后，在本地 HTTP 页面的开发者控制台执行以下代码，或使用 Node.js 22 或更高版本运行。示例读取数据块头以供查看。渲染动画前，请按协议执行完整验证。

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
