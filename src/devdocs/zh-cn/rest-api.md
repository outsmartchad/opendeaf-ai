## 在本地运行 Bridge

使用 Python 3.11 或更高版本。在已激活的虚拟环境中，于 OpenDeaf 公开源码的根目录执行以下命令。Bridge 接受本地请求时无需 API 密钥。`OPENDEAF_LLM_API_KEY` 和 `OPENDEAF_ASR_API_KEY` 是连接可选后端的凭据。请让服务仅监听本地回环接口。私有远程部署应通过网关实施认证和 TLS。托管部署的地址和访问条件由运营方提供。[Bridge 配置](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/services/bridge/README.md#quickstart) · [应用配置和凭据](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/services/bridge/opendeaf_bridge/main.py#L74-L88)

```sh
python -m pip install -e '.[bridge]'
python -m uvicorn opendeaf_bridge.main:app --host 127.0.0.1 --port 8731
```

## 接口

| 方法和路径 | 请求 | 响应 |
| --- | --- | --- |
| `GET /api/health` | 无请求体 | `status` 以及已配置的 LLM、ASR 和神经网络后端 |
| `GET /api/v3/status` | 无请求体 | 动作骨架、协议功能、样本和模型状态。查询无需加载模型权重。 |
| `GET /api/v3/samples` | 无请求体 | `samples` 列表，每项包含 `name` 和 `size_bytes` |
| `GET /api/v3/samples/{name}` | 列表中的样本名 | `application/octet-stream` 格式的 OD3M 二进制数据。在 URL 末尾加上 `/provenance` 可获取 JSON 来源信息。 |
| `POST /api/plan-sign` | JSON `text`，可选 `sign_language`、`spoken_language`、`written_script` | 字幕、手语词标序列、非手部标记和匹配的短语 ID |
| `POST /api/chat` | 手语规划字段和 `confirmed_by_signer: true` | 标明由 AI 提供的回复和 `suggested_sign_plan` |
| `POST /api/asr` | Multipart `file`，可选 `language`（默认为 `yue`） | `status`、`backend` 和转录文本 `text`。未配置 ASR 后端时，状态为 `unconfigured`。 |
| `POST /api/v3/doc/translate` | JSON `text`，可选 `format`（`auto`、`txt`、`md`、`html`）、`sign_language`（默认为 `hksl`）和 `civic_strict` | 分句规划、规划层级、验证报告和拒绝输出字段 |
| `POST /api/v3/doc/upload` | Multipart `file`，上限 10 MiB，可附加 `sign_language` 等表单字段 | TXT、Markdown、HTML、DOCX 和 PDF 返回文档结果。SRT 和 VTT 返回带时间戳的片段。 |
| `POST /api/v3/multimodal/translate` | Multipart `file`，表单字段与文档上传相同 | 文档结果或带时间戳的片段。通过 `GET /api/v3/multimodal/capabilities` 查询已安装的 OCR 和媒体后端。 |

在 `http://127.0.0.1:8731/docs` 或 `/openapi.json` 查看请求结构，包括 `/api/v3/civic/verify` 和可选的 `/api/neural-slg`、`/api/neural-slt` 接口。`/api/v3/doc/health` 列出格式，`/api/v3/doc/tiers` 显示规划层级的路由配置。文档结果以 JSON 规划返回。渲染动画或请求动作前，请检查 `abstain` 和 `frames_emitted_allowed`。[Bridge 路由](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/services/bridge/opendeaf_bridge/main.py) · [文档路由和结果字段](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/services/bridge/opendeaf_bridge/doc_api.py#L731-L947)

## 示例和错误

```sh
curl -fsS http://127.0.0.1:8731/api/v3/doc/translate \
  -H 'Content-Type: application/json' \
  -d '{"text":"你好","format":"txt","sign_language":"hksl"}'
```

| 状态码 | 示例 |
| --- | --- |
| `400` | 手语使用者未确认聊天消息，返回 `{"detail":"Signer confirmation is required."}` |
| `404` | 找不到样本，返回 `{"detail":"OD3M sample not found."}` |
| `413` | 上传文件超过接口的大小上限 |
| `422` | 缺少必填字段，例如文档翻译缺少 `text`。请查看 `detail` 数组。 |
| `502` / `503` | 上游服务失败或后端不可用。请查看 `detail` 和部署的可用功能。 |
