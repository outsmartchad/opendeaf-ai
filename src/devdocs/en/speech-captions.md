## Speech to captions and a sign draft

Run the public bridge on `127.0.0.1:8731` and have `curl` and `jq` available. For transcription, start the bridge with `OPENDEAF_ASR_BACKEND=openai-compatible` and `OPENDEAF_ASR_BASE_URL=http://127.0.0.1:9000/v1` if your local ASR server listens there. Set `OPENDEAF_ASR_MODEL` to the model your server expects if it differs from `whisper-1`. [Public bridge setup](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/services/bridge/README.md#quickstart)

### Transcribe a short recording

Save a short English recording as `sample.wav` in your working directory.

```sh
curl -fsS http://127.0.0.1:8731/api/asr \
  -F 'file=@./sample.wav;type=audio/wav' -F 'language=en' \
  -o transcript.json &&
  jq '{status, text}' transcript.json
```

Expect `status: ok` and plain transcript text without cue timestamps. Review and, if needed, correct the `text` value in `transcript.json`. Then request a sign draft from the reviewed text.

```sh
if payload=$(jq -ec 'select(.status == "ok" and (.text | length > 0))
  | {text, spoken_language: "en", written_script: "en", sign_language: "hksl"}' transcript.json)
then
  curl -fsS http://127.0.0.1:8731/api/plan-sign \
    -H 'Content-Type: application/json' --data-binary "$payload"
fi
```

Use `caption` for display and review the sign draft before use. With no ASR URL configured, the upload returns HTTP 200 with `status: unconfigured` and an empty transcript. You can type the caption and submit it as text to the planner. For `no_speech`, try a clearer clip or type the caption. For HTTP 502, check that the ASR server is running and that its URL and adapter match. With ASR configured, HTTP 413 means the recording exceeds 10 MiB and HTTP 415 signals an empty upload or unsupported audio MIME type. [Transcription endpoint source](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/services/bridge/opendeaf_bridge/main.py#L338-L415)

### Use an existing caption file

Send a UTF-8 SRT or WebVTT file to the timed caption route. The example uses a local planning tier and works with ASR unset.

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

Expect one JSON segment from 1 to 2.25 seconds. Keep the cue visible if `abstain` is true. For HTTP 400, check the file extension, WebVTT header and cue times. For HTTP 413, shorten cues over 4,000 characters or split files over 2 MiB or 1,000 cues. [Subtitle parser](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/packages/doc_translator/opendeaf_doc_translator/multimodal.py#L338-L386) · [Timed response source](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/services/bridge/opendeaf_bridge/doc_api.py#L889-L926)
