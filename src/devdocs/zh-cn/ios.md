## 前置条件

[`apps/ios`](https://github.com/OpenDeaf/opendeaf/tree/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/apps/ios) 中的公开 iOS 示例面向 iOS 18.0 的 iPhone 与 iPad，采用 SwiftUI、RealityKit 与 CoreML。在 Mac 上构建前需要 Xcode 16 或更高版本、用于重新生成工程的 Python 3，以及您个人的 Apple Developer Team，因为 [`generate_xcodeproj.py`](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/apps/ios/generate_xcodeproj.py) 默认将 `DEVELOPMENT_TEAM` 设为空字符串。

Swift Package Manager 会根据 [`Package.resolved`](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/apps/ios/OpenDeaf.xcodeproj/project.xcworkspace/xcshareddata/swiftpm/Package.resolved) 自动解析 `VRMKit`、`VRMRealityKit` 与 `libwebp`。您还需自行准备 VRM 0.x 或 1.0 人形模型，并将其 SHA-256 摘要登记到 [`OpenDeafRigCapabilities.json`](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/apps/ios/OpenDeaf/Resources/OpenDeafRigCapabilities.json)。[`VRMAvatarStageView.swift`](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/apps/ios/OpenDeaf/Avatar3D/VRMAvatarStageView.swift) 会拒绝加载任何未通过摘要校验，或 54 骨骼与 55 骨骼下颌绑定与清单不符的 `.vrm` 文件。

## 在 macOS 上构建与运行

将您的 VRM 文件放入 `apps/ios/OpenDeaf/Resources/OpenDeafHuman.vrm`，在 `OpenDeafRigCapabilities.json` 添加对应的 SHA-256 条目，随后重新生成 Xcode 工程并构建 `OpenDeaf` scheme。

```sh
shasum -a 256 apps/ios/OpenDeaf/Resources/OpenDeafHuman.vrm
python3 apps/ios/generate_xcodeproj.py
open apps/ios/OpenDeaf.xcodeproj
```

打开 Xcode 后，分别选择 `OpenDeaf` 与 `OpenDeafTests` target 下的 **Signing & Capabilities**，指定您的 Apple Developer Team，若安装到真机则同时修改 Bundle Identifier。

## 当前公开仓库未包含的资源包

| 缺失项 | 实际公开状态 |
| --- | --- |
| 3D `.vrm` 角色模型 | 仓库不包含任何 `.vrm` 网格文件（详见 [`CREDITS.md`](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/apps/ios/OpenDeaf/Resources/CREDITS.md)）。 |
| 离线 `.opendeaf` 模型包 | 本仓库未提供模型权重或离线包导出脚本。[`OfflineBundleManager.swift`](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/apps/ios/OpenDeaf/Core/OfflineBundleManager.swift) 要求在 `Documents/OpenDeaf/Bundles/` 或 `Application Support/OpenDeaf/Bundles/` 中放置通过 SHA-256 校验、包含 `bundle_manifest.json`、`MANIFEST.sha256` 及 CoreML `MotionCFMStep` 与 `MotionVAEDecode` 包的目录。 |
| `mlx-swift-lm` 规划器 | `Package.resolved` 未链接 `MLX`，因此在您手动添加 `mlx-swift-lm` 之前，[`OfflinePlannerBridge.swift`](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/apps/ios/OpenDeaf/Core/OfflinePlannerBridge.swift) 始终回退至 `DeterministicOfflineHKSLPlanner`。 |

## 无权重时的安全回退方案

即使没有离线模型包，您仍可端到端验证 iOS 客户端核心功能。

- 打开 **设置** 中的 **开发者实验室**（55 骨骼测试），即可在已登记的 VRM 模型上离线播放四组内置 30 Hz `.od3m` 诊断片段（`diag_open_hands.od3m`、`diag_index_pip_100deg.od3m`、`diag_thumb_index_pinch.od3m` 与 `diag_palm_turnover_fixed_elbow.od3m`）。
- 启动 [`services/bridge`](https://github.com/OpenDeaf/opendeaf/tree/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/services/bridge) 本地 FastAPI 桥接服务，在 **设置** 中将引擎切换为 `Spark 35B Pro`，并填写 `http://127.0.0.1:8731`（模拟器）或局域网地址（真机），以流式播放示例 OD3M 数据包或规则式文档规划结果。
- 在 Xcode 中运行 `OpenDeafTests`，无需权重或模型文件即可验证 OD3M 解码、模型包校验逻辑与安全护栏。
