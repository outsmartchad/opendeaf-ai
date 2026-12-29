## Search and copy a source

Press **⌘ K** or **Ctrl K** and enter a question. Use the arrow keys to select a section. **Copy for AI** puts your question, the selected text and its link on the clipboard. Review them before pasting into an assistant.

If your browser already has a compatible local model, **Find with on-device AI** can suggest a section from its heading. The button only appears when the model is available. You can always search by keyword. Neither search mode sends your question to a server.

## Load the documentation

Use [llms.txt](https://docs.opendeaf.ai/llms.txt) as a page index. [llms-full.txt](https://docs.opendeaf.ai/llms-full.txt) contains all guides in one file. Each page also has a **Copy page** button for Markdown. For HTTP clients, use the [OpenAPI snapshot](https://docs.opendeaf.ai/openapi.json) or fetch `/openapi.json` from a running bridge to match the installed version. WebSockets have a separate wire protocol.

```sh
curl -fsSL https://docs.opendeaf.ai/llms.txt
curl -fsSL https://docs.opendeaf.ai/rest-api.md
```

## Try an integration task

Paste this prompt into your coding assistant with the REST and document guides.

```text
Write a Python client for my local OpenDeaf bridge on 127.0.0.1:8731.
Use only the standard library. Check /api/v3/doc/health first.
Send a short test notice to /api/v3/doc/translate. Print the clause statuses.
If a required field is missing, verification fails, abstain is true, or
frames_emitted_allowed is false, return the source text and stop.
Test both a consistent notice and a bilingual notice with conflicting numbers.
Do not send text to external services.
```

## Check the proposed code

Run the examples locally with invented text. Check imports against the public repository. The bridge has an HTTP API. There is no required hosted MCP server or published `@opendeaf/sdk` dependency for these examples.
