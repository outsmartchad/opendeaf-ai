## Preconditions

The public iOS sample in [`apps/ios`](https://github.com/OpenDeaf/opendeaf/tree/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/apps/ios) targets iOS 18.0 on iPhone and iPad using SwiftUI, RealityKit, and CoreML. Running it on your Mac requires Xcode 16 or newer, Python 3 for project regeneration, and an Apple Developer Team because [`generate_xcodeproj.py`](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/apps/ios/generate_xcodeproj.py) sets `DEVELOPMENT_TEAM = ""`.

Swift Package Manager resolves `VRMKit`, `VRMRealityKit`, and `libwebp` automatically from [`Package.resolved`](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/apps/ios/OpenDeaf.xcodeproj/project.xcworkspace/xcshareddata/swiftpm/Package.resolved). You must also supply your own VRM 0.x or 1.0 humanoid mesh and register its SHA-256 digest in [`OpenDeafRigCapabilities.json`](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/apps/ios/OpenDeaf/Resources/OpenDeafRigCapabilities.json). [`VRMAvatarStageView.swift`](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/apps/ios/OpenDeaf/Avatar3D/VRMAvatarStageView.swift) refuses to load any bundled or imported `.vrm` file whose digest and 54-bone or 55-bone jaw binding do not match a registered manifest.

## Build and Run on macOS

Place your VRM file at `apps/ios/OpenDeaf/Resources/OpenDeafHuman.vrm`, record its SHA-256 entry in `OpenDeafRigCapabilities.json`, regenerate the Xcode project, and build the `OpenDeaf` scheme.

```sh
shasum -a 256 apps/ios/OpenDeaf/Resources/OpenDeafHuman.vrm
python3 apps/ios/generate_xcodeproj.py
open apps/ios/OpenDeaf.xcodeproj
```

In Xcode, open **Signing & Capabilities** for both `OpenDeaf` and `OpenDeafTests`, select your Apple Developer Team, and change the Bundle Identifier before installing on a physical device.

## Bundles Not Available in This Checkout

| Missing Component | Actual Public State |
| --- | --- |
| 3D `.vrm` avatars | No `.vrm` meshes ship in git (see [`CREDITS.md`](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/apps/ios/OpenDeaf/Resources/CREDITS.md)). |
| Offline `.opendeaf` bundles | Neither model weights nor a bundle exporter script ship here. [`OfflineBundleManager.swift`](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/apps/ios/OpenDeaf/Core/OfflineBundleManager.swift) expects a SHA-256 verified directory containing `bundle_manifest.json`, `MANIFEST.sha256`, `MotionCFMStep`, and `MotionVAEDecode` under `Documents/OpenDeaf/Bundles/` or `Application Support/OpenDeaf/Bundles/`. |
| `mlx-swift-lm` planner | `Package.resolved` omits `MLX`, so [`OfflinePlannerBridge.swift`](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/apps/ios/OpenDeaf/Core/OfflinePlannerBridge.swift) always falls back to `DeterministicOfflineHKSLPlanner` unless you link `mlx-swift-lm` manually. |

## Safe Fallbacks Without Weights

You can validate the iOS app end to end without offline weights.

- Open **Settings** then **Developer Lab** (`55-Bone Finger Lab`) to play four bundled 30 Hz `.od3m` fixtures (`diag_open_hands.od3m`, `diag_index_pip_100deg.od3m`, `diag_thumb_index_pinch.od3m`, and `diag_palm_turnover_fixed_elbow.od3m`) offline on your registered VRM rig.
- Start [`services/bridge`](https://github.com/OpenDeaf/opendeaf/tree/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/services/bridge), switch **Settings** to `Spark 35B Pro`, and point to `http://127.0.0.1:8731` (Simulator) or your LAN address (device) to stream sample OD3M packets or deterministic document plans.
- Run `OpenDeafTests` in Xcode to verify OD3M decoding, bundle verification, and safety guardrails without model assets.
