## 本地实用测试

评估模型输出之前，可以先运行代码仓库内置的自动化测试和完整性校验。文档验证器与授权防火墙测试无需 GPU 或付费 API 密钥。

```sh
python3 -m venv .venv && source .venv/bin/activate
pip install -e ".[dev]"
pytest packages/doc_translator/tests
PYTHONPATH=.:packages/pose/python:models/opendeaf-motion \
  pytest scripts/data_engine/test_data_engine.py
```

[确定性验证器](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/packages/doc_translator/opendeaf_doc_translator/verifier.py) 在输出动作帧前检查六项规则，包括 `Status6` 语义守恒（V1）、精确分数数量与编号（V2）、字符区间与时间顺序（V3）、空间位置间距（V4）、HKSL 非手控标记安全与 `use_headshake=False`（V5），以及来源哈希与截断检查（V6）。在 `civic_gov`、`medical` 和 `legal` 模式下，任何规则失败都会触发 `HighStakesAbstentionGate` 并返回 `abstain_to_human`，输出帧为零。

## 指标含义与收据权限标记

规划器模型卡列出 `status-26`（粤语六分类状态）、`app-24`（60 语种状态测试）、`held107` 与 `extra833`（指向性事件抽取）的自动化分数。动作模型卡则报告关节误差 MPJPE（毫米）、检索 `R@1` 与自穿插深度。

三款公开规划器的 `eval_receipt.json` 都包含相同的安全权限标记。

- `human_or_deaf_validation` 为 `false`。自动化指标仅用于追踪工程退步，未代表已完成母语聋人理解验证。
- `allow_motion`、`allow_release`、`allow_speech` 与 `verified_sign_plan` 全部为 `false`。
- [0.8B 收据](https://huggingface.co/OpenDeaf/OpenDeaf1-0.8B/blob/main/eval_receipt.json)、[4B 收据](https://huggingface.co/OpenDeaf/OpenDeaf1-4B/blob/main/eval_receipt.json) 与 [35B 收据](https://huggingface.co/OpenDeaf/OpenDeaf1-35B-A3B-Pro/blob/main/eval_receipt.json) 中的 `policy` 字段均标记为 `"research_noncommercial"`。

人工观感评测可使用无字幕的[盲测工作室](https://opendeaf.ai/eval/)。评分仅保存在浏览器 `localStorage`，并可在本地导出 SHA-256 哈希收据（`opendeaf.deaf_blind_eval.v1`）。

## 各类文件的授权与署名

再分发任何组件之前，请逐一核对该文件的公开条款。下表仅整理公开元数据供工程核查，不构成法律意见或一揽子授权保证。

| 文件类别 | 公开授权标示 | 来源链接 |
| --- | --- | --- |
| GitHub 源代码 | Apache-2.0 | [LICENSE](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/LICENSE) |
| 规划器文件（`0.8B`、`0.8B-ONNX`、`4B`、`35B-A3B-Pro`） | 模型卡标示 `apache-2.0`，评测收据 `policy` 标示 `research_noncommercial` | [OpenDeaf1-0.8B](https://huggingface.co/OpenDeaf/OpenDeaf1-0.8B) |
| 动作模型权重（`Motion-32M-Fast`、`VAE-10M`） | 模型卡元数据为 `other` 并注明 SignVerse-2M（`CC BY-NC 4.0`），原始 `LICENSE` 文件内容为 Apache-2.0 | [Motion-32M-Fast](https://huggingface.co/OpenDeaf/OpenDeaf1-Motion-32M-Fast)、[VAE-10M](https://huggingface.co/OpenDeaf/OpenDeaf1-VAE-10M) |
| 随附 Tesseract OCR 语言文件（`webgpu/tessdata/`） | 清单标示 Apache-2.0 | [webgpu_manifest.json](https://huggingface.co/OpenDeaf/OpenDeaf1-0.8B/blob/main/webgpu/webgpu_manifest.json) |
| 可选 VRM 手语角色（`OpenDeaf_Sam.vrm`、`OpenDeaf_Amy.vrm`） | 文件内嵌的非商业／禁止修改与再分发标记与 TLTMedia 的 CC BY 4.0 声明存在冲突 | [CREDITS.md](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/apps/ios/OpenDeaf/Resources/CREDITS.md) |
| 训练数据防火墙（A–D 级） | 以代码区分宽松授权、相同方式共享、研究非商业与禁用来源 | [license_guard.py](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/scripts/data_engine/license_guard.py)、[宪章](https://opendeaf.ai/charter/) |

## 限制与已知差异

当前生成的手语属于辅助研究预览，医疗、法律、金融与紧急沟通必须由合格真人手语译员负责。[数据与伦理宪章](https://opendeaf.ai/charter/) 页面还存在一项政策差异。移动应用章节注明遥测默认关闭。Chrome 扩展补充条款写明去识别化语句分享默认开启，并提供一键关闭与 `X-OpenDeaf-No-Training: 1` 请求头。
