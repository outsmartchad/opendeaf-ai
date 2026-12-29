## 安装并启动桥接服务

[`services/bridge`](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/services/bridge/README.md) 中的本地桥接服务是一个 FastAPI 应用，入口定义在 [`opendeaf_bridge/main.py`](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/services/bridge/opendeaf_bridge/main.py)。默认启动无需 API 密钥、云端账号或模型权重。

通过 [`pyproject.toml`](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/pyproject.toml) 安装带有 `bridge` 可选依赖的根软件包，并在本地回环地址启动 Uvicorn。

```sh
git clone https://github.com/OpenDeaf/opendeaf.git
cd opendeaf
git checkout --detach bea8d48cef752f70f6f0f5641aa316f49dbd4d70
python3 -m venv .venv
source .venv/bin/activate
pip install -e ".[bridge]"
python -m uvicorn opendeaf_bridge.main:app --host 127.0.0.1 --port 8731
```

## 健康检查与能力端点

查询只读健康与状态端点，确认桥接服务正在运行并查看当前启用的后端。

```sh
curl -s http://127.0.0.1:8731/api/health
curl -s http://127.0.0.1:8731/api/v3/doc/health
curl -s http://127.0.0.1:8731/api/v3/status
```

`GET /api/health`（同时提供别名 `GET /health`）返回回退模式与神经运行时状态。

```json
{
  "status": "ok",
  "llm_backend": "local-fallback",
  "asr_backend": "local-fallback",
  "neural_backend": "unconfigured",
  "neural_supported_sign_languages": ["hksl", "csl", "asl"],
  "neural_max_text_tokens": 47,
  "neural_max_slt_frames": 600,
  "supported_languages": {
    "spoken": ["yue", "zh", "en"],
    "sign": ["hksl", "csl", "asl", "family"],
    "written": ["zh-Hant-HK", "zh-Hans", "en"]
  }
}
```

`GET /api/v3/doc/health` 用于确认 [`doc_api.py`](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/services/bridge/opendeaf_bridge/doc_api.py) 中的合规文档处理管线状态。

```json
{
  "status": "ok",
  "package": "opendeaf_doc_translator",
  "supported_formats": ["txt", "md", "html", "docx", "pdf"],
  "license_firewall": "apache-2.0-clean-room"
}
```

`GET /api/v3/status` 以只读方式查询 [`MotionV3Runtime`](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/services/bridge/opendeaf_bridge/motion_v3_runtime.py)，不会触发检查点加载。未配置动作权重时，`v3_model_ready` 和 `can_synthesize` 均为 `false`，同时内置诊断 `.od3m` 样例仍会列在 `available_samples` 中。

```json
{
  "schema_id": "opendeaf.motion.v3",
  "rig_id": "opendeaf.vrm55.v1",
  "fps": 30,
  "v3_model_ready": false,
  "can_synthesize": false,
  "model_state": "unconfigured",
  "capabilities": ["provenance_v1", "clause_plan_v1", "incremental_commits_v1"],
  "available_samples": [
    "diag_index_pip_100deg",
    "diag_open_hands",
    "diag_palm_turnover_fixed_elbow",
    "diag_thumb_index_pinch"
  ]
}
```

另外两个只读端点在不探测远端主机的情况下报告路由配置和本地媒体工具状态。调用 `GET /api/v3/doc/tiers` 可查看当前文档规划层级模式，调用 `GET /api/v3/multimodal/capabilities` 可检查已检测到的 OCR、PDF 和 ASR 依赖。

## 可选后端配置

通过环境变量接入可选的本地推理服务或模型检查点。

| 环境变量 | 用途 |
| --- | --- |
| `OPENDEAF_CORS_ORIGINS` | 逗号分隔的浏览器来源列表（默认为 `http://localhost:5173` 和 `http://127.0.0.1:5173`，忽略通配符 `*`） |
| `OPENDEAF_LLM_BASE_URL` | 供 `/api/plan-sign` 和 `/api/chat` 调用的 `ollama` 或 `openai-compatible` 服务基础地址 |
| `OPENDEAF_LLM_BACKEND` | 显式指定 LLM 适配类型（`ollama` 或 `openai-compatible`） |
| `OPENDEAF_LLM_MODEL` | 发送给已配置 LLM 服务的模型标识（默认为 `qwen3:8b`） |
| `OPENDEAF_ASR_BASE_URL` | 供 `/api/asr` 使用的 `sensevoice`、`whisper.cpp` 或 `openai-compatible` 语音识别服务地址 |
| `OPENDEAF_PRO35_ENDPOINT` | 可选的 Tier 2 端点，例如通过 [`pro35_server.py`](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/services/bridge/opendeaf_bridge/pro35_server.py) 启动的 `/v1/status6` 服务 |
| `OPENDEAF_V3_UNIFIED_MODEL` | 供 `/api/v3/motion/stream` 使用的本地统一动作检查点目录（也可改配 `OPENDEAF_V3_VAE_CKPT` 搭配 `OPENDEAF_V3_CFM_CKPT`） |
| `OPENDEAF_ASR_ENDPOINT`, `OPENDEAF_VLM_ENDPOINT` | `/api/v3/multimodal/translate` 使用的语音和视觉端点 |
| `OPENDEAF_REDACT_REMOTE_PII` | 默认为 `1`，在部分文本流程中对已索引的个人信息脱敏，并将上述两个多媒体端点限制在本机。 |

## 隐私默认值与失败模式

**录音可能发送至外部。** [`/api/asr`](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/services/bridge/opendeaf_bridge/main.py#L365-L391) 会将录音发送至 `OPENDEAF_ASR_BASE_URL`。[`media_backends.py`](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/packages/doc_translator/opendeaf_doc_translator/media_backends.py#L32-L54) 的本地限制只适用于另外两个多媒体端点。如需本地处理，请将语音服务绑定到本机回环地址，并在发送录音前核实网址。

配置错误会直接体现在健康检查与流式响应中。将 `OPENDEAF_LLM_BASE_URL` 或 `OPENDEAF_ASR_BASE_URL` 设为非 HTTP 协议时，`GET /api/health` 返回 HTTP `503`。未配置动作检查点时向 WebSocket `/api/v3/motion/stream` 发送 `synthesize` 指令，服务会返回 `{"type": "error", "code": "v3_model_unavailable", "message": "OpenDeaf Motion checkpoints are unavailable."}` 并关闭连接，文档翻译端点保持可用。
