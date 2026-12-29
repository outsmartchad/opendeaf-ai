## 版本選擇

公開的 [OpenDeaf Hugging Face 機構頁面](https://huggingface.co/OpenDeaf) 將模型分為語義規劃器及 3D 動作模型。整合前，請核對各儲存庫的實際檔案。部分儲存庫僅提供 LoRA 適配器，須另備相容的基礎權重。

| 儲存庫 | 用途 | 實際公開檔案 | 所需的額外資源 |
| --- | --- | --- | --- |
| [OpenDeaf1-0.8B](https://huggingface.co/OpenDeaf/OpenDeaf1-0.8B) | 裝置端離線規劃器與動作套件 | 已合併的 MLX 4-bit `model.safetensors`（424 MB）、Core ML 動作套件、WebGPU ONNX 動作檔、HKSL 詞庫、`tessdata` | VRM 人形角色模型 |
| [OpenDeaf1-0.8B-ONNX](https://huggingface.co/OpenDeaf/OpenDeaf1-0.8B-ONNX) | 瀏覽器與 Node 文字規劃器 | 已合併的 `q4f16` ONNX 文字解碼器與嵌入層（共 584 MB） | 獨立動作推論環境 |
| [OpenDeaf1-4B](https://huggingface.co/OpenDeaf/OpenDeaf1-4B) | 即時橋接規劃器 | Rank-16 LoRA `adapter_model.safetensors`（72 MB）、`fit.json`、`eval_receipt.json` | [Qwen/Qwen3.5-4B](https://huggingface.co/Qwen/Qwen3.5-4B)、相容的 `adapter_config.json`、動作模型 |
| [OpenDeaf1-35B-A3B-Pro](https://huggingface.co/OpenDeaf/OpenDeaf1-35B-A3B-Pro) | 文件規劃器 | Rank-16 LoRA `adapter_model.safetensors`（65 MB）、`fit.json`、`eval_receipt.json` | 經確認的基礎模型及 `adapter_config.json`、動作模型 |
| [OpenDeaf1-Motion-32M-Fast](https://huggingface.co/OpenDeaf/OpenDeaf1-Motion-32M-Fast) | 四步 CFM 動作生成器 | `model.safetensors`（126 MB）、設定檔、`latent_stats.safetensors` | 規劃器隱藏狀態與 VAE |
| [OpenDeaf1-VAE-10M](https://huggingface.co/OpenDeaf/OpenDeaf1-VAE-10M) | 3D 動作編解碼器 | `model.safetensors`（39 MB）、設定檔、`latent_stats.safetensors` | 動作生成器與 VRM 角色模型 |

## 規劃器與動作模型

語義規劃器從文字辨識六類子句狀態及事件角色。動作模型以規劃器的隱藏狀態及 128 維語篇狀態為條件，生成 112 維潛在表徵，再以每秒 30 幀解碼為 55 個骨骼的 `rot6d` 旋轉及 52 個 ARKit 面部表情參數。

- `OpenDeaf1-0.8B` 是唯一同時提供完整離線規劃器和動作檔的下載套件，支援 Apple Silicon 上的 MLX 和 Core ML，並附有 WebGPU ONNX 動作檔。
- `OpenDeaf1-0.8B-ONNX` 供 Transformers.js 進行純文字推論。模型卡僅記錄 Node CPU 的測試結果，瀏覽器 WebGPU 尚未經測試。
- `OpenDeaf1-4B` 與 `OpenDeaf1-35B-A3B-Pro` 僅發布 LoRA 權重增量，未附基礎權重或 `adapter_config.json`，亦未有經驗證、可供 `vllm` 或 `transformers` 直接載入的適配器設定。35B 發布模型卡列出 [Qwen4-35B-A3B](https://huggingface.co/Qwen/Qwen4-35B-A3B)，而公開的 [pro_doc.py](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/packages/doc_translator/opendeaf_doc_translator/planners/pro_doc.py) 引用 `Qwen3.5-35B-A3B`。請勿猜測應與哪個基礎模型合併，須先確認相容的基礎模型及適配器設定。
- [公開程式碼儲存庫](https://github.com/OpenDeaf/opendeaf) 未附 VRM 角色檔。可按 [iOS 安裝說明](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/apps/ios/README.md) 自備 VRM 0.x 或 1.0 角色。iOS 應用程式會核對檔案的 SHA-256 雜湊是否列入允許清單，未獲識別的角色可能無法載入。
- 伺服器部署詳見 [bridge README](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/services/bridge/README.md)。所有模型均為研究預覽，`human_or_deaf_validation` 為 `false`。動作權重涉及非商業上游資料，重用前請核對模型卡及[資料與倫理憲章](https://opendeaf.ai/zh-tw/charter/)所列條款。

## 已知檔案差異

- `OpenDeaf1-0.8B/bundle_manifest.json` 將 `onnx_fp16` 標示為停用。同一儲存庫已包含 `webgpu/motion_cfm_step_fp16.onnx` 和 `webgpu/motion_vae_decode_fp16.onnx`。
- 詞庫檔名標示 `4234` 個詞彙，[hksl_lexicon_v3.json](https://huggingface.co/OpenDeaf/OpenDeaf1-0.8B/blob/main/lexicon/hksl_lexicon_v3.json) 則記錄 `3500` 個條目和 `3183` 段動作片段。
- `OpenDeaf1-Motion-32M-Fast/text_encoder.json` 引用較舊的 `OpenDeaf1-4B` 適配器雜湊值（`e7c79be5...`），現行公開版本的雜湊值為 `5ea7cf4c...`。

## 驗證方法

可使用 [SHA256SUMS.txt](https://huggingface.co/OpenDeaf/OpenDeaf1-0.8B/blob/main/SHA256SUMS.txt) 核對核心離線檔案，並依 [webgpu_manifest.json](https://huggingface.co/OpenDeaf/OpenDeaf1-0.8B/blob/main/webgpu/webgpu_manifest.json) 核對 WebGPU 檔案的雜湊值。

```sh
hf download OpenDeaf/OpenDeaf1-0.8B --local-dir ./od08b
cd ./od08b && sha256sum -c SHA256SUMS.txt
```
