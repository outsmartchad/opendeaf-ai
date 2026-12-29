## 从文本生成手语草稿

请在 `127.0.0.1:8731` 启动公开版桥接服务，并准备 `curl` 和 `jq`。以下示例不设置 `OPENDEAF_LLM_BASE_URL`，直接使用本地规划器。[公开版桥接服务启动方式](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/services/bridge/README.md#quickstart)

提交一句文本，以及自定义短语表中的一条示例。

```sh
curl -fsS http://127.0.0.1:8731/api/plan-sign \
  -H 'Content-Type: application/json' --data-binary @- <<'JSON' |
{
  "text": "I drink water.",
  "spoken_language": "en",
  "written_script": "zh-Hant-HK",
  "sign_language": "hksl",
  "known_phrases": [{
    "id": "water-example",
    "signLanguage": "hksl",
    "meaningEn": "I drink water.",
    "meaningYue": "我飲水。",
    "meaningZh": "我喝水。",
    "glossHint": "DRINK_WATER"
  }]
}
JSON
  jq -e '{caption, matched_phrase_ids, gloss_sequence, backend, is_high_stakes}'
```

预期字幕为 `我飲水。`，匹配的短语 ID 为 `water-example`，手语标注提示为 `DRINK_WATER`，后端为 `local-fallback`。规划器仅在目标手语的短语中查找归一化后唯一匹配的条目。此例匹配英文文本，再用粤语文本作为字幕。[本地规划器源码](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/services/bridge/opendeaf_bridge/planning.py#L676-L734)

### 分别选择语言和书写形式

- `spoken_language` 表示输入所用的语言，例如英语 `en`、粤语 `yue` 或普通话 `zh`。本地规划器会比对短语中提供的各语言文本。
- `written_script` 指定所需的字幕书写形式。香港书面粤语用 `zh-Hant-HK`，简体中文用 `zh-Hans`，英文用 `en`。
- `sign_language` 指定目标手语和短语匹配范围。香港手语用 `hksl`，中国手语用 `csl`，美国手语用 `asl`，家庭自定义手势用 `family`。

### 找不到匹配短语时

用 `"known_phrases": []` 重试。字幕会保留为 `I drink water.`，规划器按规则返回 `["WATER","I","DRINK"]`，匹配的短语 ID 列表为空。即使匹配到短语，如果该条目缺少所需的书写形式，字幕也会沿用原文。手语标注及面部或头部动作均为草稿提示，应由手语使用者审核后再使用。如果 `is_high_stakes` 为 true，请保留字幕并暂停自动手语输出。[回退规则](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/services/bridge/opendeaf_bridge/planning.py#L612-L734)

端点以 JSON 返回草稿。`text` 去除首尾空白后须为 1 至 4,000 个字符，短语最多 500 条。收到 HTTP 422 时，请移除 `-f` 和 `jq` 筛选后重试，以查看错误详情。配置可选语言模型后，如果后端调用失败，仍可能返回本地草稿。请查看 `backend`，并对照 `caption` 阅读任何 `llm_suggestion`。[文本限制](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/services/bridge/opendeaf_bridge/planning.py#L15-L21) · [短语限制](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/services/bridge/opendeaf_bridge/planning.py#L72-L87) · [桥接端点](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/services/bridge/opendeaf_bridge/main.py#L243-L284)
