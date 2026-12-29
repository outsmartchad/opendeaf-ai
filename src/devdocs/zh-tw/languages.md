## 公開手語支援一覽

OpenDeaf 公開版本以香港手語（HKSL）為核心。介面選項及 API 接受的語言代碼只反映介面或請求格式的支援範圍。評估句子翻譯能力時，須查核各手語的公開詞庫、句子驗證結果及動作證據。

| 代碼 | 手語名稱 | 公開程式碼狀態 | 公開詞庫及評測資料 | 否定規則 |
| --- | --- | --- | --- | --- |
| `HKSL` | 香港手語 | 神經執行環境及文件端點均接受 | HKSL 詞庫 v3（JSON 記錄 `3500` 個條目及 `3183` 段動作片段）及自動化評測收據 | 文件驗證器禁止以搖頭標記否定，並檢查否定子句的頭部後傾標記 |
| `ASL` | 美國手語 | 神經執行環境及文件端點均接受 | OpenDeaf 公開發布未見專用詞庫、句子驗證或動作評測 | `planning.py` 設有 `asl_headshake` 標記 |
| `CSL` | 中國手語 | 神經執行環境及文件端點均接受 | OpenDeaf 公開發布未見專用詞庫、句子驗證或動作評測 | `planning.py` 設有 `csl_lexical_or_headshake` 標記 |
| `BSL` | 英國手語 | 神經執行環境拒絕 `bsl`，文件端點接受 | OpenDeaf 公開發布未見專用詞庫、句子驗證或動作評測 | `planning.py` 未提供專用規則 |
| `TSL` | 台灣手語 | 神經執行環境及文件端點均拒絕 | OpenDeaf 公開發布未見專用詞庫、句子驗證或動作評測 | `planning.py` 未提供專用規則 |
| `IS` | 國際手語 | 神經執行環境及文件端點均拒絕 | OpenDeaf 公開發布未見專用詞庫、句子驗證或動作評測 | `planning.py` 未提供專用規則 |

神經執行環境的允許清單見 [neural_runtime.py](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/services/bridge/opendeaf_bridge/neural_runtime.py)，文件端點 `POST /api/v3/doc/translate` 接受的代碼見 [doc_api.py](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/services/bridge/opendeaf_bridge/doc_api.py)。舊版 `/api/plan-sign` 和 `/api/chat` 仍可在回傳的規劃中包含 `[HEADSHAKE_NEG]`。否定標記及網頁介面常數分別見 [planning.py](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/services/bridge/opendeaf_bridge/planning.py) 和 [domain.ts](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/apps/family-chat/src/domain.ts)。

## 詞彙查詢與句子翻譯

公開資料涵蓋詞彙示範、輸入文字分類及目標手語的有限動作片段。

- **介面代碼與詞彙查詢。** 選單、入門短語或[資料與倫理憲章](https://opendeaf.ai/zh-tw/charter/)可能列出 `HKSL`、`ASL`、`BSL`、`CSL`、`TSL` 及 `IS`。[starterPhrases.ts](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/apps/family-chat/src/phrase-match/starterPhrases.ts) 的內建家庭短語動作為合成示範，附有多語字幕。各手語的公開詞庫情況見上表。
- **多語文字狀態分類。** 規劃器模型卡所列的 `opendeaf-app-24` 涵蓋 60 種輸入語言，測試純文字的事件狀態辨識。API 接受語言代碼，並不代表模型已接受該手語的句子訓練。
- **目標手語的句子與動作。** HKSL 的公開片段提供有限的詞彙動作證據。文件驗證器檢查規劃是否保留來源語義，自動化測試則量度規劃或動作的指定指標。完整句子是否自然、準確及易懂，仍須由以相應手語為母語的聾人評估。目前所有模型均屬研究預覽，`human_or_deaf_validation` 為 `false`。

## 公開範圍與研究資料界線

[OpenDeaf Hugging Face 機構頁面](https://huggingface.co/OpenDeaf) 目前並無公開資料集。[hk_hksl.yaml](https://github.com/OpenDeaf/opendeaf/blob/bea8d48cef752f70f6f0f5641aa316f49dbd4d70/scripts/data_engine/configs/hk_hksl.yaml) 將香港中文大學手語及聾人研究中心、SLCO 及無綫新聞手語等資源列為 C 級，限於研究或評測，部分須簽署諒解備忘錄。私人或受限的詞庫及錄像不隨公開版本發布。香港手語社群可參與[無字幕盲測](https://opendeaf.ai/zh-tw/eval/)。
