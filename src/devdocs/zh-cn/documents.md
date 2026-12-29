## 处理管线与输出范围

[`doc_api.py`](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/services/bridge/opendeaf_bridge/doc_api.py) 中的文档端点会将输入送入 `opendeaf_doc_translator` 合规管线。每个请求依次经过许可证防火墙校验、结构化解析、[`SourceLedger`](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/packages/doc_translator/opendeaf_doc_translator/ledger.py) 语义提取、[`TwoTierRouter`](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/packages/doc_translator/opendeaf_doc_translator/router.py) 路由、V1 至 V6 验证及 [`HighStakesAbstentionGate`](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/packages/doc_translator/opendeaf_doc_translator/verifier.py) 门控评估。

这些 HTTP 端点返回结构化 JSON 子句规划、精确有理数数值记录、验证报告，以及面向 `/api/v3/motion/stream` 的可选 `stream_payload` 交接对象。连续 3D 虚拟人动作帧需要由独立的动作模型运行时生成，自动化规则核验属于软件级诊断信息（`"human_or_deaf_validation": false`）。

## 通过 HTTP 翻译文本

在端口 `8731` 启动本地桥接服务后，向 `POST /api/v3/doc/translate` 发送 JSON 请求。`format` 字段支持 `txt`、`md`、`html` 或 `auto`。`domain` 字段支持 `general`、`civic`、`civic_gov`、`medical`、`legal` 或 `news`。

```sh
curl -s -X POST http://127.0.0.1:8731/api/v3/doc/translate \
  -H "Content-Type: application/json" \
  -d '{"text":"長者醫療券每年金額為 HK$2,000；如尚未登記，切勿提交重複申請。","format":"txt","sign_language":"hksl","domain":"civic_gov"}'
```

在未配置 `OPENDEAF_PRO35_ENDPOINT` 时，桥接服务会以 `verified_deterministic_fallback` 模式运行 Tier 2，并返回 HTTP `200`、经过核验的子句数组与 `stream_payload` 对象。

> **文本检查通过后，动作服务仍可拒绝播放。** 本例的 `frames_emitted_allowed` 为 `true`，但默认 WebSocket 服务会对这个高风险 `stream_payload` 返回 `safety_blocked`。请保留原文并停止播放。

```json
{
  "document_id": "doc_62cc586ef8d3",
  "source_sha256": "62cc586ef8d31dd62011687fe6bf434961cfe27b5489f6a0db355bfd5eeb2945",
  "tier_used": "tier2_pro_doc",
  "tier_backend_mode": "verified_deterministic_fallback",
  "verification": {
    "passed": true,
    "checked_rules": ["V1", "V2", "V3", "V4", "V5", "V6"],
    "violations": []
  },
  "abstain": false,
  "gate_action": "emit",
  "frames_emitted_allowed": true,
  "clauses": [
    {
      "clause_id": "c_1",
      "text": "長者醫療券每年金額為 HK$2,000",
      "status6": "ASSERTED",
      "gloss_tokens": ["IX_L1", "長者", "二", "千_UNIT", "港元", "醫療券", "每年金額為"]
    },
    {
      "clause_id": "c_2",
      "text": "如尚未登記",
      "status6": "NOT_YET",
      "gloss_tokens": ["如", "登記", "未"]
    },
    {
      "clause_id": "c_3",
      "text": "切勿提交重複申請",
      "status6": "PROHIBITED",
      "gloss_tokens": ["申請", "提交重複", "不可以"]
    }
  ]
}
```

## 上传 Markdown 文件与个人信息脱敏

`POST /api/v3/doc/upload` 支持通过 multipart 表单上传 `txt`、`md`、`html`、`docx`、`pdf`、`srt` 与 `vtt` 文件。创建一个包含公共热线（`1823`）与虚构个人电话号码（`9123-4567`）的 Markdown 示例文件。

```markdown
# 長者醫療券須知

- 每年金額為 HK$2,000，唔使親身排隊。
- 查詢請致電 1823，切勿向他人透露個人電話 9123-4567。
```

