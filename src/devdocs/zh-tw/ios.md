## 前置條件

[`apps/ios`](https://github.com/OpenDeaf/opendeaf/tree/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/apps/ios) 中的公開 iOS 範例以 iOS 18.0 的 iPhone 與 iPad 為目標，採用 SwiftUI、RealityKit 與 CoreML。於 Mac 上建置前需備妥 Xcode 16 或以上版本、用於重建專案的 Python 3，以及您個人的 Apple Developer Team，因為 [`generate_xcodeproj.py`](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/apps/ios/generate_xcodeproj.py) 預設將 `DEVELOPMENT_TEAM` 留空。

Swift Package Manager 會依 [`Package.resolved`](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/apps/ios/OpenDeaf.xcodeproj/project.xcworkspace/xcshareddata/swiftpm/Package.resolved) 自動解析 `VRMKit`、`VRMRealityKit` 與 `libwebp`。您亦須自行準備 VRM 0.x 或 1.0 人形模型，並將其 SHA-256 雜湊值登錄至 [`OpenDeafRigCapabilities.json`](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/apps/ios/OpenDeaf/Resources/OpenDeafRigCapabilities.json)。[`VRMAvatarStageView.swift`](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/apps/ios/OpenDeaf/Avatar3D/VRMAvatarStageView.swift) 會拒絕載入任何未通過雜湊校驗，或 54 骨骼與 55 骨骼下顎綁定與清單不符的 `.vrm` 檔案。

## 於 macOS 建置與執行

將您的 VRM 檔案放置於 `apps/ios/OpenDeaf/Resources/OpenDeafHuman.vrm`，在 `OpenDeafRigCapabilities.json` 補齊對應的 SHA-256 記錄，接著重新產生 Xcode 專案並建置 `OpenDeaf` scheme。

```sh
shasum -a 256 apps/ios/OpenDeaf/Resources/OpenDeafHuman.vrm
python3 apps/ios/generate_xcodeproj.py
open apps/ios/OpenDeaf.xcodeproj
```

開啟 Xcode 後，請分別選取 `OpenDeaf` 與 `OpenDeafTests` target 的 **Signing & Capabilities**，指定您的 Apple Developer Team，若要安裝至實體裝置則另行修改 Bundle Identifier。

## 此公開版本未附帶的套件與資源

| 缺少項目 | 實際公開狀態 |
| --- | --- |
| 3D `.vrm` 模型 | 儲存庫不含任何 `.vrm` 網格檔案（詳見 [`CREDITS.md`](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/apps/ios/OpenDeaf/Resources/CREDITS.md)）。 |
| 離線 `.opendeaf` 模型包 | 此程式碼庫未附帶模型權重或離線封裝匯出腳本。[`OfflineBundleManager.swift`](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/apps/ios/OpenDeaf/Core/OfflineBundleManager.swift) 需於 `Documents/OpenDeaf/Bundles/` 或 `Application Support/OpenDeaf/Bundles/` 取得通過 SHA-256 驗證、內含 `bundle_manifest.json`、`MANIFEST.sha256` 及 CoreML `MotionCFMStep` 與 `MotionVAEDecode` 套件的目錄。 |
| `mlx-swift-lm` 規劃器 | `Package.resolved` 未連結 `MLX`，因此除非您手動加入 `mlx-swift-lm`，[`OfflinePlannerBridge.swift`](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/apps/ios/OpenDeaf/Core/OfflinePlannerBridge.swift) 一律回退至 `DeterministicOfflineHKSLPlanner`。 |

## 無權重時的安全替代驗證方式

即使沒有離線模型包，您仍可完整驗證 iOS 用戶端核心流程。

- 進入 **設定** 並開啟 **開發者實驗室**（55 骨骼測試），即可在已登錄的 VRM 模型上離線播放四組內建 30 Hz `.od3m` 測試片段（`diag_open_hands.od3m`、`diag_index_pip_100deg.od3m`、`diag_thumb_index_pinch.od3m` 與 `diag_palm_turnover_fixed_elbow.od3m`）。
- 啟動 [`services/bridge`](https://github.com/OpenDeaf/opendeaf/tree/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/services/bridge) 本機 FastAPI 橋接服務，於 **設定** 將引擎切換為 `Spark 35B Pro`，並指向 `http://127.0.0.1:8731`（模擬器）或區域網路位址（實體裝置），以串流範例 OD3M 封包或規則式文件規劃結果。
- 於 Xcode 執行 `OpenDeafTests`，毋須權重或模型檔案即可驗證 OD3M 解碼、模型包校驗邏輯與安全護欄。
