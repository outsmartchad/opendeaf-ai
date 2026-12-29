## Text to Signing Avatar Pipeline

OpenDeaf separates language planning from continuous 30 Hz 3D motion over the `opendeaf.vrm55.v1` rig and `opendeaf.motion.v3` packet format (see the REST, WebSocket, and OD3M reference pages for transport schemas).

| Stage | Public Source | Role |
| --- | --- | --- |
| Semantic planner | [`router.py`](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/packages/doc_translator/opendeaf_doc_translator/router.py), [`OfflinePlannerBridge.swift`](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/apps/ios/OpenDeaf/Core/OfflinePlannerBridge.swift) | Segments clauses, classifies six-way status (`ASSERTED` through `NOT_REQUIRED`), sets HKSL non-manual flags (no headshake for HKSL negation), and builds the 128-D discourse vector. |
| Flow Matching head | [`cfm.py`](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/models/opendeaf-motion/opendeaf_motion/cfm.py) | Integrates continuous 112-D latent trajectories conditioned on text embeddings, duration, and discourse state. When a local latent lexicon bank is loaded, [`OfflineMotionSynthesizer.swift`](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/apps/ios/OpenDeaf/Core/OfflineMotionSynthesizer.swift) stitches stored 112-D clips directly and skips CFM. |
| Motion VAE decoder | [`vae.py`](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/models/opendeaf-motion/opendeaf_motion/vae.py) | Decodes continuous part-factorized 112-D latents (4-group or 6-group, no VQ) into `root_xyz`, 55 local `rot6d` deltas, and 52 ARKit face weights. |

## Consuming Motion in a Custom VRM Renderer

Reference consumers live in Three.js ([`vrm.ts`](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/apps/family-chat/src/avatar/vrm.ts)) and RealityKit ([`VRMAvatarStageView.swift`](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/apps/ios/OpenDeaf/Avatar3D/VRMAvatarStageView.swift)). Decode each OD3M binary payload with [`decodeMotionChunk`](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/packages/pose/ts/src/motion_v3.ts). In Three.js, `bindVrm` wraps `buildMotionV3Retargeter`, sets `autoUpdateHumanBones = false` so normalized bones do not overwrite raw glTF joints, conjugates each delta into bind space (`preQuat * delta * postQuat`), and applies ARKit blendshapes.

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

Debug a custom renderer in order against the golden diagnostic chunks in [`packages/pose/spec/motion-v3/golden/`](https://github.com/OpenDeaf/opendeaf/tree/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/packages/pose/spec/motion-v3/golden). Start with `diag_open_hands.od3m` for bind orientation, then verify finger curl with `diag_index_pip_100deg.od3m`, then check forearm twist split with `diag_palm_turnover_fixed_elbow.od3m`.

## Missing Pieces and Research-Only Code

- `@opendeaf/pose` and `@opendeaf/avatar` are not published npm packages. In this repository they exist only as local Vite aliases in [`vite.config.ts`](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/apps/family-chat/vite.config.ts).
- No VRM meshes or neural checkpoints ship in git. [`motion_v3_runtime.py`](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/services/bridge/opendeaf_bridge/motion_v3_runtime.py) only serves golden OD3M samples until you supply local checkpoints through `OPENDEAF_V3_UNIFIED_MODEL` or `OPENDEAF_V3_VAE_CKPT` and `OPENDEAF_V3_CFM_CKPT`.
- Training and distillation scripts ([`train_vae.py`](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/models/opendeaf-motion/opendeaf_motion/train_vae.py), [`train_cfm.py`](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/models/opendeaf-motion/opendeaf_motion/train_cfm.py), [`distill_shortcut_cfm.py`](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/scripts/distill_shortcut_cfm.py)), the `so3_tangent` CFM ablation mode, [`learned_planner.py`](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/models/opendeaf-motion/opendeaf_motion/learned_planner.py), and [`scripts/data_engine/`](https://github.com/OpenDeaf/opendeaf/tree/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/scripts/data_engine) are research code and carry no Deaf community certification.
