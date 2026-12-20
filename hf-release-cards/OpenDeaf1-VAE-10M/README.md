---
license: other
license_name: apache-2.0-code-with-upstream-dataset-provenance
license_link: https://opendeaf.ai/enterprise/#guardrails
language:
  - yue
  - zh
  - en
pipeline_tag: any-to-any
library_name: coreml
tags:
  - opendeaf
  - sign-language
  - hksl
  - 3d-motion
  - vae
  - codec
  - arkit
  - coreml
  - apple-silicon
model-index:
  - name: OpenDeaf1-VAE-10M
    results:
      - task:
          type: 3d-motion-codec
          name: Apple Silicon CoreML FP32 Exact Geometry Parity (90 Frames)
        dataset:
          name: OpenDeaf CoreML Numerical Parity Verification
          type: opendeaf-coreml-parity
        metrics:
          - name: Root XYZ Max Abs Diff
            type: max_abs_error
            value: 0.000058
          - name: 55-Bone rot6d Max Abs Diff
            type: max_abs_error
            value: 0.0080
          - name: 52 ARKit Blendshapes Max Abs Diff
            type: max_abs_error
            value: 0.00039
          - name: CoreML Decode Latency (90 frames, ms)
            type: latency_ms
            value: 6.17
---

# OpenDeaf1-VAE-10M

**OpenDeaf1-VAE-10M** is a **10M-parameter Part-Factorized 3D Motion Variational Autoencoder (MotionVAE)** that compresses and decodes full expressive sign language kinematics between a continuous **112-D latent space** and **30 FPS 3D character animation**: **55-bone 6D rotations (`rot6d`)** (torso, arms, and full articulated finger chains) plus **52 ARKit facial blendshapes** (`face_weights`) and root trajectory (`root_xyz`).

Exported as `MotionVAEDecode.mlpackage` (**20.5 MB**, CoreML `FLOAT32` exact geometry), it decodes **90 frames (3.0 seconds @ 30 FPS)** in **6.17 ms** on Apple Silicon with **0 NaNs** and exact `(1, 90, 52)` blendshape output.

> **Honest Validation Notice:** `"human_or_deaf_validation": false`. Codec reconstruction and CoreML numerical parity are verified; formal Deaf community perceptual evaluation of decoded handshapes and facial grammar is open at [https://opendeaf.ai/eval/](https://opendeaf.ai/eval/).

---

## Architecture: Part-Factorized 3D Motion VAE

```text
112-D Continuous Motion Latents (from OpenDeaf1-Motion-32M-Fast)
        │
        ▼
┌────────────────────────────────────────────────────────────────┐
│ OpenDeaf1-VAE-10M Decoder (Part-Factorized Kinematics)    │
│  Group 1: Root Trajectory (root_xyz)                           │
│  Group 2: Spine / Torso / Head Orientation                     │
│  Group 3: Left Arm + Wrist (rot6d)                             │
│  Group 4: Right Arm + Wrist (rot6d)                            │
│  Group 5: Articulated Left & Right Fingers (rot6d, 55-bone)    │
│  Group 6: 52 ARKit Facial Blendshapes (brow, gaze, mouthing)   │
└───────────────────────────────┬────────────────────────────────┘
                                │ 6.17 ms (Apple CoreML FP32 · 0 NaN)
                                ▼
        30 FPS .od3m Binary Motion Stream / Blender / VRM / RealityKit Rig
```

---

## Verified Specifications & CoreML Compiler Parity

| Property | Specification / Measured Value |
| --- | --- |
| Total Parameters | **10M** (`Part-Factorized MotionVAE`) |
| Latent Dimension | **112-D** continuous per temporal frame |
| Output Skeleton | **55-bone** 6D rotations (`rot6d`) + root trajectory (`root_xyz`) |
| Facial Grammar Channels | **52 ARKit blendshapes** (`exact shape (1, T, 52)`) |
| Output Frame Rate | **30 FPS** (`.od3m` wire format) |
| CoreML Artifact | `MotionVAEDecode.mlpackage` (**20.5 MB**, `FLOAT32` compute) |
| Apple Silicon Decode Latency | **6.17 ms** for 90 frames (3.0 s clip) · **0 NaN** |
| PyTorch ↔ CoreML Parity (`root_xyz`) | Max abs diff **`5.8e-5`** |
| PyTorch ↔ CoreML Parity (`rot6d`) | Max abs diff **`0.0080`** |
| PyTorch ↔ CoreML Parity (`face_weights`) | Max abs diff **`3.9e-4`** (exact 52 channels) |
| End-to-End Self-Collision (with 32M CFM) | **0.0 mm** |

### Critical Apple CoreML Engineering Fixes Shipped
1. **FP32 Compute Precision for `rot6d`:** While `MotionCFMStep.mlpackage` runs in `FLOAT16`, `MotionVAEDecode.mlpackage` explicitly enforces `FLOAT32` compute so Gram-Schmidt / Rodrigues `rot6d` hand-joint orthonormalization never underflows to `NaN`.
2. **Exact 52-Channel ARKit Blendshape Fix:** Stripped zero-length `(1, 90, 0)` slice inputs from `aten.cat` in the PyTorch 2.16 FX export graph so CoreML MIL `slice_by_index` never inflates 52 facial blendshapes to 53.

---

## Quick Start

### Python SDK (`opendeaf`)

```python
import torch
from opendeaf import OpenDeafModel

vae = OpenDeafModel.load_vae("opendeaf/OpenDeaf1-VAE-10M")
latents = torch.zeros(1, 90, 112)  # 3.0 seconds @ 30 FPS
decoded = vae.decode(latents)

print(decoded.root_xyz.shape)      # (1, 90, 3)
print(decoded.rot6d.shape)         # (1, 90, 55, 6)
print(decoded.face_weights.shape)  # (1, 90, 52)
```

### CoreML Inspection (macOS)

```python
import coremltools as ct
import numpy as np

mlmodel = ct.models.MLModel("MotionVAEDecode.mlpackage")
out = mlmodel.predict({"latents": np.zeros((1, 90, 112), dtype=np.float32)})
print(out["face_weights"].shape)  # (1, 90, 52)
```

---

## Licensing, Provenance & Limitations

- **Codec code, `.od3m` wire format & CoreML export tooling:** Apache-2.0.
- **Upstream training dataset provenance:** Motion codec training utilizes upstream 3D sign language datasets carrying their own upstream licenses (e.g., CC BY-NC 4.0 for SignVerse-2M). Review the item-level provenance manifest prior to commercial redistribution of pretrained weights.
- **Honest limitations:** `"human_or_deaf_validation": false`. Wrist-relative finger curl accuracy on dense handshapes remains under active refinement with feedback from Hong Kong Deaf native signers ([https://opendeaf.ai/eval/](https://opendeaf.ai/eval/)).

---

## Citation

```bibtex
@misc{opendeaf1_vae10m_2026,
  title        = {OpenDeaf1-VAE-10M: Part-Factorized Continuous 3D Motion VAE for 55-Bone Hand/Body and 52-Blendshape Sign Language},
  author       = {OpenDeaf Contributors},
  year         = {2026},
  month        = dec,
  howpublished = {\url{https://opendeaf.ai}}
}
```