将以上示例保存为当前目录下的 `notice.md`，再使用 `curl` 上传。

```sh
curl -s -X POST http://127.0.0.1:8731/api/v3/doc/upload \
  -F "file=@./notice.md;type=text/markdown" \
  -F "sign_language=hksl" \
  -F "domain=civic_gov"
```

响应包含三个数据块和一个已识别的电话号码。`redacted_excerpt`、`clauses[].text` 和 `clauses[].stream_payload.text` 会保留 `1823`，并将示例电话号码替换为 `[HK_PHONE]`。

> **请保护整份响应。** `quantities[].surface` 和 `clauses[].quantities[].surface` 仍可包含完整号码。`clauses[].gloss_tokens` 也可能显示各个数字。请勿将整份 JSON 写入日志或转发。

## 读取有文本层的 PDF

在 Bridge 的环境中运行 `python -m pip install pypdf` 并重启服务。请准备一份可选取文本、不含敏感信息的短文档，命名为 `notice.pdf`。

```sh
curl -fsS http://127.0.0.1:8731/api/v3/doc/upload \
  -F 'file=@./notice.pdf;type=application/pdf' \
  -F 'pdf_backend=pypdf' -F 'sign_language=hksl'
```

检查 `block_count` 和 `redacted_excerpt`，确认文本是否正确提取。若是图像扫描件，请先在 `/api/v3/multimodal/capabilities` 查看可用的 OCR 功能。

## 验证失败与中止输出机制

当 V1 至 V6 规则检测到冲突时，安全门控会以故障关闭方式阻断下游动作指令。提交一段中英文金额不一致的双语通知（`HK$500` 与 `HK$800`）。

```sh
curl -s -X POST http://127.0.0.1:8731/api/v3/doc/translate \
  -H "Content-Type: application/json" \
  -d '{"text":"申請人必須繳交 HK$500。\n\nApplicants must pay HK$800.","format":"txt","sign_language":"hksl","domain":"civic_gov"}'
```

桥接服务返回 HTTP `200`，其中 `verification.passed` 为 `false`，违规代码为 `V6_SECTION_10B_CONFLICT`，`abstain` 为 `true`，`gate_action` 为 `"abstain_to_human"`，`frames_emitted_allowed` 为 `false`，且每个子句的 `stream_payload` 均为 `null`。

```json
{
  "document_id": "doc_fcbacbf6b94e",
  "verification": {
    "passed": false,
    "violations": [
      {
        "rule": "V6",
        "code": "V6_SECTION_10B_CONFLICT",
        "message": "Cap. 1 Section 10B quantity_mismatch: ZH quantities=[('500', 'None')] vs EN quantities=[('800', 'None')]"
      }
    ]
  },
  "abstain": true,
  "gate_action": "abstain_to_human",
  "frames_emitted_allowed": false,
  "wire_event": {
    "type": "abstain",
    "action": "abstain_to_human",
    "frames": 0
  }
}
```

## HTTP 错误码与上传限制

无效请求以及被许可证防火墙拦截的解析后端会返回明确的 HTTP 状态码，具体逻辑位于 [`doc_api.py`](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/services/bridge/opendeaf_bridge/doc_api.py) 与 [`firewall.py`](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/packages/doc_translator/opendeaf_doc_translator/ingest/firewall.py)。

| 状态码 | 触发原因 |
| --- | --- |
| `400` | 不支持的扩展名、MIME 类型不匹配、损坏的 DOCX 或 PDF 文件，或指定被拦截的 `pdf_backend`（例如 `pymupdf`、`mineru`） |
| `413` | 上传文件超过 10 MiB、DOCX 解压后超限，或提取的文本过长 |
| `422` | `/api/v3/doc/translate` 的 `text` 为空、仅含空格、超过 1,000,000 个字符，或 JSON 字段无效 |
| `502` | 已配置的可选 OCR、VLM 或 ASR 后端返回无效响应 |
| `503` | 请求所需的可选媒体或 OCR 后端未安装，或受本地回环隐私策略拦截 |
