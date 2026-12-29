import type { SiteLang } from './models';
import { localePrefix } from './routes';

export const site = 'https://opendeaf.ai';
export const repository = 'https://github.com/OpenDeaf/opendeaf';
export const revision = 'bea8d48cef752f70f6f0f5641aa316f49dbd4d70';
export const locales = [
  { lang: 'en', label: 'English', html: 'en' },
  { lang: 'zh-TW', label: '繁體中文', html: 'zh-Hant-TW' },
  { lang: 'zh-CN', label: '简体中文', html: 'zh-Hans-CN' },
] as const;
export function select(lang: SiteLang) {
  return (en: string, tw: string, cn: string) => lang === 'en' ? en : lang === 'zh-TW' ? tw : cn;
}

export function groups(lang: SiteLang) {
  const t = select(lang);
  return [
    { id: 'start', label: t('Get started', '認識 OpenDeaf', '认识 OpenDeaf'), entries: [
      { slug: 'overview', icon: 'book', name: t('Introduction', '簡介', '简介'),
        title: t('Welcome to OpenDeaf', '歡迎來到 OpenDeaf', '欢迎来到 OpenDeaf'),
        description: t('OpenDeaf is an open-source project exploring how a 3D avatar can sign everyday Cantonese messages in Hong Kong Sign Language (HKSL).', 'OpenDeaf 是一個源於香港的開源計劃。我們正研究如何讓 3D 虛擬角色用香港手語（HKSL）表達日常粵語訊息。', 'OpenDeaf 是一个源于香港的开源项目。我们正在研究如何让 3D 虚拟角色用香港手语（HKSL）表达日常粤语消息。') },
      { slug: 'mission', icon: 'heart', name: t('Our mission', '我們的使命', '我们的使命'),
        description: t('We want Deaf people to be able to choose signing, captions or both, from a family voice note to a public announcement.', '無論是家人的語音訊息，還是公共廣播，我們希望聾人可以選擇看手語、讀字幕，或兩者並用。', '无论是家人的语音消息，还是公共广播，我们希望聋人可以选择看手语、读字幕，或两者并用。') },
      { slug: 'how-it-works', icon: 'flow', name: t('How it works', '運作原理', '工作原理'),
        title: t('From words to movement', '從一句話到手語動作', '从一句话到手语动作'),
        description: t('Follow a change of dinner plans through the language, motion and playback tools. Each step has its own test.', '以更改晚飯時間為例，看看怎樣分別檢查句意、動作和虛擬角色的播放效果。', '以更改晚饭时间为例，看看如何分别检查句意、动作和虚拟角色的播放效果。') },
      { slug: 'contents', icon: 'list', name: t('Table of contents', '完整目錄', '完整目录'),
        description: t('Browse every chapter, integration guide and reference in the OpenDeaf documentation.', '按主題瀏覽 OpenDeaf 的所有章節、整合指引和技術參考。', '按主题浏览 OpenDeaf 的全部章节、集成指南和技术参考。') },
    ] },
    { id: 'guides', label: t('Developer guides', '開發指引', '开发指南'), entries: [
      { slug: 'quickstart', icon: 'bolt', name: t('Quickstart', '首次執行', '首次运行'),
        description: t('Run the Python planner offline and inspect your first set of clauses. No GPU or API key required.', '在本機以 Python 產生第一份分句計劃，無需 GPU 或 API 金鑰。', '在本地用 Python 生成第一份分句计划，无需 GPU 或 API 密钥。') },
      { slug: 'text-to-sign', icon: 'text', name: t('Text to sign plans', '文字轉手語計劃', '文本转手语计划'),
        description: t('Send a sentence to the planner and interpret glosses, non-manual markers and fallback results.', '向規劃器傳送句子，了解詞義標記、非手部訊號及後備結果。', '向规划器发送句子，了解词义标记、非手部信号及回退结果。') },
      { slug: 'speech-captions', icon: 'audio', name: t('Speech and captions', '語音與字幕', '语音与字幕'),
        description: t('Check your speech backend, transcribe audio and keep subtitle timing intact.', '檢查語音服務、轉錄錄音，並保留字幕時間碼。', '检查语音服务、转录音频，并保留字幕时间码。') },
      { slug: 'documents', icon: 'file', name: t('Documents and PDFs', '文件與 PDF', '文档与 PDF'),
        description: t('Extract clauses from a notice, preserve numbers and stop playback when facts conflict.', '從通告中擷取分句、保留數字，並在資料互相矛盾時停止播放。', '从通知中提取分句、保留数字，并在信息相互矛盾时停止播放。') },
      { slug: 'avatar', icon: 'cube', name: t('3D avatars', '3D 虛擬角色', '3D 虚拟角色'),
        description: t('Follow motion from the planner to a VRM rig and map the face, body and fingers.', '追蹤規劃結果如何傳至 VRM 骨架，對應面部、身體及手指動作。', '追踪规划结果如何传至 VRM 骨架，映射面部、身体及手指动作。') },
      { slug: 'ios', icon: 'phone', name: t('Swift and iOS', 'Swift 與 iOS', 'Swift 与 iOS'),
        description: t('Build the iOS client in Xcode and check the avatar and offline bundle requirements.', '在 Xcode 建置 iOS 用戶端，檢查角色及離線模型套件的要求。', '在 Xcode 构建 iOS 客户端，检查角色及离线模型包的要求。') },
      { slug: 'self-hosting', icon: 'server', name: t('Self-hosting', '自架服務', '自托管'),
        description: t('Start the FastAPI bridge, check which backends are ready and configure optional inference.', '啟動 FastAPI Bridge，檢查可用的後端，並設定推理服務。', '启动 FastAPI Bridge，检查可用的后端，并配置推理服务。') },
    ] },
    { id: 'api', label: t('API reference', 'API 參考', 'API 参考'), entries: [
      { slug: 'rest-api', icon: 'code', name: 'REST API',
        description: t('Find the local HTTP endpoints, request fields, authentication model and error responses.', '查閱本機 HTTP 端點、請求欄位、認證方式及錯誤回應。', '查看本地 HTTP 端点、请求字段、认证方式及错误响应。') },
      { slug: 'playground', icon: 'terminal', name: t('API playground', 'API 試驗台', 'API 试验台'),
        description: t('Build a request for your local bridge. Compare recorded responses for a valid plan and a conflicting notice.', '建立發往本機 Bridge 的請求，比較一般計劃與內容矛盾時的實測回應。', '构建发往本地 Bridge 的请求，比较常规计划与内容矛盾时的实测响应。') },
      { slug: 'streaming', icon: 'stream', name: t('WebSocket streaming', 'WebSocket 串流', 'WebSocket 流传输'),
        description: t('Receive a sample stream and distinguish JSON control messages from binary motion chunks.', '接收示例串流，分辨 JSON 控制訊息及二進制動作區塊。', '接收示例数据流，分辨 JSON 控制消息和二进制动作数据块。') },
      { slug: 'motion-format', icon: 'layers', name: t('OD3M format', 'OD3M 格式', 'OD3M 格式'),
        description: t('Decode a 40-byte header and 800-byte frames for the 55-bone rig and 52 face channels.', '解讀 40 位元組的標頭及每幀 800 位元組的動作，涵蓋 55 根骨骼和 52 個面部通道。', '解读 40 字节的包头和每帧 800 字节的动作，涵盖 55 根骨骼和 52 个面部通道。') },
      { slug: 'inspector', icon: 'scan', name: t('Packet inspector', '封包檢查器', '数据包检查器'),
        description: t('Validate one OD3M chunk directly in your browser. Your file stays on this device.', '在瀏覽器內驗證一個 OD3M 區塊。檔案只留在這部裝置。', '在浏览器中验证一个 OD3M 数据块。文件只保留在此设备上。') },
    ] },
    { id: 'research', label: t('Models and research', '模型與研究', '模型与研究'), entries: [
      { slug: 'models', icon: 'boxes', name: t('Model releases', '模型版本', '模型版本'),
        description: t('Compare the 0.8B bundle, 4B and 35B adapters, CFM motion generator and MotionVAE decoder.', '比較 0.8B 套件、4B 與 35B 適配器、CFM 動作生成器及 MotionVAE 解碼器。', '比较 0.8B 模型包、4B 与 35B 适配器、CFM 动作生成器及 MotionVAE 解码器。') },
      { slug: 'languages', icon: 'language', name: t('Sign languages', '手語支援範圍', '手语支持范围'),
        description: t('Check vocabulary, planning and motion support for HKSL, ASL, BSL, CSL, TSL and International Sign.', '逐項查閱六種手語的詞庫、規劃及動作支援程度。', '逐项查看六种手语的词库、规划及动作支持情况。') },
      { slug: 'evaluation', icon: 'checklist', name: t('Evaluation and licenses', '評測與授權', '评测与许可'),
        description: t('Read evaluation receipts, identify untested behavior and check reuse terms for each artifact.', '查閱評測紀錄、尚未驗證的功能及各項資源的使用條款。', '查看评测记录、尚未验证的功能及各项资源的使用条款。') },
      { slug: 'agents', icon: 'spark', name: t('AI assistants', 'AI 助手', 'AI 助手'),
        description: t('Give a coding assistant the documentation index, Markdown guides and a reproducible integration task.', '向編程助手提供文件索引、Markdown 指引及可重現的整合任務。', '向编程助手提供文档索引、Markdown 指南和可复现的集成任务。') },
    ] },
  ] as const;
}

