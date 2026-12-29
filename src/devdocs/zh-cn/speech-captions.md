## 从语音生成字幕和手语草稿

请在 `127.0.0.1:8731` 启动公开版桥接服务，并准备 `curl` 和 `jq`。如果本地语音识别服务在 `http://127.0.0.1:9000/v1` 提供 OpenAI 兼容接口，请以 `OPENDEAF_ASR_BACKEND=openai-compatible` 和 `OPENDEAF_ASR_BASE_URL=http://127.0.0.1:9000/v1` 启动桥接服务。如果服务使用的模型与 `whisper-1` 不同，请通过 `OPENDEAF_ASR_MODEL` 指定模型。[公开版桥接服务启动方式](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/services/bridge/README.md#quickstart)

### 转写短录音

将一段简短的英语录音保存到当前目录，命名为 `sample.wav`。

```sh
curl -fsS http://127.0.0.1:8731/api/asr \
  -F 'file=@./sample.wav;type=audio/wav' -F 'language=en' \
  -o transcript.json &&
  jq '{status, text}' transcript.json
```

成功时会收到 `status: ok` 和不含字幕时间码的转写文本。请检查 `transcript.json` 中的 `text`，必要时直接更正，再用核对后的文本请求手语草稿。

```sh
if payload=$(jq -ec 'select(.status == "ok" and (.text | length > 0))
  | {text, spoken_language: "en", written_script: "en", sign_language: "hksl"}' transcript.json)
then
  curl -fsS http://127.0.0.1:8731/api/plan-sign \
    -H 'Content-Type: application/json' --data-binary "$payload"
fi
```

用 `caption` 显示字幕，并在使用前审核手语草稿。如果未设置语音识别服务地址，上传会返回 HTTP 200、`status: unconfigured` 和空的转写文本。可以手动输入字幕，再以文本形式提交给规划器。如果收到 `no_speech`，可换用更清晰的录音或手动输入字幕。收到 HTTP 502 时，请检查语音识别服务是否已启动，以及地址是否与所选接口匹配。已配置语音识别时，HTTP 413 表示录音超过 10 MiB，HTTP 415 表示文件为空或音频 MIME 类型不受支持。[转写端点源码](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/services/bridge/opendeaf_bridge/main.py#L338-L415)

### 使用现有字幕文件

将 UTF-8 编码的 SRT 或 WebVTT 文件提交到处理时间码的字幕端点。以下示例使用本地规划层级，无需配置语音识别。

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

预期收到一个从第 1 秒到第 2.25 秒的 JSON 字幕片段。如果 `abstain` 为 true，请保留该段字幕。收到 HTTP 400 时，请检查扩展名、WebVTT 文件头及字幕时间码。收到 HTTP 413 时，请缩短超过 4,000 个字符的字幕片段，或拆分超过 2 MiB 或 1,000 个字幕片段的文件。[字幕解析器](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/packages/doc_translator/opendeaf_doc_translator/multimodal.py#L338-L386) · [时间轴响应源码](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/services/bridge/opendeaf_bridge/doc_api.py#L889-L926)
