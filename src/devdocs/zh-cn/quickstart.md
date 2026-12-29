## 前置条件与安装

OpenDeaf 支持在 Python 3.11 或更高版本中本地离线运行文档规划。独立软件包 [`opendeaf-doc-translator`](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/packages/doc_translator/pyproject.toml) 仅依赖 `pydantic`，无需 API 密钥、云端账号、GPU 或下载模型权重。

在 Bash 或 Zsh 中执行以下命令，获取本指南测试过的版本，并在虚拟环境中安装软件包。

```sh
git clone https://github.com/OpenDeaf/opendeaf.git
cd opendeaf
git checkout --detach bea8d48cef752f70f6f0f5641aa316f49dbd4d70
python3 -m venv .venv
source .venv/bin/activate
pip install -e ./packages/doc_translator
```

## 检查前三个子句

在同一终端粘贴以下命令。这则通知先列出金额，再说明登记条件，最后提示读者切勿重复申请。

```sh
python - <<'PY'
from opendeaf_doc_translator import TwoTierRouter, ingest_txt
text = "長者醫療券每年金額為 HK$2,000；如尚未登記，切勿提交重複申請。"
result = TwoTierRouter().translate(ingest_txt(text, domain="civic_gov"))
print([c.status for c in result.plan.clauses])
PY
```

预期结果

```text
['ASSERTED', 'NOT_YET', 'PROHIBITED']
```

## 查看完整规划

使用 [`ingest_txt`](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/packages/doc_translator/opendeaf_doc_translator/ingest/markup.py) 和 [`TwoTierRouter`](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/packages/doc_translator/opendeaf_doc_translator/router.py)，将简短的公共通知解析为经过校验的子句规划。

```python
import json
from opendeaf_doc_translator import TwoTierRouter, ingest_txt

text = "長者醫療券每年金額為 HK$2,000；如尚未登記，切勿提交重複申請。"
doc = ingest_txt(text, domain="civic_gov")
result = TwoTierRouter().translate(doc)

print(json.dumps({
    "source_sha256": result.document.sha256,
    "selected_tier": result.routing.selected_tier,
    "verification_passed": result.verification.passed,
    "gate_action": result.gate.action,
    "quantities": [
        {
            "surface": q.surface,
            "value": f"{q.value_num}/{q.value_den}",
            "unit": q.unit_canonical,
            "glosses": list(q.glosses),
        }
        for q in result.ledger.quantities
    ],
    "clauses": [
        {
            "id": c.clause_id,
            "status": c.status,
            "text": result.document.slice_span(c.source_span),
            "glosses": [u.gloss for u in c.sign_units],
            "use_headshake": c.nmm.use_headshake,
        }
        for c in result.plan.clauses
    ],
}, ensure_ascii=False, indent=2))
```

运行上述脚本会输出确定性 JSON 结果，包含原文 SHA-256 摘要、精确有理数金额解析（`2000/1` `HKD`）、六分类子句状态标签（`ASSERTED`、`NOT_YET`、`PROHIBITED`）以及香港手语（HKSL）词汇标记。

```json
{
  "source_sha256": "62cc586ef8d31dd62011687fe6bf434961cfe27b5489f6a0db355bfd5eeb2945",
  "selected_tier": "tier2_pro_doc",
  "verification_passed": true,
  "gate_action": "emit",
  "quantities": [
    {
      "surface": "HK$2,000",
      "value": "2000/1",
      "unit": "HKD",
      "glosses": ["二", "千_UNIT", "港元"]
    }
  ],
  "clauses": [
    {
      "id": "c_1",
      "status": "ASSERTED",
      "text": "長者醫療券每年金額為 HK$2,000",
      "glosses": ["IX_L1", "長者", "二", "千_UNIT", "港元", "醫療券", "每年金額為"],
      "use_headshake": false
    },
    {
      "id": "c_2",
      "status": "NOT_YET",
      "text": "如尚未登記",
      "glosses": ["如", "登記", "未"],
      "use_headshake": false
    },
    {
      "id": "c_3",
      "status": "PROHIBITED",
      "text": "切勿提交重複申請",
      "glosses": ["申請", "提交重複", "不可以"],
      "use_headshake": false
    }
  ]
}
```

## 结构化规划与 3D 动作

本快速入门输出的是结构化文本与 JSON 规划数据包（`SourceDocument`、`SourceLedger`、`ClausePlanV2` 和 `VerificationReport`）。每个子句均附带字符偏移量、精确有理数数值、词汇标记（gloss）以及非手动标记字段，并由 [`BidirectionalVerifier`](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/packages/doc_translator/opendeaf_doc_translator/verifier.py) 完成核验。

`TwoTierRouter` 根据文档风险和结构选择规划层级。普通领域的简短单句会路由到 `tier0_deterministic`，政务、医疗与法律领域则直接进入 `tier2_pro_doc`，在未配置外部服务器时使用确定性回退逻辑。六项确定性规则（V1 至 V6）分别校验六分类极性状态、有理数数值往返一致性、子句嵌套顺序、3D 空间指代间距、香港手语非手动标记规则（`use_headshake` 保持 `false`），以及 SHA-256 原文溯源与防静默截断保护。

连续 3D 虚拟人动作（基于 `opendeaf.vrm55.v1` 骨架的 `.od3m` 二进制帧）属于独立运行时层，需要额外加载动作模型检查点（`OpenDeaf1-Motion-32M-Fast` 和 `OpenDeaf1-VAE-10M`）。词汇序列与规则检查属于结构化中间规划。完整的香港手语表达需要空间语法、面部表情与聋人社群审核。仓库当前标记 `"human_or_deaf_validation": false`，医疗、法律、金融与紧急场景请务必由具备资质的人工手语传译员负责沟通。

## 运行软件包测试

安装测试依赖并运行单元测试套件，确认本地环境正常。

```sh
pip install -e "./packages/doc_translator[dev]"
pytest packages/doc_translator/tests
```

未安装 `pypdf` 或 `Pillow` 时，可选的 PDF 与图像测试会自动跳过。
