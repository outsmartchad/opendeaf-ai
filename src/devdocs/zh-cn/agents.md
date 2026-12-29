## 搜索并复制来源

按 **⌘ K** 或 **Ctrl K**，输入问题，再用方向键选择段落。“复制给 AI”会将问题、所选文本和来源链接复制到剪贴板。粘贴到编程助手前，请先核对内容。

如果浏览器已有可用的本地模型，搜索框会显示“使用本地 AI 搜索”。点击后，模型会根据标题推荐段落。你也可以随时使用关键词搜索。两种方式均在本地处理问题。

## 加载文档

[llms.txt](https://docs.opendeaf.ai/zh-cn/llms.txt) 是当前语言的页面索引。[llms-full.txt](https://docs.opendeaf.ai/zh-cn/llms-full.txt) 包含全部指南。每页还可点击“复制本页”获取 Markdown。创建 HTTP 客户端时，可使用 [OpenAPI 快照](https://docs.opendeaf.ai/openapi.json)，或从正在运行的 Bridge 获取 `/openapi.json`，以匹配已安装的版本。WebSocket 另有传输规范。

```sh
curl -fsSL https://docs.opendeaf.ai/zh-cn/llms.txt
curl -fsSL https://docs.opendeaf.ai/zh-cn/rest-api.md
```

## 尝试集成任务

将以下提示词连同 REST 和文档指南交给编程助手。

```text
为本地 127.0.0.1:8731 的 OpenDeaf Bridge 编写 Python 客户端。
只用标准库。先检查 /api/v3/doc/health。
将简短测试通知发送至 /api/v3/doc/translate，然后打印各分句状态。
若缺少必要字段、验证失败、abstain 为真，或 frames_emitted_allowed 为假，
请返回原文并停止。测试金额一致及金额矛盾的双语通知。
不可将文本发送至外部服务。
```

## 核对建议的代码

使用虚构的文本在本地测试，并对照公开的源代码核对导入的包。Bridge 提供 HTTP API。这些示例无需托管的 MCP 服务器或 `@opendeaf/sdk` 包。
