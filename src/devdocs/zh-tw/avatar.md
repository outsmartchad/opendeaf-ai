## 從文字到 3D 手語虛擬人流程

OpenDeaf 將語意規劃與連續 30 Hz 的 3D 動作解耦，統一透過 `opendeaf.vrm55.v1` 骨骼規範與 `opendeaf.motion.v3` 封包傳輸（傳輸結構請參閱 REST、WebSocket 與 OD3M 參考文件）。

| 階段 | 公開原始碼 | 職責 |
| --- | --- | --- |
| 語意規劃器 | [`router.py`](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/packages/doc_translator/opendeaf_doc_translator/router.py)、[`OfflinePlannerBridge.swift`](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/apps/ios/OpenDeaf/Core/OfflinePlannerBridge.swift) | 切分子句、判定六態語意（`ASSERTED` 至 `NOT_REQUIRED`）、設定香港手語非手部標記（否定句不使用搖頭），並產生 128 維話語狀態向量。 |
| Flow Matching 動作頭 | [`cfm.py`](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/models/opendeaf-motion/opendeaf_motion/cfm.py) | 依文字嵌入、目標時長與話語狀態積分 112 維連續潛在軌跡。若本機已載入潛在詞庫，[`OfflineMotionSynthesizer.swift`](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/apps/ios/OpenDeaf/Core/OfflineMotionSynthesizer.swift) 會直接拼接預存 112 維片段並略過 CFM。 |
| Motion VAE 解碼器 | [`vae.py`](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/models/opendeaf-motion/opendeaf_motion/vae.py) | 將分部解耦的 112 維連續潛在向量（4 組或 6 組，無向量量化）解碼為 `root_xyz`、55 骨骼局部 `rot6d` 增量與 52 組 ARKit 臉部權重。 |

## 於自訂 VRM 渲染器消費動作資料

公開儲存庫提供 Three.js（[`vrm.ts`](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/apps/family-chat/src/avatar/vrm.ts)）與 RealityKit（[`VRMAvatarStageView.swift`](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/apps/ios/OpenDeaf/Avatar3D/VRMAvatarStageView.swift)）兩套參考實作。請以 [`decodeMotionChunk`](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/packages/pose/ts/src/motion_v3.ts) 解析 OD3M 二進位封包。於 Three.js 中，`bindVrm` 會封裝 `buildMotionV3Retargeter`，關閉正規化骨骼覆寫（`autoUpdateHumanBones = false`），以綁定姿態共軛（`preQuat * delta * postQuat`）驅動原始 glTF 骨骼並套用 ARKit 臉部權重。

```ts
import { decodeMotionChunk, MOTION_FPS } from "@opendeaf/pose";
import { bindVrm, interpolateMotionV3Frame } from "./vrm.js";

const chunk = decodeMotionChunk(new Uint8Array(od3mBuffer));
const avatar = bindVrm(vrm);
scene.add(avatar.group);

function renderAt(timeSec: number, dtSec: number) {
  const pos = Math.min(chunk.frames.length - 1, Math.max(0, timeSec * MOTION_FPS));
  const i = Math.floor(pos);
  const frame = interpolateMotionV3Frame(
    chunk.frames[i],
    chunk.frames[Math.min(i + 1, chunk.frames.length - 1)],
    pos - i,
  );
  avatar.updateMotionV3(frame, dtSec);
}
```

除錯自訂渲染器時，請依序使用 [`packages/pose/spec/motion-v3/golden/`](https://github.com/OpenDeaf/opendeaf/tree/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/packages/pose/spec/motion-v3/golden) 的標準診斷檔案。先以 `diag_open_hands.od3m` 檢查綁定朝向，再用 `diag_index_pip_100deg.od3m` 驗證指節彎曲，最後以 `diag_palm_turnover_fixed_elbow.od3m` 確認前臂旋轉分配。

## 缺少元件與僅供研究之程式碼

- `@opendeaf/pose` 與 `@opendeaf/avatar` 尚未發佈為公開 npm 套件，在儲存庫中僅作為 [`vite.config.ts`](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/apps/family-chat/vite.config.ts) 內的本機別名使用。
- 儲存庫未隨附 VRM 網格或模型權重。[`motion_v3_runtime.py`](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/services/bridge/opendeaf_bridge/motion_v3_runtime.py) 在未透過 `OPENDEAF_V3_UNIFIED_MODEL` 或 `OPENDEAF_V3_VAE_CKPT` 與 `OPENDEAF_V3_CFM_CKPT` 指定本機權重前，僅能提供標準 OD3M 範例。
- 訓練與蒸餾腳本（[`train_vae.py`](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/models/opendeaf-motion/opendeaf_motion/train_vae.py)、[`train_cfm.py`](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/models/opendeaf-motion/opendeaf_motion/train_cfm.py)、[`distill_shortcut_cfm.py`](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/scripts/distill_shortcut_cfm.py)）、`so3_tangent` CFM 消融模式、[`learned_planner.py`](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/models/opendeaf-motion/opendeaf_motion/learned_planner.py) 與 [`scripts/data_engine/`](https://github.com/OpenDeaf/opendeaf/tree/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/scripts/data_engine) 均屬研究用途程式碼，尚未經過聾人社群驗證。
