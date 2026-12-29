## Connect to a bridge

Use `ws://127.0.0.1:8731/api/v3/motion/stream` on a running local bridge. Keep the default listener on loopback. The public implementation accepts the upgrade without authentication. For private remote deployments, use an authenticated gateway with `wss://` and enforce allowed browser origins there. This source defines the local protocol. Hosted access depends on the operator. [Connection handler](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/services/bridge/opendeaf_bridge/main.py#L1214-L1285)

1. Query `GET /api/v3/status` for `capabilities`, `available_samples`, `model_state`, `can_synthesize` and `v3_model_ready`. Status never loads a checkpoint. `configured_cold` means a load can be attempted on demand.
2. Within 10 seconds of connecting, send one JSON text object of at most 16,384 characters. Use `{"type":"sample","name":"diag_thumb_index_pinch"}` for built-in diagnostic motion without checkpoints. Use `{"type":"synthesize","text":"你好","sign_language":"hksl"}` for eligible input on a configured model. Open a new connection for each request.
3. Set `chunk_size` to a frame count from 1 to 65,535 (default 6). Optional `first_chunk_frames` and `steady_chunk_frames` override the corresponding sizes. Request `"capabilities":["provenance_v1"]` to receive provenance. Query status before opting into other advertised extensions. [Command fields](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/services/bridge/opendeaf_bridge/main.py#L684-L738) · [Status and samples](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/services/bridge/opendeaf_bridge/motion_v3_runtime.py#L683-L728)

A document payload can include `civic_receipt_v1` even though this release omits it from the advertised capabilities. Treat `safety_blocked` as final. A successful document response alone cannot authorize playback.

## Read the stream

Expect a JSON `start` with the stream UUID, rig ID and hash, 30 fps and `t0_us`. Applicable `provenance` and `loci` snapshots precede chunks that reference their metadata revision. Each binary WebSocket message is one OD3M chunk. Validate stream identity and revisions, track contiguous absolute frame indices and use the final flag to determine the exclusive end at `first_frame_index + frame_count`. The time of absolute frame `i` is `t0_us + floor(i * 1_000_000 / 30)` microseconds. A socket close alone cannot establish completion. [Wire ordering and timing](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/packages/pose/spec/motion-v3/wire.md#envelope-ordering-historical-revisions-gaps-and-exclusive-final-end)

Treat JSON `error` controls as failures. Typical codes include `invalid_request`, `sample_not_found`, `v3_model_unavailable`, `v3_model_busy` and `safety_blocked`. Honor safety blocks and civic `abstain` controls by keeping the original text available and offering human interpretation. Sample fallback is opt-in and has restricted eligibility. If enabled, request provenance and label any `sample_fallback` as sample motion. [Civic gate](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/services/bridge/opendeaf_bridge/main.py#L1127-L1166) · [Fallback and errors](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/services/bridge/opendeaf_bridge/main.py#L1203-L1274)

## Inspect a diagnostic stream

Run this in a local HTTP page's developer console with the bridge running, or as a script in Node.js 22 or newer. The example reads chunk headers for inspection. Use the full wire checks before rendering.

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
