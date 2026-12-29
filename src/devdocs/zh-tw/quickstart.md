## 前置條件與安裝

OpenDeaf 可於 Python 3.11 或以上版本本機離線執行文件規劃。獨立套件 [`opendeaf-doc-translator`](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/packages/doc_translator/pyproject.toml) 只需安裝 `pydantic`，毋須 API 金鑰、雲端帳戶、GPU 或下載模型權重。

在 Bash 或 Zsh 執行以下指令，取得本指南測試過的版本，並在虛擬環境中安裝套件。

```sh
git clone https://github.com/OpenDeaf/opendeaf.git
cd opendeaf
git checkout --detach bea8d48cef752f70f6f0f5641aa316f49dbd4d70
python3 -m venv .venv
source .venv/bin/activate
pip install -e ./packages/doc_translator
```

## 檢查首三個子句

在同一個終端機貼上下列指令。這則通告先列出金額，再說明登記條件，最後指示讀者切勿重複申請。

```sh
python - <<'PY'
from opendeaf_doc_translator import TwoTierRouter, ingest_txt
text = "長者醫療券每年金額為 HK$2,000；如尚未登記，切勿提交重複申請。"
result = TwoTierRouter().translate(ingest_txt(text, domain="civic_gov"))
print([c.status for c in result.plan.clauses])
PY
```

預期結果

```text
['ASSERTED', 'NOT_YET', 'PROHIBITED']
```

## 檢視完整規劃

使用 [`ingest_txt`](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/packages/doc_translator/opendeaf_doc_translator/ingest/markup.py) 及 [`TwoTierRouter`](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/packages/doc_translator/opendeaf_doc_translator/router.py)，把簡短的公共通知解析為經檢查的子句規劃。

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

執行上述程式碼後，系統會輸出確定性 JSON 結果，包含原文 SHA-256 摘要、精確有理數金額解析（`2000/1` `HKD`）、六分類子句狀態標籤（`ASSERTED`、`NOT_YET`、`PROHIBITED`）及香港手語（HKSL）詞彙標記。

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

## 結構化規劃與 3D 動作

這個快速入門流程輸出結構化文字與 JSON 規劃結果（`SourceDocument`、`SourceLedger`、`ClausePlanV2` 及 `VerificationReport`）。每個子句均附帶字元偏移量、精確有理數數值、詞彙標記（gloss）及非手動標記設定，並由 [`BidirectionalVerifier`](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/packages/doc_translator/opendeaf_doc_translator/verifier.py) 檢查。

`TwoTierRouter` 會按文件風險及結構選擇規劃層級。一般領域的簡短單句會路由至 `tier0_deterministic`，公共服務、醫療及法律領域則直接進入 `tier2_pro_doc`，於未設定外部伺服器時採用確定性後備邏輯。六項確定性規則（V1 至 V6）分別檢查六分類極性狀態、有理數數值往返一致性、子句巢狀次序、3D 空間指涉距離、香港手語非手動標記規則（`use_headshake` 保持 `false`），以及 SHA-256 原文溯源與防截斷保護。

連續 3D 虛擬人動作（採用 `opendeaf.vrm55.v1` 骨架的 `.od3m` 二進制影格）屬於獨立執行層，需另行載入動作模型檢查點（`OpenDeaf1-Motion-32M-Fast` 及 `OpenDeaf1-VAE-10M`）。詞彙序列與規則驗證屬於結構化中間規劃。完整的香港手語表達需要空間語法、面部表情與聾人社群審核。儲存庫現時標記 `"human_or_deaf_validation": false`，醫療、法律、財務及緊急通訊務必使用合資格人類手語傳譯員。

## 執行套件測試

安裝測試依賴並執行單元測試套件，確認本機環境運作正常。

```sh
pip install -e "./packages/doc_translator[dev]"
pytest packages/doc_translator/tests
```

若本機未安裝 `pypdf` 或 `Pillow`，相關 PDF 與圖片測試會自動略過。
