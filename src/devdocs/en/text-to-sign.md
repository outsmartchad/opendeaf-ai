## Text to a sign draft

Run the public bridge on `127.0.0.1:8731` and have `curl` and `jq` available. This example uses the local planner with `OPENDEAF_LLM_BASE_URL` unset. [Public bridge setup](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/services/bridge/README.md#quickstart)

Send a sentence and an example entry from your own phrase list.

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

Expect the caption `我飲水。`, match ID `water-example`, gloss hint `DRINK_WATER` and backend `local-fallback`. The planner looks for a unique normalized match among phrases with the requested `sign_language`. Here it uses the English label to match and the Cantonese label for the caption. [Local planner source](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/services/bridge/opendeaf_bridge/planning.py#L676-L734)

### Choose language and script separately

- `spoken_language` describes the input language, such as English (`en`), Cantonese (`yue`) or Mandarin (`zh`). The local matcher checks the supplied labels across languages.
- `written_script` selects the requested caption form. Use `zh-Hant-HK` for written Hong Kong Cantonese, `zh-Hans` for Simplified Chinese or `en` for English.
- `sign_language` selects the target and scopes phrase matching. Use `hksl` for Hong Kong Sign Language, `csl` for Chinese Sign Language, `asl` for American Sign Language or `family` for family signs.

### When there is no match

Retry with `"known_phrases": []`. The caption stays `I drink water.` and the planner returns the rule-based gloss `["WATER","I","DRINK"]` with no matched IDs. The original caption also stays available when a matched entry lacks the requested label. Treat glosses and facial or head-movement cues as draft hints and have a signer review them before use. Keep the caption visible and pause automatic signing when `is_high_stakes` is true. [Fallback rules](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/services/bridge/opendeaf_bridge/planning.py#L612-L734)

The endpoint returns plan JSON. Keep `text` within 1–4,000 characters after trimming and supply at most 500 phrase entries. For HTTP 422, rerun the request without `-f` or the `jq` filter to read the error detail. With an optional LLM, a failed backend call can leave the local draft in place. Check `backend` and read any `llm_suggestion` alongside `caption`. [Request limits](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/services/bridge/opendeaf_bridge/planning.py#L15-L21) · [Phrase limit](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/services/bridge/opendeaf_bridge/planning.py#L72-L87) · [Bridge endpoint](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/services/bridge/opendeaf_bridge/main.py#L243-L284)
