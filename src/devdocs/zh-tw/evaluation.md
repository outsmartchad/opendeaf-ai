## 本機實用測試

評估模型輸出前，可先執行程式碼儲存庫內的自動化測試及檔案完整性檢查。文件驗證器及授權防火牆的測試毋須 GPU 或付費 API 金鑰。

```sh
python3 -m venv .venv && source .venv/bin/activate
pip install -e ".[dev]"
pytest packages/doc_translator/tests
PYTHONPATH=.:packages/pose/python:models/opendeaf-motion \
  pytest scripts/data_engine/test_data_engine.py
```

[文件驗證器](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/packages/doc_translator/opendeaf_doc_translator/verifier.py) 在輸出動作影格前執行六項確定性檢查，涵蓋 `Status6` 語義守恆（V1）、精確分數、數量及編號（V2）、字元區間及時間順序（V3）、空間定位及角色方向（V4）、HKSL 非手控標記（V5），以及來源雜湊及截斷（V6）。V5 對 HKSL 文件規劃要求 `use_headshake=False`，並拒絕搖頭提示。舊版 `/api/plan-sign` 及 `/api/chat` 仍可在規劃中回傳 `[HEADSHAKE_NEG]`。在 `civic_gov`、`medical` 及 `legal` 模式下，任何檢查失敗均會觸發 `HighStakesAbstentionGate`，回傳 `abstain_to_human` 並禁止輸出動作影格。

## 評測指標與評測收據欄位

規劃器模型卡公布 `status-26`（粵語六類狀態）、`app-24`（涵蓋 60 種輸入語言的狀態測試）、`held107` 及 `extra833`（指向性事件抽取）的自動化分數。動作模型卡則列出平均每關節位置誤差（MPJPE，毫米）、檢索 `R@1` 及自穿插深度。這些指標的範圍限於指定的規劃或動作測試，無法判定目標手語的完整句子是否易懂。

三款公開規劃器的 `eval_receipt.json` 均載有相同的安全及輸出權限欄位。

- `human_or_deaf_validation` 為 `false`。所有模型均為研究預覽，尚未經以相應手語為母語的聾人驗證理解度。
- `allow_motion`、`allow_release`、`allow_speech` 及 `verified_sign_plan` 均為 `false`。
- [0.8B 收據](https://huggingface.co/OpenDeaf/OpenDeaf1-0.8B/blob/main/eval_receipt.json)、[4B 收據](https://huggingface.co/OpenDeaf/OpenDeaf1-4B/blob/main/eval_receipt.json) 及 [35B 收據](https://huggingface.co/OpenDeaf/OpenDeaf1-35B-A3B-Pro/blob/main/eval_receipt.json) 的 `policy` 欄位均為 `"research_noncommercial"`。

可在[無字幕盲測工作室](https://opendeaf.ai/zh-tw/eval/)評估手語片段。評分只儲存在瀏覽器的 `localStorage`，並可在本機匯出附有 SHA-256 雜湊的評測收據（`opendeaf.deaf_blind_eval.v1`）。

## 各類檔案的授權與署名

動作權重涉及非商業上游資料。重用或再發布任何元件前，請逐一核對檔案的公開條款及上游資料的使用限制。

| 檔案類別 | 公開授權標示 | 來源連結 |
| --- | --- | --- |
| GitHub 原始碼 | Apache-2.0 | [LICENSE](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/LICENSE) |
| 規劃器檔案（`0.8B`、`0.8B-ONNX`、`4B`、`35B-A3B-Pro`） | 模型卡標示 `apache-2.0`，評測收據的 `policy` 欄位標示 `research_noncommercial` | [OpenDeaf1-0.8B](https://huggingface.co/OpenDeaf/OpenDeaf1-0.8B) |
| 動作模型權重（`Motion-32M-Fast`、`VAE-10M`） | 模型卡的授權欄位標示 `other`，並列明採用 `CC BY-NC 4.0` 的上游資料 SignVerse-2M。隨附 `LICENSE` 檔案載有 Apache-2.0 條款 | [Motion-32M-Fast](https://huggingface.co/OpenDeaf/OpenDeaf1-Motion-32M-Fast)、[VAE-10M](https://huggingface.co/OpenDeaf/OpenDeaf1-VAE-10M) |
| 隨附 Tesseract OCR 語言檔（`webgpu/tessdata/`） | 清單標示 Apache-2.0 | [webgpu_manifest.json](https://huggingface.co/OpenDeaf/OpenDeaf1-0.8B/blob/main/webgpu/webgpu_manifest.json) |
| 選配 VRM 手語角色（`OpenDeaf_Sam.vrm`、`OpenDeaf_Amy.vrm`） | 檔案內嵌的非商業及禁止修改或再發布標記，與 TLTMedia 的 CC BY 4.0 聲明有衝突 | [CREDITS.md](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/apps/ios/OpenDeaf/Resources/CREDITS.md) |
| 訓練資料防火牆（A–D 級） | 程式碼按寬鬆授權、相同方式分享、非商業研究及禁用劃分資料來源 | [license_guard.py](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/scripts/data_engine/license_guard.py)、[資料與倫理憲章](https://opendeaf.ai/zh-tw/charter/) |

## 限制與已知差異

生成的手語屬輔助研究預覽。醫療、法律、金融及緊急溝通須由合資格的真人手語傳譯員負責。[資料與倫理憲章](https://opendeaf.ai/zh-tw/charter/)記載，流動應用程式的遙測預設關閉。Chrome 擴充功能的補充條款則列明，去識別化語句分享預設開啟，並提供一鍵關閉選項及 `X-OpenDeaf-No-Training: 1` 標頭。
