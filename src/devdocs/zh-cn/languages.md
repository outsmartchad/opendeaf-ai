## 手语支持能力矩阵

公开模型以香港手语为主。下表分别列出神经运行时接受的代码及已公开的各手语专用资源。输入语言和菜单选项无法证明使用者能看懂完整句子。

| 代码 | 手语名称 | 神经运行时 | OpenDeaf 公开词库 | 代码中的否定规则 |
| --- | --- | --- | --- | --- |
| `HKSL` | 香港手语 | 接受 | v3 索引有 3,500 个条目、3,183 个片段 | 文档验证器禁用摇头否定 |
| `ASL` | 美国手语 | 接受 | 未找到专用版本 | `planning.py` 内设 `asl_headshake` 标记 |
| `CSL` | 中国手语 | 接受 | 未找到专用版本 | `planning.py` 内设 `csl_lexical_or_headshake` 标记 |
| `BSL` | 英国手语 | 拒绝 | 未找到专用版本 | 公开 `planning.py` 未实现 |
| `TSL` | 台湾手语 | 拒绝 | 未找到专用版本 | 公开 `planning.py` 未实现 |
| `IS` | 国际手语 | 拒绝 | 未找到专用版本 | 公开 `planning.py` 未实现 |

**接口差异。** 文档接口接受 `hksl`、`asl`、`csl` 和 `bsl`，神经运行时不接受 `bsl`。旧版 `/api/plan-sign` 和 `/api/chat` 即使在 HKSL 模式下也可能返回 `[HEADSHAKE_NEG]`。请将草稿中的标记与文档验证器检查过的控制信号分开处理。

开发者可直接查看 [neural_runtime.py](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/services/bridge/opendeaf_bridge/neural_runtime.py) 中的白名单、[planning.py](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/services/bridge/opendeaf_bridge/planning.py) 的否定标记，以及 [domain.ts](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/apps/family-chat/src/domain.ts) 的网页端常量。

## 词汇查询与句子翻译

规划产品功能时，请将以下三层能力分开评估。

- **界面代码与词汇查询。** 菜单、入门短语或[宪章页面](https://opendeaf.ai/charter/)等文档可以列出 `HKSL`、`ASL`、`BSL`、`CSL`、`TSL` 和 `IS`。显示语言代码或者匹配预设短语，用途属于导航与示例查词。[starterPhrases.ts](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/apps/family-chat/src/phrase-match/starterPhrases.ts) 注释写明，内置示例动作属于附带多语字幕的家庭短语。
- **多语文本状态分类。** 规划器模型卡列出了 60 语种语法状态测试（`opendeaf-app-24`），用于衡量书面文本的事件状态识别能力，范围限于输入文本分类。
- **指定手语的句子翻译。** 自然准确的 3D 手语输出需要目标手语专属词库、空间语法、非手控标记，以及母语聋人手语使用者的验证。目前公开文件集中在 HKSL，而且状态依然标记为 `"human_or_deaf_validation": false`。

## 公开范围与研究资料界线

[OpenDeaf Hugging Face 组织页面](https://huggingface.co/OpenDeaf) 目前公开的数据集数量为零。[hk_hksl.yaml](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/scripts/data_engine/configs/hk_hksl.yaml) 将香港中文大学手语及聋人研究中心、SLCO 及无线新闻手语等学术或机构资源归类为 C 级研究或须签署备忘录的数据。私人或受限制的研究词库与视频不属于公开产品。香港手语社群盲测位于 [opendeaf.ai/eval](https://opendeaf.ai/eval/)。
