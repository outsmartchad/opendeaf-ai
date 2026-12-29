## 從語音產生字幕及手語草稿

請在 `127.0.0.1:8731` 啟動公開版橋接服務，並準備 `curl` 和 `jq`。如本機語音辨識服務在 `http://127.0.0.1:9000/v1` 提供 OpenAI 相容介面，請以 `OPENDEAF_ASR_BACKEND=openai-compatible` 及 `OPENDEAF_ASR_BASE_URL=http://127.0.0.1:9000/v1` 啟動橋接服務。如服務採用的模型有別於 `whisper-1`，請以 `OPENDEAF_ASR_MODEL` 指定模型。[公開版橋接服務啟動方法](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/services/bridge/README.md#quickstart)

### 轉錄短錄音

將一段簡短英文錄音以 `sample.wav` 儲存在目前目錄。

```sh
curl -fsS http://127.0.0.1:8731/api/asr \
  -F 'file=@./sample.wav;type=audio/wav' -F 'language=en' \
  -o transcript.json &&
  jq '{status, text}' transcript.json
```

成功時會收到 `status: ok` 及不含字幕時間碼的轉錄文字。請檢閱 `transcript.json` 的 `text`，有需要時直接修正，再以已核對的文字要求產生手語草稿。

```sh
if payload=$(jq -ec 'select(.status == "ok" and (.text | length > 0))
  | {text, spoken_language: "en", written_script: "en", sign_language: "hksl"}' transcript.json)
then
  curl -fsS http://127.0.0.1:8731/api/plan-sign \
    -H 'Content-Type: application/json' --data-binary "$payload"
fi
```

以 `caption` 顯示字幕，並在使用前審閱手語草稿。如未設定語音辨識服務的網址，上載會回傳 HTTP 200、`status: unconfigured` 及空白的轉錄文字。可手動輸入字幕，再以文字提交給規劃器。如收到 `no_speech`，可改用較清晰的錄音或手動輸入字幕。如收到 HTTP 502，請檢查語音辨識服務是否已啟動，以及網址是否配合所選的介面。已設定語音辨識時，HTTP 413 表示錄音超過 10 MiB，HTTP 415 表示檔案為空或音訊 MIME 類型不受支援。[轉錄端點原始碼](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/services/bridge/opendeaf_bridge/main.py#L338-L415)

### 使用現有字幕檔

將 UTF-8 編碼的 SRT 或 WebVTT 檔案提交至處理時間碼的字幕端點。以下範例使用本機規劃層級，無須設定語音辨識。

```sh
cat > sample.vtt <<'VTT'
WEBVTT

00:00:01.000 --> 00:00:02.250
I drink water.
VTT
curl -fsS http://127.0.0.1:8731/api/v3/multimodal/translate \
  -F 'file=@./sample.vtt;type=text/vtt' -F 'language=en' \
  -F 'sign_language=hksl' -F 'tier_hint=tier0' |
  jq -e '.segments[] | {start_s, end_s, text, abstain}'
```

預期會收到一個由第 1 秒至第 2.25 秒的 JSON 字幕片段。如 `abstain` 為 true，請保留該段字幕。如收到 HTTP 400，請檢查副檔名、WebVTT 檔頭及字幕時間碼。如收到 HTTP 413，請縮短超過 4,000 個字元的字幕片段，或分拆超過 2 MiB 或 1,000 個字幕片段的檔案。[字幕剖析器](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/packages/doc_translator/opendeaf_doc_translator/multimodal.py#L338-L386) · [時間軸回應原始碼](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/services/bridge/opendeaf_bridge/doc_api.py#L889-L926)
