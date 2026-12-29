## 从文本到 3D 手语虚拟人流程

OpenDeaf 将语义规划与连续 30 Hz 的 3D 动作解耦，统一通过 `opendeaf.vrm55.v1` 骨骼规范与 `opendeaf.motion.v3` 数据包传输（传输格式请参阅 REST、WebSocket 与 OD3M 参考页面）。

| 阶段 | 公开源码 | 职责 |
| --- | --- | --- |
| 语义规划器 | [`router.py`](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/packages/doc_translator/opendeaf_doc_translator/router.py)、[`OfflinePlannerBridge.swift`](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/apps/ios/OpenDeaf/Core/OfflinePlannerBridge.swift) | 切分子句、判定六态语义（`ASSERTED` 至 `NOT_REQUIRED`）、设置香港手语非手部标记（否定句不使用摇头），并构建 128 维话语状态向量。 |
| Flow Matching 动作头 | [`cfm.py`](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/models/opendeaf-motion/opendeaf_motion/cfm.py) | 基于文本嵌入、目标时长与话语状态积分 112 维连续潜在轨迹。若本地已加载潜在词库，[`OfflineMotionSynthesizer.swift`](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/apps/ios/OpenDeaf/Core/OfflineMotionSynthesizer.swift) 会直接拼接预存 112 维片段并跳过 CFM。 |
| Motion VAE 解码器 | [`vae.py`](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/models/opendeaf-motion/opendeaf_motion/vae.py) | 将分部解耦的 112 维连续潜在向量（4 组或 6 组，无向量量化）解码为 `root_xyz`、55 骨骼局部 `rot6d` 增量与 52 组 ARKit 面部权重。 |

## 在自定义 VRM 渲染器中消费动作数据

公开仓库提供 Three.js（[`vrm.ts`](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/apps/family-chat/src/avatar/vrm.ts)）与 RealityKit（[`VRMAvatarStageView.swift`](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/apps/ios/OpenDeaf/Avatar3D/VRMAvatarStageView.swift)）两套参考实现。请使用 [`decodeMotionChunk`](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/packages/pose/ts/src/motion_v3.ts) 解析 OD3M 二进制包。在 Three.js 中，`bindVrm` 会封装 `buildMotionV3Retargeter`，关闭归一化骨骼覆写（`autoUpdateHumanBones = false`），通过绑定姿态共轭（`preQuat * delta * postQuat`）驱动原始 glTF 骨骼并应用 ARKit 面部权重。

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

调试自定义渲染器时，请按顺序对照 [`packages/pose/spec/motion-v3/golden/`](https://github.com/OpenDeaf/opendeaf/tree/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/packages/pose/spec/motion-v3/golden) 中的标准诊断文件。先用 `diag_open_hands.od3m` 检查绑定朝向，再用 `diag_index_pip_100deg.od3m` 验证指节弯曲，最后用 `diag_palm_turnover_fixed_elbow.od3m` 确认前臂旋转分配。

## 缺失组件与仅限研究的代码

- `@opendeaf/pose` 与 `@opendeaf/avatar` 尚未发布为公开 npm 包，在当前仓库中仅作为 [`vite.config.ts`](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/apps/family-chat/vite.config.ts) 内的本地别名使用。
- 仓库不包含 VRM 网格或模型权重。[`motion_v3_runtime.py`](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/services/bridge/opendeaf_bridge/motion_v3_runtime.py) 在未通过 `OPENDEAF_V3_UNIFIED_MODEL` 或 `OPENDEAF_V3_VAE_CKPT` 与 `OPENDEAF_V3_CFM_CKPT` 指定本地权重前，仅提供标准 OD3M 示例。
- 训练与蒸馏脚本（[`train_vae.py`](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/models/opendeaf-motion/opendeaf_motion/train_vae.py)、[`train_cfm.py`](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/models/opendeaf-motion/opendeaf_motion/train_cfm.py)、[`distill_shortcut_cfm.py`](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/scripts/distill_shortcut_cfm.py)）、`so3_tangent` CFM 消融模式、[`learned_planner.py`](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/models/opendeaf-motion/opendeaf_motion/learned_planner.py) 与 [`scripts/data_engine/`](https://github.com/OpenDeaf/opendeaf/tree/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/scripts/data_engine) 均属于研究代码，不具备聋人社群认证。
