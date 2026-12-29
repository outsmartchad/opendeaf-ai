## Sign language capability matrix

The public model releases focus on Hong Kong Sign Language. The table separates accepted codes in the neural runtime from published language-specific assets. An input language or a menu label tells you little about sentence comprehension.

| Code | Language | Neural runtime | Public OpenDeaf lexicon | Negation rules in code |
| --- | --- | --- | --- | --- |
| `HKSL` | Hong Kong Sign Language | Accepted | 3,500 entries, 3,183 clips in the v3 index | Document verifier blocks negative headshake |
| `ASL` | American Sign Language | Accepted | No dedicated release found | `asl_headshake` flag |
| `CSL` | Chinese Sign Language | Accepted | No dedicated release found | `csl_lexical_or_headshake` flag |
| `BSL` | British Sign Language | Rejected | No dedicated release found | None in `planning.py` |
| `TSL` | Taiwan Sign Language | Rejected | No dedicated release found | None in `planning.py` |
| `IS` | International Sign | Rejected | No dedicated release found | None in `planning.py` |

**Endpoint differences.** The document route accepts `bsl` alongside `hksl`, `asl` and `csl`. The neural runtime excludes `bsl`. The older `/api/plan-sign` and `/api/chat` paths may return `[HEADSHAKE_NEG]` even for HKSL. Keep those draft tags separate from verified document controls.

Inspect the allowlist in [neural_runtime.py](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/services/bridge/opendeaf_bridge/neural_runtime.py), negation flags in [planning.py](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/services/bridge/opendeaf_bridge/planning.py), and web constants in [domain.ts](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/apps/family-chat/src/domain.ts).

## Word lookup and sentence translation

Treat these three capabilities as separate layers.

- **UI code and word lookup.** Menus, starter phrases, and the [charter](https://opendeaf.ai/charter/) may display `HKSL`, `ASL`, `BSL`, `CSL`, `TSL`, and `IS`. Showing a code or playing a starter clip supports navigation and lookup. [starterPhrases.ts](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/apps/family-chat/src/phrase-match/starterPhrases.ts) notes that bundled demo motions are family phrases with multilingual captions.
- **Multilingual input classification.** Planner cards report 60-language status probes (`opendeaf-app-24`) over spoken and written text. That score measures input clause status recognition.
- **Language-specific sentence translation.** Accurate 3D signing requires a target lexicon, spatial grammar, non-manual markers, and native Deaf signer review. Public artifacts center on HKSL and carry `"human_or_deaf_validation": false`.

## Public Scope and Research Sources

[OpenDeaf on Hugging Face](https://huggingface.co/OpenDeaf) hosts zero public datasets. [hk_hksl.yaml](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/scripts/data_engine/configs/hk_hksl.yaml) marks CUHK CSLDS, SLCO, and TVB-HKSL-News as Tier C research or MOU-only sources. Private research vocabularies and recordings remain outside public releases. HKSL blind review runs at [opendeaf.ai/eval](https://opendeaf.ai/eval/).