export type Entry = ReturnType<typeof groups>[number]['entries'][number];
export type Slug = Entry['slug'];
export function pages(lang: SiteLang): Entry[] {
  return groups(lang).flatMap<Entry>(group => group.entries);
}
export function entry(lang: SiteLang, slug: Slug): Entry {
  const result = pages(lang).find(page => page.slug === slug);
  if (!result) throw new Error('Unknown documentation page: ' + slug);
  return result;
}
export function pageTitle(page: Entry) {
  return 'title' in page ? page.title : page.name;
}

// Always build a complete copy on Pages. The optional dedicated hostname serves the same files.
export const docsOrigin: string = 'https://docs.opendeaf.ai';
export function docsRoot(lang: SiteLang) {
  return docsOrigin ? docsOrigin + localePrefix(lang) + '/' : localePrefix(lang) + '/docs/';
}
export function docsUrl(lang: SiteLang, slug: Slug = 'overview') {
  return docsRoot(lang) + (slug === 'overview' ? '' : slug + '/');
}
export function absolute(url: string) {
  return new URL(url, site).href;
}
export function links(lang: SiteLang) {
  const t = select(lang);
  return {
    search: t('Search documentation', '搜尋文件', '搜索文档'),
    jump: t('On this page', '本頁目錄', '本页目录'),
    menu: t('Menu', '目錄', '目录'),
    section: t('Documentation', '開發者文件', '开发者文档'),
    theme: t('Switch theme', '切換主題', '切换主题'),
    previous: t('Previous', '上一頁', '上一页'),
    next: t('Next', '下一頁', '下一页'),
    copyPage: t('Copy page', '複製本頁', '复制本页'),
    copy: t('Copy', '複製', '复制'),
    copied: t('Copied', '已複製', '已复制'),
    failure: t('Copy failed', '複製失敗', '复制失败'),
    md: t('View Markdown', '查看 Markdown', '查看 Markdown'),
    skip: t('Skip to content', '跳至內文', '跳至正文'),
    homepage: t('OpenDeaf website', 'OpenDeaf 官網', 'OpenDeaf 官网'),
    close: t('Close', '關閉', '关闭'),
    models: t('Model hub', '模型庫', '模型库'),
    shortcuts: t('Suggested pages', '建議頁面', '推荐页面'),
    results: t('Search results', '搜尋結果', '搜索结果'),
    empty: t('No matches. Try “PDF”, “ASL” or “OD3M”.', '找不到結果。試試「PDF」、「ASL」或「OD3M」。', '未找到结果。试试「PDF」、「ASL」或「OD3M」。'),
    unavailable: t('Search could not load. Try again or use the menu.', '未能載入搜尋，請重試或使用目錄。', '搜索暂时不可用，请重试或使用目录。'),
    loading: t('Loading search…', '正在載入搜尋…', '正在加载搜索…'),
    link: t('Copy section link', '複製段落連結', '复制段落链接'),
    change: t('Language', '語言', '语言'),
    source: t('Source on GitHub', 'GitHub 原始碼', 'GitHub 源代码'),
  };
}
