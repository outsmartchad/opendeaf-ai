## What time is dinner?

“今晚返屋企食飯，七點，唔係六點。”

In a family chat, that’s a reminder to come home for dinner at seven instead of six.

In [one experiment](https://outsmartchad.com/writing/2026-12-15-opendeaf/#dinner-reading), an early Cantonese text model picked out both times. It marked **seven** as the old time. If we had animated that reading perfectly, you could still have arrived an hour early.

That mistake happened before a single finger moved. So we ask three questions. What did the software understand? What did the avatar actually sign? And what time would you show up?

## Why start in Hong Kong?

OpenDeaf began as a personal research project in Hong Kong. We want families who use Cantonese and HKSL to be able to share a message in the language each person prefers. Our long-term goal is a free app that works in both directions on an ordinary phone or computer, even offline.

The project is in research preview. We publish code and [selected model weights](https://docs.opendeaf.ai/models/) so developers can study the results on their own machines. Each release has its own terms. We haven’t established how much Deaf viewers understand from the generated signing alone.

## Where to begin

Read [our mission](https://docs.opendeaf.ai/mission/) for the choices we want readers to have. Then [follow the dinner message](https://docs.opendeaf.ai/how-it-works/) from words to movement.

If you’re here to build, [run the planner locally](https://docs.opendeaf.ai/quickstart/) or [inspect a sample motion packet](https://docs.opendeaf.ai/inspector/) in your browser. Neither exercise needs model weights.

## What the bridge returns

A **sign plan** describes how to express a message. A **motion stream** supplies the frames an avatar plays. You can inspect a plan on a laptop with no model files installed. The bridge can also replay diagnostic motion to test a renderer.

With the [local bridge](https://docs.opendeaf.ai/self-hosting/) running, check the document service.

```sh
curl -fsS http://127.0.0.1:8731/api/v3/doc/health
```

The response should include `"status": "ok"` and the formats your installation can read. Check `GET /api/v3/status` separately for `can_synthesize` before you request new motion.

## Before you publish

Start with Hong Kong Sign Language (HKSL). Coverage varies by language and by component. Keep the original text available if a plan is incomplete or the system abstains. Test comprehension with fluent signers before using generated output for public information.
