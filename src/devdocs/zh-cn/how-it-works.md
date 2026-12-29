## 改了什么时间？

“食飯時間由六點改到七點呀。”这句粤语说的是晚饭从六点改到了七点。

在[晚饭实验](https://outsmartchad.com/writing/2026-12-15-opendeaf/zh-cn/#dinner-reading)中，早期的文本模型把**六點**标为原定时间、**改到**标为动作、**七點**标为时间。这三个标记都对。不过，训练数据中也出现过 30 次完全相同的句式。

当时的实验只做到文本标记。如果要把这条消息变成手语，接下来还要检查哪些地方？

## 读懂手语草稿

收到语音消息，先对照录音[核对转写文本](https://docs.opendeaf.ai/zh-cn/speech-captions/)。漏掉一个“唔”字，意思就可能完全相反。如果对方发来文字，请保留原文。

[文本规划器](https://docs.opendeaf.ai/zh-cn/text-to-sign/)以 JSON 返回草稿。它可以匹配已保存的短语，或建议一组代表手语词汇的简短标记（gloss）。以上面的例子来说，要核对草稿有没有说清楚晚饭改在七点。[文档规划器](https://docs.opendeaf.ai/zh-cn/documents/)还会核对数字，可以标出相互矛盾的金额。

## 从计划到手形

动作服务需要单独发送请求。安装[模型权重](https://docs.opendeaf.ai/zh-cn/models/)后，生成器先预测动作，解码器再把结果转换成逐帧姿势。Bridge 通过 [OD3M 数据包](https://docs.opendeaf.ai/zh-cn/streaming/)传输每秒 30 帧的动作，每帧包含 55 根骨骼的旋转数据和 52 个面部表情权重。

应用把这些数据映射到你提供的 [VRM 角色](https://docs.opendeaf.ai/zh-cn/avatar/)上。播放到数字时，可以暂停看看。手指是否清晰可见？观众能否分辨哪个才是新的晚饭时间？两项都要分开测试。

## 无需下载模型权重也能试

你可以[在本地运行规划器](https://docs.opendeaf.ai/zh-cn/quickstart/)，或在 [API 试验台](https://docs.opendeaf.ai/zh-cn/playground/)对比已记录的响应。想测试动作流，可以回放 Bridge 内置的手部诊断动作，再用[数据包检查器](https://docs.opendeaf.ai/zh-cn/inspector/)检查其中一个数据块。

这些测试可以检查数据是否完整送达。至于聋人观众有没有[看懂消息](https://docs.opendeaf.ai/zh-cn/evaluation/)，需要另外评估。
