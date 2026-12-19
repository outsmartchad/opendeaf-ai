import type { SiteLang } from './models';

export interface LandingCopy {
  htmlLang: string;
  pageTitle: string;
  pageDesc: string;
  eyebrow: string;
  heroTitle: string;
  heroLead: string;
  heroCtaEval: string;
  heroCtaApi: string;
  heroCtaModels: string;
  honestBannerText: string;
  honestBannerLink: string;
  contrastHeading: string;
  contrastIntro: string;
  contrastNotYetLabel: string;
  contrastNotYetQuote: string;
  contrastNotYetMeaning: string;
  contrastNegatedLabel: string;
  contrastNegatedQuote: string;
  contrastNegatedMeaning: string;
  contrastFootnote: string;
  highlightsTitle: string;
  highlights: Array<{ value: string; label: string; detail: string }>;
  videoSectionEyebrow: string;
  videoSectionTitle: string;
  videoSectionDesc: string;
  videoSectionEvalCta: string;
  archEyebrow: string;
  archTitle: string;
  archLead: string;
  archPoints: Array<{ title: string; body: string }>;
  modelsEyebrow: string;
  modelsTitle: string;
  modelsLead: string;
  modelsHeaders: {
    model: string;
    role: string;
    params: string;
    hardware: string;
    size: string;
    latency: string;
    metrics: string;
  };
  motionSubheading: string;
  motionHeaders: {
    component: string;
    params: string;
    coreml: string;
    latency: string;
    metrics: string;
  };
  bundleNote: string;
  benchEyebrow: string;
  benchTitle: string;
  benchLead: string;
  benchHeaders: {
    model: string;
    cantOrig: string;
    cantCant: string;
    cantBoth: string;
    lang60: string;
    natural: string;
    spokenF1: string;
    directedF1: string;
  };
  openCoreEyebrow: string;
  openCoreTitle: string;
  openCoreLead: string;
  layers: Array<{
    badge: string;
    title: string;
    price: string;
    desc: string;
    bullets: string[];
    ctaLabel: string;
    ctaHref: string;
    featured?: boolean;
  }>;
  safetyEyebrow: string;
  safetyTitle: string;
  safetyBody1: string;
  safetyBody2: string;
  safetyCtaEval: string;
  safetyCtaEnterprise: string;
}

