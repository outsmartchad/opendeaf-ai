## 改了甚麼時間？

「食飯時間由六點改到七點呀。」

在[晚飯實驗](https://outsmartchad.com/writing/2026-12-15-opendeaf/zh-hk/#dinner-reading)中，早期的文字模型把**六點**標為原定時間、**改到**標為動作、**七點**標為時間。這三個標記都對。不過，訓練資料中也出現過 30 次完全相同的句式。

當時的實驗只做到文字標記。假如要把這則訊息變成手語，接下來還有哪些地方要檢查？

## 讀懂手語草稿

收到語音訊息，先對照錄音[核對逐字稿](https://docs.opendeaf.ai/zh-tw/speech-captions/)。漏掉一個「唔」字，意思就可能完全相反。如果對方傳來文字，請保留原文。

[文字規劃器](https://docs.opendeaf.ai/zh-tw/text-to-sign/)會以 JSON 傳回草稿。它可以配對已儲存的短語，或建議一組代表手語詞彙的簡短標記（gloss）。以上面的例子來說，要核對草稿有否交代晚飯改在七點。[文件規劃器](https://docs.opendeaf.ai/zh-tw/documents/)亦會核對數字，可以標出互相矛盾的金額。

## 從計劃到手形

動作服務需要另一個請求。裝妥[模型權重](https://docs.opendeaf.ai/zh-tw/models/)後，生成器先預測動作，解碼器再把結果轉成逐幀姿勢。Bridge 以 [OD3M 封包](https://docs.opendeaf.ai/zh-tw/streaming/)串流每秒 30 幀的動作，每幀包含 55 根骨骼的旋轉資料和 52 個面部表情權重。

應用程式會將這些資料套用到你提供的 [VRM 角色](https://docs.opendeaf.ai/zh-tw/avatar/)。播放到數字時，可以暫停看看。手指是否清晰可見？觀眾能否分辨哪個才是新的晚飯時間？兩項都要分開測試。

## 無需下載模型權重也能試

你可以[在本機執行規劃器](https://docs.opendeaf.ai/zh-tw/quickstart/)，或在 [API 試驗台](https://docs.opendeaf.ai/zh-tw/playground/)比較已記錄的回應。想測試動作串流，可以重播 Bridge 內置的手部診斷動作，再用[封包檢查器](https://docs.opendeaf.ai/zh-tw/inspector/)檢查其中一個區塊。

這些測試可以檢查資料有否完整送達。至於聾人觀眾有否[看懂訊息](https://docs.opendeaf.ai/zh-tw/evaluation/)，需要另外評測。
