## Load the documentation

Use [llms.txt](https://opendeaf.ai/docs/llms.txt) as a page index. [llms-full.txt](https://opendeaf.ai/docs/llms-full.txt) contains all guides in one file. Each page also has a **Copy page** button for Markdown. For HTTP clients, use the [OpenAPI snapshot](https://opendeaf.ai/docs/openapi.json) or fetch `/openapi.json` from a running bridge to match the installed version. WebSockets have a separate wire protocol.

```sh
curl -fsSL https://opendeaf.ai/docs/llms.txt
curl -fsSL https://opendeaf.ai/docs/rest-api.md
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