export const LANDING_COPY: Record<SiteLang, LandingCopy> = {
  en: {
    htmlLang: 'en',
    pageTitle: 'OpenDeaf1 — Open-Weights 3D Sign Language Foundation Models',
    pageDesc:
      'OpenDeaf1 pairs semantic language planning with 4-step 3D flow matching for Hong Kong Sign Language: 588 MB offline on Apple Silicon (~85 ms) up to a 35B-A3B Pro flagship (360/360 Cantonese, 356/360 60-Lang, 0.8059 F1, 20.6 ms PDF parser).',
    eyebrow: 'OpenDeaf1 Foundation Family · Research & Assistive Preview',
    heroTitle: 'Turning text, speech, and civic documents into expressive 3D sign language.',
    heroLead:
      'An open-weights two-tier Thinker + 4-Step Flow-Matching architecture starting with Hong Kong Sign Language (HKSL) and Cantonese — running 100% offline in 588 MB on Apple Silicon and scaling to a 35B-A3B Pro engine trained in pure BF16 on a single desktop NVIDIA DGX Spark.',
    heroCtaEval: 'Join Deaf Blind Eval (/eval/)',
    heroCtaApi: 'API Playground & Pricing',
    heroCtaModels: 'Model Matrix & Weights',
    honestBannerText:
      'Transparent research status: automated benchmarks are sealed, while formal native Deaf signer & certified HKSL interpreter blind evaluation is actively open.',
    honestBannerLink: 'Evaluate clips without captions →',
    contrastHeading: 'Why dictionary-stitching fails real sign language',
    contrastIntro:
      'Two everyday Hong Kong Cantonese sentences differ by a single character — and completely change what happens next:',
    contrastNotYetLabel: 'NOT_YET · Still Expected',
    contrastNotYetQuote: '「醫生仲未打電話嚟。」',
    contrastNotYetMeaning: '“The doctor hasn’t called yet.” — Keep waiting; distinct manual sign, brow furrow, backward head tilt, and rhythm.',
    contrastNegatedLabel: 'NEGATED · Did Not Happen',
    contrastNegatedQuote: '「醫生冇打電話嚟。」',
    contrastNegatedMeaning: '“The doctor didn’t call.” — Negated past fact; HKSL pure manual negation does not default to a Western ASL headshake (Sze, 2022).',
    contrastFootnote:
      'OpenDeaf1 resolves 6-way grammatical status, actor→recipient direction, spatial loci, and HKSL non-manual grammar before generating continuous 3D hand and facial motion.',
    highlightsTitle: 'Sealed Engineering Highlights',
    highlights: [
      {
        value: '588 MB · ~85 ms',
        label: '100% Offline Apple Silicon',
        detail: 'OpenDeaf1-0.8B (MLX 4-bit + CoreML CFM/VAE + 4,234-sign HKSL lexicon) runs in airplane mode with 6/6 HK Cantonese status accuracy.',
      },
      {
        value: '360/360 · 0.8059 F1',
        label: 'OpenDeaf1-35B-A3B Pro',
        detail: '100% Cantonese status (359/360 both wordings), 356/360 across 60 languages, 170/178 natural Cantonese, 344/360 actor direction.',
      },
      {
        value: '36.5 ms · 0.0 mm',
        label: '4-Step 3D Flow Matching',
        detail: '3.61× faster than 10-step teacher (17.25 ms CoreML), 84.11 mm body MPJPE (-8.0%), 42.3% R@1, zero body self-penetration.',
      },
      {
        value: '20.6 ms PDF',
        label: 'Fail-Closed Civic Guardrails',
        detail: 'Parsed a real 4-page HK Dept. of Health Elderly Health Care Voucher PDF into 190 clauses & 129 exact rational quantities.',
      },
    ],
    videoSectionEyebrow: 'Live 3D Inference · NVIDIA DGX Spark',
    videoSectionTitle: 'Real 3D HKSL Signing Clips',
    videoSectionDesc:
      'Three real 3D Hong Kong Sign Language clips synthesized locally on NVIDIA DGX Spark from typed Cantonese input (55-bone body/hands + 52 ARKit blendshapes at 30 FPS). Slow playback to 0.5× to inspect finger clarity — or test your comprehension with captions strictly hidden in the blind portal.',
    videoSectionEvalCta: 'Test these clips blind without captions →',
    archEyebrow: 'Decoupled Multimodal Design',
    archTitle: 'Thinker (Semantic Planner) → Talker (4-Step 3D Flow Matching)',
    archLead:
      'All three semantic planners (0.8B, 4B, 35B-A3B) share an identical 248,077-token vocabulary and feed both continuous Layer-24 hidden states and an explicit 128-D discourse state into a 42M-parameter continuous 3D motion stack.',
    archPoints: [
      {
        title: '1. Semantic Planner (0.8B / 4B / 35B-A3B)',
        body: 'Resolves 6-way event status (AFFIRMED, NEGATED, NOT_YET, PROHIBITED, UNSPECIFIED, NOT_REQUIRED), passive role flips, and counterfactual idioms via balanced SFT + 744-pair SimPO.',
      },
      {
        title: '2. Explicit 128-D Discourse Interface',
        body: 'Injects 6 hard status bits, 6 calibrated probabilities, 5 authentic HKSL non-manual flags (Sze 2022), 7-slot 3D spatial loci, and 8 relation types directly into the motion generator.',
      },
      {
        title: '3. 4-Step CFM DiT (32M) + 6-Group MotionVAE (10M)',
        body: 'Generates 112-D motion latents in 4 ODE steps with a strictly frozen duration predictor, decoding cleanly into 55-bone rot6d rotations and 52 ARKit facial blendshapes with 0.0 mm self-penetration.',
      },
    ],
    modelsEyebrow: 'Open-Weights Release Matrix',
    modelsTitle: 'One Open Family Across Edge, Live Bridge & Flagship Tiers',
    modelsLead:
      'Download open weights and Hugging Face model cards for offline Apple Silicon apps, live GPU bridges, or single-workstation air-gapped document translation.',
    modelsHeaders: {
      model: 'Model Tier',
      role: 'Role',
      params: 'Active / Total',
      hardware: 'Target Hardware',
      size: 'Footprint',
      latency: 'Measured Latency',
      metrics: 'Key Sealed Benchmarks',
    },
    motionSubheading: 'Shared 42M Continuous 3D Motion Stack (CoreML + PyTorch)',
    motionHeaders: {
      component: 'Component',
      params: 'Architecture',
      coreml: 'Apple CoreML Artifact',
      latency: 'Spark / CoreML Latency',
      metrics: 'Verified Geometry & Contrast',
    },
    bundleNote:
      'SHA-256 verified Apple offline package OpenDeaf1-0.8B-v2-Apple.opendeaf (588.11 MB) = 423.5 MB MLX 4-bit planner + 59.0 MB CoreML CFM FP16 + 20.5 MB CoreML VAE FP32 + 63.2 MB 4,234-sign HKSL civic lexicon.',
    benchEyebrow: 'Frozen Zero-Overlap Evaluation',
    benchTitle: 'Full Sealed Benchmark Scoreboard',
    benchLead:
      'Every model tier is evaluated on identical frozen, 0%-overlap benchmark suites covering Cantonese status invariance, 60-language generalization, natural Cantonese fluency, and directed event extraction.',
    benchHeaders: {
      model: 'Model',
      cantOrig: 'Cant. Orig /360',
      cantCant: 'Cant. /360',
      cantBoth: 'Both /360',
      lang60: '60-Lang /360 (NOT_YET)',
      natural: 'Natural /178',
      spokenF1: 'Spoken F1 (107)',
      directedF1: 'Directed F1 (833)',
    },
    openCoreEyebrow: '3-Layer Open-Core Sustainability',
    openCoreTitle: 'Free Forever for Individuals. Sustainable for Developers & Institutions.',
    openCoreLead:
      'Public accessibility infrastructure must remain inspectable and private by design while funding continuous open research and Deaf community co-design.',
    layers: [
      {
        badge: 'Layer 1 · Open Weights & Edge',
        title: 'Offline Personal App & Open Weights',
        price: 'Free Forever',
        desc: 'Run OpenDeaf1-0.8B (588 MB) in airplane mode on iPhone/Mac or self-host the open checkpoints under Apache-2.0 code & documented dataset provenance.',
        bullets: [
          '100% offline Apple Silicon MLX + CoreML bundle (~85 ms)',
          'Full Hugging Face model cards for 0.8B, 4B, 35B-A3B Pro, 32M CFM & 10M VAE',
          'Zero telemetry, zero cloud lock-in, inspectable clause plans',
        ],
        ctaLabel: 'Browse Model Matrix',
        ctaHref: '#models',
      },
      {
        badge: 'Layer 2 · Developer Platform',
        title: 'OpenDeaf1-35B-A3B Pro Hosted API',
        price: 'Prepaid Credits · from $10',
        desc: 'Transparent self-serve prepaid credits for high-accuracy 3D motion (.od3m) and verified PDF/DOCX translation (ClausePlanV2 + SourceLedger).',
        bullets: [
          'No forced subscriptions — credits never expire',
          'Live Spark Bridge playground + Python SDK (from opendeaf import OpenDeafModel)',
          'Free grant tier for verified Deaf NGOs & academic researchers',
        ],
        ctaLabel: 'Open API Playground & Pricing',
        ctaHref: '/api/',
        featured: true,
      },
      {
        badge: 'Layer 3 · Institutional & Air-Gapped',
        title: 'Hospitals, Government & Broadcasters',
        price: 'On-Premise License & Co-Design',
        desc: 'Air-gapped single-workstation (DGX Spark) or on-prem cluster deployment with HK PCPD compliance, zero external cloud transfer, and V1–V6 medical/legal guardrails.',
        bullets: [
          'Zero outbound network calls — citizen records never leave your building',
          'Exact base-10,000 rational numeral bijection + immutable [lo, hi) spans',
          'Mandatory Deaf community & certified HKSL interpreter co-design workflow',
        ],
        ctaLabel: 'Explore Air-Gapped Architecture',
        ctaHref: '/enterprise/',
      },
    ],
    safetyEyebrow: 'Honest Limitations & Community Accountability',
    safetyTitle: 'Engineering Benchmarks Are Not Enough — Deaf Signers Decide',
    safetyBody1:
      'Every evaluation artifact in OpenDeaf carries "human_or_deaf_validation": false until Hong Kong Deaf native signers and certified HKSL interpreters formally test, critique, and sign off on comprehension without captions.',
    safetyBody2:
      'Automated MPJPE, retrieval R@1, and semantic F1 prove the pipeline is improving rapidly, not that signing feels natural and unambiguous to lifelong signers. OpenDeaf1 is strictly labelled as a research and assistive preview — never a replacement for qualified human interpreters in medical, legal, or emergency settings.',
    safetyCtaEval: 'Open Caption-Hidden Blind Evaluation (/eval/)',
    safetyCtaEnterprise: 'Institutional Co-Design Pilots (/enterprise/)',
  },

  'zh-TW': {
    htmlLang: 'zh-Hant-TW',
    pageTitle: 'OpenDeaf1 — 開源權重 3D 手語基礎模型平台',
    pageDesc:
      'OpenDeaf1 結合語義語言規劃與 4 步 3D 流匹配，打造香港手語基礎模型家族：Apple Silicon 588 MB 全離線運行（約 85 ms），旗艦 35B-A3B Pro 達粵語 360/360、60 語種 356/360、0.8059 F1 與 20.6 ms 官方 PDF 解析。',
    eyebrow: 'OpenDeaf1 基礎模型家族 · 研究與輔助預覽版',
    heroTitle: '將文字、語音與公共文件轉換為具表現力的 3D 手語。',
    heroLead:
      '一套開源權重的兩級「語義規劃器＋4 步 3D 流匹配」架構，從香港手語（HKSL）與粵語起步——最小版本僅 588 MB 即可在 Apple Silicon 裝置 100% 離線運行，旗艦 35B-A3B Pro 則在單台桌上型 NVIDIA DGX Spark 上以純 BF16 完成訓練與驗證。',
    heroCtaEval: '參與聾人社群盲測（/eval/）',
    heroCtaApi: 'API 互動測試與定價',
    heroCtaModels: '檢視模型矩陣與權重',
    honestBannerText:
      '透明研究進度：自動化基準測試皆已封存，但由香港母語聾人與註冊手語傳譯員執行的正式遮蔽字幕盲測仍在招募中。',
    honestBannerLink: '立即進入無字幕盲測平台 →',
    contrastHeading: '為何「逐字拼接詞典」無法勝任真實手語',
    contrastIntro: '以下兩句日常香港粵語只相差一個字，卻徹底改變接下來的行動判斷：',
    contrastNotYetLabel: 'NOT_YET · 尚未發生（仍在等待）',
    contrastNotYetQuote: '「醫生仲未打電話嚟。」',
    contrastNotYetMeaning: '意為「醫生還沒打電話來」——仍在等待後續；香港手語會使用專屬手動詞彙、皺眉、頭部微仰與特定節奏。',
    contrastNegatedLabel: 'NEGATED · 否定事實（沒有發生）',
    contrastNegatedQuote: '「醫生冇打電話嚟。」',
    contrastNegatedMeaning: '意為「醫生沒有打電話來」——已發生的否定事實；依據 Sze (2022)，香港手語純手動否定並不預設美式手語的左右搖頭。',
    contrastFootnote:
      'OpenDeaf1 在生成任何 3D 手指與臉部連續動作前，會先完整解析 6 類語法狀態、施事與受事方向、空間指代點位，以及香港手語非手部表情語法。',
    highlightsTitle: '已封存核心工程指標',
    highlights: [
      {
        value: '588 MB · 約 85 ms',
        label: '100% 離線 Apple Silicon',
        detail: 'OpenDeaf1-0.8B（MLX 4-bit ＋ CoreML CFM/VAE ＋ 4,234 詞香港手語詞庫）於飛航模式完整運行，離線粵語六態達 6/6 滿分。',
      },
      {
        value: '360/360 · 0.8059 F1',
        label: 'OpenDeaf1-35B-A3B Pro 旗艦',
        detail: '粵語狀態 100%（雙措辭一致 359/360）、60 語種 356/360、自然粵語 170/178、60 語種施受方向 344/360。',
      },
      {
        value: '36.5 ms · 0.0 mm',
        label: '4 步 3D 流匹配動作生成',
        detail: '較 10 步教師模型提速 3.61 倍（CoreML 僅 17.25 ms），身體 MPJPE 降至 84.11 mm（-8.0%），檢索 R@1 達 42.3%，穿模 0.0 mm。',
      },
      {
        value: '20.6 ms PDF',
        label: 'Fail-Closed 公共文件安全護欄',
        detail: '實測解析真實 4 頁香港衛生署《長者醫療券》官方 PDF，拆出 190 條分句與 129 個精確有理數數量承諾。',
      },
    ],
    videoSectionEyebrow: '本機 3D 即時推理 · NVIDIA DGX Spark',
    videoSectionTitle: '真實 3D 香港手語示範影片',
    videoSectionDesc:
      '以下三段 3D 香港手語影片均由鍵入的粵語文字在 NVIDIA DGX Spark 本機即時合成（55 骨軀幹手指＋52 維 ARKit 臉部表情，30 FPS）。您可切換至 0.5× 慢速檢視手指細節，或前往盲測平台在完全隱藏字幕的情況下測試理解度。',
    videoSectionEvalCta: '前往遮蔽字幕盲測入口 →',
    archEyebrow: '解耦多模態架構',
    archTitle: '語義規劃器（Thinker）→ 4 步 3D 流匹配動作生成器（Talker）',
    archLead:
      '三個尺寸的語義規劃器（0.8B、4B、35B-A3B）共享完全一致的 248,077 詞表，並同時向 42M 參數的連續 3D 動作管線輸出第 24 層隱藏狀態與顯式 128 維語篇狀態向量。',
    archPoints: [
      {
        title: '1. 語義規劃層（0.8B / 4B / 35B-A3B）',
        body: '透過均衡 SFT 搭配 744 對反事實 SimPO 偏好最佳化，精準辨別 6 類語法狀態、被動語態角色反轉與粵語偽否定成語，避免誤判。',
      },
      {
        title: '2. 顯式 128 維語篇狀態介面',
        body: '直接將 6 類狀態編碼、6 維校準機率、5 個香港手語非手部語法旗標（Sze 2022）、7 槽位 3D 空間指代與 8 類語義關係注入動作模型。',
      },
      {
        title: '3. 4 步 CFM DiT（32M）＋ 6 分組 MotionVAE（10M）',
        body: '在凍結 9 個時長預測頭張量的條件下，以 4 步 ODE 生成 112 維連續動作潛向量，再解碼為 55 骨 rot6d 與 52 維 ARKit 臉部權重，維持 0.0 mm 身體穿模。',
      },
    ],
    modelsEyebrow: '開源權重發布矩陣',
    modelsTitle: '涵蓋端側離線、即時串流與旗艦語篇的完整家族',
    modelsLead:
      '所有層級皆提供標準 Hugging Face 模型卡與封存指標，支援 Apple Silicon 離線軟體、消費級 GPU 即時橋接，或單台工作站隔離地端部署。',
    modelsHeaders: {
      model: '模型層級',
      role: '定位',
      params: '活躍／總參數量',
      hardware: '目標硬體',
      size: '封裝體積',
      latency: '實測延遲',
      metrics: '核心封存指標',
    },
    motionSubheading: '共享 42M 連續 3D 動作元件（CoreML ＋ PyTorch）',
    motionHeaders: {
      component: '元件',
      params: '架構',
      coreml: 'Apple CoreML 檔案',
      latency: 'Spark / CoreML 延遲',
      metrics: '實測幾何與表情指標',
    },
    bundleNote:
      '經 SHA-256 校驗的 Apple 全離線封裝檔 OpenDeaf1-0.8B-v2-Apple.opendeaf（588.11 MB）包含：423.5 MB MLX 4-bit 規劃器 ＋ 59.0 MB CoreML CFM FP16 ＋ 20.5 MB CoreML VAE FP32 ＋ 63.2 MB 4,234 詞香港手語公共詞庫。',
    benchEyebrow: '零重疊凍結評測協議',
    benchTitle: '完整封存基準測試成績表',
    benchLead:
      '全家族模型皆在同一套零字串重疊、零模板重疊的凍結評測集上驗證，涵蓋粵語狀態一致性、60 語種泛化、自然粵語理解與有向事件抽取。',
    benchHeaders: {
      model: '模型',
      cantOrig: '粵語原版 /360',
      cantCant: '粵語版 /360',
      cantBoth: '雙版一致 /360',
      lang60: '60 語種 /360 (NOT_YET)',
      natural: '自然粵語 /178',
      spokenF1: '口語 F1 (107)',
      directedF1: '有向事件 F1 (833)',
    },
    openCoreEyebrow: '三層 Open-Core 永續架構',
    openCoreTitle: '個人端側永久免費，開發者與機構透明可控。',
    openCoreLead:
      '公共無障礙基礎設施必須同時兼顧個人隱私保護、程式碼與基準可檢驗性，以及支撐長期開源研發與聾人社群共創的永續模式。',
    layers: [
      {
        badge: '第一層 · 開源權重與端側離線',
        title: '個人離線軟體與開源模型權重',
        price: '永久免費',
        desc: '在 iPhone 或 Mac 飛航模式下運行 588 MB 的 OpenDeaf1-0.8B，或依 Apache-2.0 程式碼與清晰資料來源宣告自行部署權重。',
        bullets: [
          'Apple Silicon MLX ＋ CoreML 100% 離線套件（約 85 ms）',
          '完整 5 份 Hugging Face 模型卡（0.8B、4B、35B-A3B Pro、32M CFM、10M VAE）',
          '零遙測追蹤、無雲端鎖定、分句規劃全程可查驗',
        ],
        ctaLabel: '檢視模型矩陣',
        ctaHref: '#models',
      },
      {
        badge: '第二層 · 開發者 API 平台',
        title: 'OpenDeaf1-35B-A3B Pro 託管 API',
        price: '預付儲值額度 · $10 起',
        desc: '透明自助式預付額度，提供高精度 3D 手語動作（.od3m）與官方 PDF／DOCX 驗證翻譯（ClausePlanV2 ＋ SourceLedger）。',
        bullets: [
          '不綁月費訂閱——預付額度永久有效',
          '內建 Spark Bridge 互動測試工具與 Python SDK（from opendeaf import OpenDeafModel）',
          '經認證之聾人非營利組織與學術研究團隊可申請免費額度',
        ],
        ctaLabel: '前往 API 測試與定價',
        ctaHref: '/api/',
        featured: true,
      },
      {
        badge: '第三層 · 機構與實體隔離地端',
        title: '醫院、政府部門與廣播機構',
        price: '地端授權與共創試點',
        desc: '可完全斷網部署於單台 NVIDIA DGX Spark 或機構內部機房，符合香港個人資料（私隱）條例（PCPD）架構要求並內建 V1–V6 安全護欄。',
        bullets: [
          '零外部雲端資料傳輸——病歷與市民文件不離場',
          '精確萬進位有理數雙射轉換與不可變字元位置溯源 [lo, hi)',
          '部署前須與聾人社群顧問及註冊香港手語傳譯員共同驗收',
        ],
        ctaLabel: '了解地端隔離架構',
        ctaHref: '/enterprise/',
      },
    ],
    safetyEyebrow: '誠實限制與社群問責',
    safetyTitle: '自動化分數不是終點——最終裁判是聾人社群',
    safetyBody1:
      '在獲得香港母語聾人使用者與註冊香港手語傳譯員正式完成遮蔽字幕盲測與回饋之前，OpenDeaf 每一份評測檔案都會如實標註 "human_or_deaf_validation": false。',
    safetyBody2:
      '關節誤差（MPJPE）、檢索 R@1 與語義 F1 證明我們的工程迴圈正穩定進步，但它們無法取代母語手語者在無字幕情境下的直覺閱讀體驗。OpenDeaf1 目前明確標示為研究與輔助預覽系統，絕不可在醫療、法律或緊急救護場合取代合格專業手語傳譯員。',
    safetyCtaEval: '前往遮蔽字幕盲測平台（/eval/）',
    safetyCtaEnterprise: '查看機構共創試點說明（/enterprise/）',
  },

  'zh-CN': {
    htmlLang: 'zh-Hans-CN',
    pageTitle: 'OpenDeaf1 — 开源权重 3D 手语基础模型平台',
    pageDesc:
      'OpenDeaf1 将语义语言规划与 4 步 3D 流匹配解耦结合，打造香港手语基础模型家族：Apple Silicon 588 MB 全离线运行（约 85 ms），旗舰 35B-A3B Pro 取得粤语 360/360、60 语种 356/360、0.8059 F1 与 20.6 ms 官方 PDF 解析。',
    eyebrow: 'OpenDeaf1 基础模型家族 · 研究与辅助预览版',
    heroTitle: '将文字、语音与公共文档转换为富有表现力的 3D 手语。',
    heroLead:
      '一套开源权重的两级“语义规划器＋4 步 3D 流匹配”架构，从香港手语（HKSL）与粤语出发——最小版本仅 588 MB 即可在 Apple Silicon 设备 100% 离线运行，旗舰 35B-A3B Pro 则在单台桌面级 NVIDIA DGX Spark 上以纯 BF16 完成训练与验证。',
    heroCtaEval: '参与聋人社区盲测（/eval/）',
    heroCtaApi: 'API 交互测试与定价',
    heroCtaModels: '查看模型矩阵与权重',
    honestBannerText:
      '透明研究进度：自动化基准测试均已封存，由香港母语聋人与注册手语传译员完成的正式隐藏字幕盲测正在开放征集中。',
    honestBannerLink: '立即进入无字幕盲测平台 →',
    contrastHeading: '为什么“逐词拼接词典”无法胜任真实手语',
    contrastIntro: '看两句日常香港粤语，彼此只差一个字，却彻底改变接下来的现实判断：',
    contrastNotYetLabel: 'NOT_YET · 尚未发生（仍在等待）',
    contrastNotYetQuote: '“醫生仲未打電話嚟。”',
    contrastNotYetMeaning: '意为“医生还没打电话来”——仍在等待后续；香港手语使用专门的手动词汇、皱眉、头部微仰与独特节奏。',
    contrastNegatedLabel: 'NEGATED · 否定事实（没有发生）',
    contrastNegatedQuote: '“醫生冇打電話嚟。”',
    contrastNegatedMeaning: '意为“医生没有打电话来”——已发生的否定事实；依据 Sze (2022)，香港手语纯手动否定并不默认美式手语的左右摇头。',
    contrastFootnote:
      'OpenDeaf1 在生成连续 3D 手指与面部动作之前，会先完整解析 6 类语法状态、施事与受事方向、空间指代点位，以及香港手语非手部表情语法。',
    highlightsTitle: '已封存核心工程指标',
    highlights: [
      {
        value: '588 MB · 约 85 ms',
        label: '100% 离线 Apple Silicon',
        detail: 'OpenDeaf1-0.8B（MLX 4-bit ＋ CoreML CFM/VAE ＋ 4,234 词香港手语词库）在飞行模式下完整运行，离线粤语六态 6/6 满分。',
      },
      {
        value: '360/360 · 0.8059 F1',
        label: 'OpenDeaf1-35B-A3B Pro 旗舰',
        detail: '粤语状态 100%（双措辞一致 359/360）、60 语种 356/360、自然粤语 170/178、60 语种施受方向 344/360。',
      },
      {
        value: '36.5 ms · 0.0 mm',
        label: '4 步 3D 流匹配动作生成',
        detail: '较 10 步教师模型提速 3.61 倍（CoreML 仅 17.25 ms），身体 MPJPE 降至 84.11 mm（-8.0%），检索 R@1 达 42.3%，穿模 0.0 mm。',
      },
      {
        value: '20.6 ms PDF',
        label: 'Fail-Closed 公共文档安全护栏',
        detail: '实测解析真实 4 页香港卫生署《长者医疗券》官方 PDF，拆出 190 条分句与 129 个精确有理数数量承诺。',
      },
    ],
    videoSectionEyebrow: '本机 3D 实时推理 · NVIDIA DGX Spark',
    videoSectionTitle: '真实 3D 香港手语示范视频',
    videoSectionDesc:
      '以下三段 3D 香港手语视频均由输入的粤语文字在 NVIDIA DGX Spark 本机实时合成（55 骨躯干手指＋52 维 ARKit 面部表情，30 FPS）。您可以切换到 0.5× 慢速检查手指细节，或进入盲测平台在完全隐藏字幕的情况下测试可读性。',
    videoSectionEvalCta: '前往隐藏字幕盲测入口 →',
    archEyebrow: '解耦多模态架构',
    archTitle: '语义规划器（Thinker）→ 4 步 3D 流匹配动作生成器（Talker）',
    archLead:
      '三个尺寸的语义规划器（0.8B、4B、35B-A3B）共享完全一致的 248,077 词表，并同时向 42M 参数的连续 3D 动作栈输入第 24 层隐藏特征与显式 128 维语篇状态向量。',
    archPoints: [
      {
        title: '1. 语义规划层（0.8B / 4B / 35B-A3B）',
        body: '通过均衡 SFT 结合 744 对反事实 SimPO 偏好优化，精准识别 6 类语法状态、被动语态角色反转与粤语伪否定成语。',
      },
      {
        title: '2. 显式 128 维语篇状态接口',
        body: '将 6 类状态位、6 维校准概率、5 个香港手语非手部语法标记（Sze 2022）、7 槽位 3D 空间指代与 8 类语义关系直接注入动作生成器。',
      },
      {
        title: '3. 4 步 CFM DiT（32M）＋ 6 分组 MotionVAE（10M）',
        body: '在严格冻结时长预测头 9 个张量的前提下，仅用 4 步 ODE 生成 112 维连续潜向量，解码为 55 骨 rot6d 与 52 维 ARKit 面部权重，保持 0.0 mm 身体穿模。',
      },
    ],
    modelsEyebrow: '开源权重发布矩阵',
    modelsTitle: '覆盖端侧离线、实时流式与旗舰语篇的完整家族',
    modelsLead:
      '所有层级均提供标准 Hugging Face 模型卡与封存评测指标，支持 Apple Silicon 离线软件、消费级 GPU 实时桥接，或单台工作站离线隔离部署。',
    modelsHeaders: {
      model: '模型层级',
      role: '定位',
      params: '活跃／总参数量',
      hardware: '目标硬件',
      size: '封装体积',
      latency: '实测延迟',
      metrics: '核心封存指标',
    },
    motionSubheading: '共享 42M 连续 3D 动作组件（CoreML ＋ PyTorch）',
    motionHeaders: {
      component: '组件',
      params: '架构',
      coreml: 'Apple CoreML 文件',
      latency: 'Spark / CoreML 延迟',
      metrics: '实测几何与表情指标',
    },
    bundleNote:
      '经 SHA-256 校验的 Apple 全离线安装包 OpenDeaf1-0.8B-v2-Apple.opendeaf（588.11 MB）包含：423.5 MB MLX 4-bit 规划器 ＋ 59.0 MB CoreML CFM FP16 ＋ 20.5 MB CoreML VAE FP32 ＋ 63.2 MB 4,234 词香港手语公共词库。',
    benchEyebrow: '零重叠冻结评测协议',
    benchTitle: '完整封存基准测试成绩表',
    benchLead:
      '全家族模型均在同一套零字符串重叠、零模板重叠的冻结评测集上验证，覆盖粤语状态一致性、60 语种泛化、自然粤语理解与有向事件抽取。',
    benchHeaders: {
      model: '模型',
      cantOrig: '粤语原版 /360',
      cantCant: '粤语版 /360',
      cantBoth: '双版一致 /360',
      lang60: '60 语种 /360 (NOT_YET)',
      natural: '自然粤语 /178',
      spokenF1: '口语 F1 (107)',
      directedF1: '有向事件 F1 (833)',
    },
    openCoreEyebrow: '三层 Open-Core 可持续架构',
    openCoreTitle: '个人端侧永久免费，开发者与机构透明可控。',
    openCoreLead:
      '公共无障碍基础设施既需要架构级的隐私保护与公开可审验性，也需要可持续支撑长期开源研发和聋人社区共创的商业分层。',
    layers: [
      {
        badge: '第一层 · 开源权重与端侧离线',
        title: '个人离线软件与开源模型权重',
        price: '永久免费',
        desc: '在 iPhone 或 Mac 飞行模式下运行 588 MB 的 OpenDeaf1-0.8B，或依据 Apache-2.0 代码与清晰数据溯源清单自行部署权重。',
        bullets: [
          'Apple Silicon MLX ＋ CoreML 100% 离线套件（约 85 ms）',
          '完整 5 份 Hugging Face 模型卡（0.8B、4B、35B-A3B Pro、32M CFM、10M VAE）',
          '零遥测追踪、无云端锁定、分句规划全程可审计',
        ],
        ctaLabel: '查看模型矩阵',
        ctaHref: '#models',
      },
      {
        badge: '第二层 · 开发者 API 平台',
        title: 'OpenDeaf1-35B-A3B Pro 托管 API',
        price: '预付额度 · $10 起',
        desc: '透明自助预付额度，提供高精度 3D 手语动作（.od3m）与官方 PDF／DOCX 校验翻译（ClausePlanV2 ＋ SourceLedger）。',
        bullets: [
          '不强制月度订阅——预付额度永久有效',
          '内置 Spark Bridge 交互测试面板与 Python SDK（from opendeaf import OpenDeafModel）',
          '经认证的聋人公益组织与学术研究团队可申请免费额度',
        ],
        ctaLabel: '前往 API 测试与定价',
        ctaHref: '/api/',
        featured: true,
      },
      {
        badge: '第三层 · 机构与物理隔离本地部署',
        title: '医院、政府部门与广播机构',
        price: '本地授权与共创试点',
        desc: '可在单台 NVIDIA DGX Spark 或机构内部机房完全离线隔离运行，满足香港个人资料（隐私）条例（PCPD）架构要求并内置 V1–V6 安全护栏。',
        bullets: [
          '零外部云端数据传输——病历与市民文件不出内网',
          '精确万进位有理数双射转换与不可变字符位置溯源 [lo, hi)',
          '部署前须与聋人社区顾问及注册香港手语传译员共同验收',
        ],
        ctaLabel: '了解离线隔离架构',
        ctaHref: '/enterprise/',
      },
    ],
    safetyEyebrow: '诚实局限与社区问责',
    safetyTitle: '工程基准分数不是终点——最终评判属于聋人社区',
    safetyBody1:
      '在获得香港母语聋人手语者与注册香港手语传译员正式完成隐藏字幕盲测和反馈之前，OpenDeaf 的每一份评测产物都会明确保留 "human_or_deaf_validation": false。',
    safetyBody2:
      '关节误差（MPJPE）、检索 R@1 与语义 F1 证明工程迭代正在快速推进，但它们不能证明母语手语者在无字幕时感到自然易懂。OpenDeaf1 当前严格标识为研究与辅助预览系统，绝不可在医疗、法律或应急场景下替代具备资质的人工手语传译员。',
    safetyCtaEval: '前往隐藏字幕盲测平台（/eval/）',
    safetyCtaEnterprise: '查看机构共创试点说明（/enterprise/）',
  },
};
