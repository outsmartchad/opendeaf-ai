## 從文字擬備手語草稿

請在 `127.0.0.1:8731` 啟動公開版橋接服務，並準備 `curl` 和 `jq`。以下範例不設定 `OPENDEAF_LLM_BASE_URL`，直接使用本機規劃器。[公開版橋接服務啟動方法](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/services/bridge/README.md#quickstart)

提交一句文字，以及自訂短語表中的一項範例。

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

預期字幕為 `我飲水。`，相符的短語 ID 為 `water-example`，手語標註提示為 `DRINK_WATER`，後端為 `local-fallback`。規劃器只在目標手語的短語中尋找正規化後唯一相符的一項。此例以英文文字配對，再採用粵語文字作字幕。[本機規劃器原始碼](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/services/bridge/opendeaf_bridge/planning.py#L676-L734)

### 分開選擇語言和書寫形式

- `spoken_language` 表示輸入所用的語言，例如英語 `en`、粵語 `yue` 或普通話 `zh`。本機規劃器會比對短語中已提供的各語言文字。
- `written_script` 指定所需的字幕書寫形式。香港書面粵語用 `zh-Hant-HK`，簡體中文用 `zh-Hans`，英文用 `en`。
- `sign_language` 指定目標手語及短語比對範圍。香港手語用 `hksl`，中國手語用 `csl`，美國手語用 `asl`，家庭自訂手勢用 `family`。

### 找不到相符短語時

以 `"known_phrases": []` 重試。字幕會保留為 `I drink water.`，規劃器按規則回傳 `["WATER","I","DRINK"]`，相符的短語 ID 清單為空。即使找到短語，如欠缺所需的書寫形式，字幕亦會沿用原文。手語標註及面部或頭部動作均屬草稿提示，應由手語使用者審閱後再使用。如 `is_high_stakes` 為 true，請保留字幕並暫停自動手語輸出。[備援規則](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/services/bridge/opendeaf_bridge/planning.py#L612-L734)

端點以 JSON 回傳草稿。`text` 去除首尾空白後須有 1 至 4,000 個字元，短語最多 500 項。如收到 HTTP 422，請移除 `-f` 及 `jq` 篩選後重試，以查看錯誤詳情。已設定選用語言模型時，呼叫失敗仍可能回傳本機草稿。請查看 `backend`，並對照 `caption` 閱讀任何 `llm_suggestion`。[文字限制](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/services/bridge/opendeaf_bridge/planning.py#L15-L21) · [短語限制](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/services/bridge/opendeaf_bridge/planning.py#L72-L87) · [橋接端點](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/services/bridge/opendeaf_bridge/main.py#L243-L284)
