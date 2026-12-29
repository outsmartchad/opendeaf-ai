## What the bridge returns

A **sign plan** describes how to express a message. A **motion stream** supplies the frames an avatar plays. You can inspect a plan on a laptop with no model files installed. The bridge can also replay diagnostic motion to test a renderer.

With the bridge running locally, check the document service.

```sh
curl -fsS http://127.0.0.1:8731/api/v3/doc/health
```

The response should include `"status": "ok"` and the formats your installation can read. Check `GET /api/v3/status` separately for `can_synthesize` before you request new motion.

## Before you publish

Start with Hong Kong Sign Language (HKSL). Coverage varies by language and by component. Keep the original text available if a plan is incomplete or the system abstains. Test comprehension with fluent signers before using generated output for public information.
