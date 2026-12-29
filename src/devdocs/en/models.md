## Release Selection

> Research previews. Planner evaluation files report `human_or_deaf_validation: false`. Motion weights have upstream non-commercial data restrictions. Check reuse terms for each artifact before distribution.

The public [OpenDeaf Hugging Face organization](https://huggingface.co/OpenDeaf) splits the release family into semantic planners and 3D motion models. Inspect the actual files in each repository before wiring a runtime, because some repositories ship merged weights and others ship LoRA adapters only.

| Repository | Layer | Actual Public Files | Extra Assets Needed |
| --- | --- | --- | --- |
| [OpenDeaf1-0.8B](https://huggingface.co/OpenDeaf/OpenDeaf1-0.8B) | Offline edge planner and motion bundle | Merged MLX 4-bit `model.safetensors` (424 MB), CoreML motion packages, WebGPU ONNX motion files, HKSL lexicon, `tessdata` | VRM humanoid avatar |
| [OpenDeaf1-0.8B-ONNX](https://huggingface.co/OpenDeaf/OpenDeaf1-0.8B-ONNX) | Browser and Node text planner | Merged `q4f16` ONNX text decoder and embeddings (584 MB total) | Separate motion runtime |
| [OpenDeaf1-4B](https://huggingface.co/OpenDeaf/OpenDeaf1-4B) | Live bridge planner | Rank-16 LoRA `adapter_model.safetensors` (72 MB), `fit.json`, `eval_receipt.json` | [Qwen/Qwen3.5-4B](https://huggingface.co/Qwen/Qwen3.5-4B), `adapter_config.json` metadata, motion models |
| [OpenDeaf1-35B-A3B-Pro](https://huggingface.co/OpenDeaf/OpenDeaf1-35B-A3B-Pro) | Document planner | Rank-16 LoRA `adapter_model.safetensors` (65 MB), `fit.json`, `eval_receipt.json` | [Qwen/Qwen4-35B-A3B](https://huggingface.co/Qwen/Qwen4-35B-A3B), `adapter_config.json` metadata, motion models |
| [OpenDeaf1-Motion-32M-Fast](https://huggingface.co/OpenDeaf/OpenDeaf1-Motion-32M-Fast) | 4-step CFM motion generator | `model.safetensors` (126 MB), configs, `latent_stats.safetensors` | Planner embeddings and VAE |
| [OpenDeaf1-VAE-10M](https://huggingface.co/OpenDeaf/OpenDeaf1-VAE-10M) | 3D motion codec | `model.safetensors` (39 MB), configs, `latent_stats.safetensors` | Motion generator and VRM avatar |

## Planners and Motion Models

Semantic planners classify six-way clause status and event roles from text. Motion models turn planner hidden states and a 128-D discourse state into 112-D latents, then decode 55-bone `rot6d` rotations and 52 ARKit facial blendshapes at 30 FPS.

- `OpenDeaf1-0.8B` is the only self-contained offline planner and motion package. It targets Apple Silicon MLX and CoreML and also ships WebGPU ONNX motion files.
- `OpenDeaf1-0.8B-ONNX` provides text-only inference for Transformers.js. Model card notes cover CPU smoke tests in Node. Browser WebGPU execution remains untested on the card.
- The 4B and 35B repositories contain LoRA weights without a base model or `adapter_config.json`. Confirm the base revision and adapter layout before merging. The [35B fit.json](https://huggingface.co/OpenDeaf/OpenDeaf1-35B-A3B-Pro/blob/main/fit.json) lists `Qwen4-35B-A3B`, while [`pro_doc.py`](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/packages/doc_translator/opendeaf_doc_translator/planners/pro_doc.py) still references `Qwen3.5-35B-A3B`. Compatibility across these versions is unverified.
- The [source repository](https://github.com/OpenDeaf/opendeaf) ships zero VRM character meshes. Supply your own VRM 0.x or 1.0 humanoid asset per the [iOS setup guide](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/apps/ios/README.md). The iOS renderer checks the mesh digest and rig against its capability manifest.
- For server integration, review the [bridge README](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/services/bridge/README.md).

## Known Artifact Discrepancies

- `OpenDeaf1-0.8B/bundle_manifest.json` marks `onnx_fp16` as disabled. Both `webgpu/motion_cfm_step_fp16.onnx` and `webgpu/motion_vae_decode_fp16.onnx` ship in the same repository.
- The lexicon filename mentions `4234` signs. [hksl_lexicon_v3.json](https://huggingface.co/OpenDeaf/OpenDeaf1-0.8B/blob/main/lexicon/hksl_lexicon_v3.json) lists `3500` entries and `3183` clips.
- `OpenDeaf1-Motion-32M-Fast/text_encoder.json` references an earlier `OpenDeaf1-4B` adapter digest (`e7c79be5...`). The published `OpenDeaf1-4B` adapter now hashes to `5ea7cf4c...`.

## Verification

Check integrity against [SHA256SUMS.txt](https://huggingface.co/OpenDeaf/OpenDeaf1-0.8B/blob/main/SHA256SUMS.txt) for core bundle files and [webgpu_manifest.json](https://huggingface.co/OpenDeaf/OpenDeaf1-0.8B/blob/main/webgpu/webgpu_manifest.json) for WebGPU files.

```sh
hf download OpenDeaf/OpenDeaf1-0.8B --local-dir ./od08b
cd ./od08b && sha256sum -c SHA256SUMS.txt
```
