## 版本选择

> 当前版本属于研究预览。规划器评测文件注明 `human_or_deaf_validation: false`。动作权重涉及上游非商业数据限制。分发前请逐项核对使用条款。

公开的 [OpenDeaf Hugging Face 组织页面](https://huggingface.co/OpenDeaf) 将模型分为语义规划器与 3D 动作模型两层。接入运行环境之前请先核对各个仓库的实际文件，因为部分仓库只发布 LoRA 适配器，没有打包完整基础权重。

| 仓库 | 角色 | 实际公开文件 | 需另行准备的资源 |
| --- | --- | --- | --- |
| [OpenDeaf1-0.8B](https://huggingface.co/OpenDeaf/OpenDeaf1-0.8B) | 离线端侧规划器与动作套件 | 合并后的 MLX 4-bit `model.safetensors`（424 MB）、CoreML 动作包、WebGPU ONNX 动作文件、HKSL 词库、`tessdata` | VRM 人形角色模型 |
| [OpenDeaf1-0.8B-ONNX](https://huggingface.co/OpenDeaf/OpenDeaf1-0.8B-ONNX) | 浏览器与 Node 文本规划器 | 合并后的 `q4f16` ONNX 文本解码器与嵌入层（共 584 MB） | 独立动作推理环境 |
| [OpenDeaf1-4B](https://huggingface.co/OpenDeaf/OpenDeaf1-4B) | 实时桥接规划器 | Rank-16 LoRA `adapter_model.safetensors`（72 MB）、`fit.json`、`eval_receipt.json` | [Qwen/Qwen3.5-4B](https://huggingface.co/Qwen/Qwen3.5-4B)、`adapter_config.json` 配置、动作模型 |
| [OpenDeaf1-35B-A3B-Pro](https://huggingface.co/OpenDeaf/OpenDeaf1-35B-A3B-Pro) | 文档规划器 | Rank-16 LoRA `adapter_model.safetensors`（65 MB）、`fit.json`、`eval_receipt.json` | [Qwen/Qwen4-35B-A3B](https://huggingface.co/Qwen/Qwen4-35B-A3B)、`adapter_config.json` 配置、动作模型 |
| [OpenDeaf1-Motion-32M-Fast](https://huggingface.co/OpenDeaf/OpenDeaf1-Motion-32M-Fast) | 四步 CFM 动作生成器 | `model.safetensors`（126 MB）、配置文件、`latent_stats.safetensors` | 规划器隐藏状态与 VAE |
| [OpenDeaf1-VAE-10M](https://huggingface.co/OpenDeaf/OpenDeaf1-VAE-10M) | 3D 动作编解码器 | `model.safetensors`（39 MB）、配置文件、`latent_stats.safetensors` | 动作生成器与 VRM 角色模型 |

## 规划器与动作模型

语义规划器从文本判断六类子句状态与事件角色。动作模型把规划器输出的隐藏状态和 128 维篇章状态转换为 112 维潜在表征，再以 30 FPS 解码为 55 骨骼 `rot6d` 旋转与 52 个 ARKit 面部表情参数。

- `OpenDeaf1-0.8B` 是唯一包含完整离线规划器与动作文件的下载套件，面向 Apple Silicon MLX 与 CoreML，同时附带 WebGPU ONNX 动作文件。
- `OpenDeaf1-0.8B-ONNX` 供 Transformers.js 执行纯文本推理。模型卡只记录了 Node CPU 测试结果，浏览器 WebGPU 尚未测试。
- 4B 和 35B 仓库只提供 LoRA 权重，缺少基础模型及 `adapter_config.json`。合并前请确认基座版本及适配器结构。[35B fit.json](https://huggingface.co/OpenDeaf/OpenDeaf1-35B-A3B-Pro/blob/main/fit.json) 标明 `Qwen4-35B-A3B`，而 [`pro_doc.py`](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/packages/doc_translator/opendeaf_doc_translator/planners/pro_doc.py) 仍引用 `Qwen3.5-35B-A3B`。两者之间的兼容性尚未验证。
- [公开代码仓库](https://github.com/OpenDeaf/opendeaf) 不包含任何 VRM 角色文件。请按 [iOS 配置说明](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/apps/ios/README.md) 自行提供 VRM 0.x 或 1.0 角色模型。iOS 渲染器会对照能力清单检查模型文件摘要及骨架。
- 服务器接入细节请参阅 [bridge README](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/services/bridge/README.md)。

## 已知文件差异

- `OpenDeaf1-0.8B/bundle_manifest.json` 将 `onnx_fp16` 标记为禁用。同一仓库内实际已包含 `webgpu/motion_cfm_step_fp16.onnx` 和 `webgpu/motion_vae_decode_fp16.onnx`。
- 词库文件名标示 `4234` 个词汇。[hksl_lexicon_v3.json](https://huggingface.co/OpenDeaf/OpenDeaf1-0.8B/blob/main/lexicon/hksl_lexicon_v3.json) 正文记录 `3500` 个条目和 `3183` 段动作片段。
- `OpenDeaf1-Motion-32M-Fast/text_encoder.json` 引用了较旧的 `OpenDeaf1-4B` 适配器哈希值（`e7c79be5...`），当前公开的 `OpenDeaf1-4B` 适配器哈希值为 `5ea7cf4c...`。

## 校验方法

核心离线文件可用 [SHA256SUMS.txt](https://huggingface.co/OpenDeaf/OpenDeaf1-0.8B/blob/main/SHA256SUMS.txt) 校验，WebGPU 相关文件则按 [webgpu_manifest.json](https://huggingface.co/OpenDeaf/OpenDeaf1-0.8B/blob/main/webgpu/webgpu_manifest.json) 核对哈希值。

```sh
hf download OpenDeaf/OpenDeaf1-0.8B --local-dir ./od08b
cd ./od08b && sha256sum -c SHA256SUMS.txt
```
