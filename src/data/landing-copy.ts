import type { SiteLang } from './models';

export interface DemoPhrase {
  id: 'home' | 'pudding' | 'lunch';
  index: string;
  src: string;
  poster: string;
  cantonese: string;
  cantoneseShort: string;
  gloss: string;
  status: string;
  lociTag: string;
}

export interface GrammarCase {
  id: 'not_yet' | 'negated' | 'not_required' | 'prohibited';
  token: string;
  statusCode: string;
  label: string;
  sentence: string;
  translation: string;
  actionDelta: string;
  nonManuals: string[];
  statusBits: string;
}

export interface OpenWeightCard {
  id: string;
  name: string;
  tier: string;
  size: string;
  metricA: string;
  metricB: string;
  summary: string;
  license: string;
  hfRepo: string;
  hfUrl: string;
  featured?: boolean;
}

export interface EditorialSplitCopy {
  kicker: string;
  title: string;
  body: string;
  specs: Array<{ k: string; v: string }>;
}

export interface LandingCopy {
  htmlLang: string;
  pageTitle: string;
  pageDesc: string;
  nav: {
    demos: string;
    models: string;
    mission: string;
    eval: string;
    api: string;
    enquiries: string;
    cta: string;
  };
  railLabels: [string, string, string, string];
  hero: {
    kicker: string;
    title: string;
    subhead: string;
    ctaPrimary: string;
    ctaSecondary: string;
    ctaEval: string;
    pills: [string, string, string];
    stageHud: string;
    stageHint: string;
    blindEvalLink: string;
    playLabel: string;
    pauseLabel: string;
  };
  phrases: DemoPhrase[];
  capabilities: {
    index: string;
    heading: string;
    lead: string;
    splitOffline: EditorialSplitCopy;
    splitApi: EditorialSplitCopy;
    splitMotion: EditorialSplitCopy;
    phoneStatus: string;
    phoneLocation: string;
    phoneEngine: string;
    phoneBreakdown: Array<{ label: string; size: string; pct: number }>;
    grammarPromptLabel: string;
    grammarNmmLabel: string;
    grammarBitsLabel: string;
    rigControls: {
      all: string;
      hands: string;
      face: string;
      dragHint: string;
    };
  };
  grammarCases: GrammarCase[];
  weights: {
    index: string;
    heading: string;
    lead: string;
    evalLinkLabel: string;
    cards: OpenWeightCard[];
    quickstartLabel: string;
    copyLabel: string;
    copiedLabel: string;
    links: {
      api: string;
      enterprise: string;
      eval: string;
    };
  };
  mission: {
    index: string;
    statement: string;
    body: string;
    pillars: Array<{ index: string; title: string; body: string }>;
    honestNote: string;
    honestCta: string;
    ctaCharter: string;
    ctaEval: string;
    ctaEnterprise: string;
  };
  enquiries: {
    kicker: string;
    title: string;
    body: string;
    emailCta: string;
    whatsappCta: string;
    briefCta: string;
    emailSubject: string;
    whatsappText: string;
  };
  footer: {
    tagline: string;
    colPlatform: string;
    colWeights: string;
    colEcosystem: string;
    directEnquiries: string;
    legal: string;
  };
}

export const LANDING_COPY: Record<SiteLang, LandingCopy> = {
  en: {
    htmlLang: 'en',
    pageTitle: 'OpenDeaf — Open-Weights Foundation Models for Real-Time 3D Sign Language Generation',
    pageDesc: 'An open-weights foundation model family for real-time 3D sign language generation from text, speech, and documents. Starting with HKSL, built to scale across sign languages.',
    nav: {
      demos: 'Demos',
      models: 'Open Weights',
      mission: 'Mission',
      eval: 'Blind Eval',
      api: 'API',
      enquiries: 'Enquiries',
      cta: 'Weights ↓',
    },
    railLabels: ['01 HERO', '02 DEMOS', '03 WEIGHTS', '04 MISSION'],
    hero: {
      kicker: 'OPENDEAF · OPEN-WEIGHTS 3D SIGN LANGUAGE',
      title: 'Open-weights foundation models for real-time 3D sign language generation.',
      subhead: 'Starting deeply with Hong Kong Sign Language (HKSL) — designed to scale with Deaf communities to every sign language.',
      ctaPrimary: 'Offline Edge',
      ctaSecondary: '3D Translation API',
      ctaEval: 'Join the HKSL blind evaluation ↗',
      pills: ['60+ input languages', '55-Bone + ARKit-52', 'Research preview'],
      stageHud: '3D HKSL DEMO · 60 FPS',
      stageHint: 'SELECT PHRASE',
      blindEvalLink: 'Blind Eval (/eval/) ↗',
      playLabel: 'Play',
      pauseLabel: 'Pause',
    },
    phrases: [
      {
        id: 'home',
        index: '01',
        src: '/videos/opendeaf/home.mp4',
        poster: '/videos/opendeaf/home.jpg',
        cantonese: '屋企食飯',
        cantoneseShort: '屋企食飯',
        gloss: 'Home dinner · Sam',
        status: 'AFFIRMED',
        lociTag: 'SAM · HKSL · DOMESTIC',
      },
      {
        id: 'pudding',
        index: '02',
        src: '/videos/opendeaf/pudding.mp4',
        poster: '/videos/opendeaf/pudding.jpg',
        cantonese: '我想食豆腐花',
        cantoneseShort: '我想食豆腐花',
        gloss: 'Tofu pudding · Amy',
        status: 'AFFIRMED',
        lociTag: 'AMY · HKSL · FIRST-PERSON',
      },
      {
        id: 'lunch',
        index: '03',
        src: '/videos/opendeaf/lunch.mp4',
        poster: '/videos/opendeaf/lunch.jpg',
        cantonese: '我今日仲未食午飯，唔使等我',
        cantoneseShort: '仲未食午飯',
        gloss: 'Haven’t had lunch · Amy',
        status: 'NOT_YET',
        lociTag: 'AMY · HKSL · NOT_YET + WAIVER',
      },
    ],
    capabilities: {
      index: '01 / DEMOS & ARCHITECTURE',
      heading: 'Two ways to run OpenDeaf.',
      lead: 'A shared semantic backbone handles 60+ input languages. Each sign language needs its own grammar and vocabulary. The same 3D motion engine can extend from HKSL to ASL, CSL, BSL, JSL, LSF, Auslan and beyond.',
      splitOffline: {
        kicker: '01 · OpenDeaf1-0.8B Edge',
        title: '100% offline. Even in airplane mode.',
        body: 'Keep everyday conversations on your iPhone or Apple Silicon Mac. One 588 MB package pairs a 4-bit MLX planner with CoreML 3D motion. No cloud calls, telemetry or subscriptions. Free forever for personal use.',
        specs: [
          { k: 'BUNDLE', v: '588 MB (.opendeaf · SHA-256)' },
          { k: 'LATENCY', v: '~85 ms on Apple Silicon' },
          { k: 'NETWORK', v: 'Airplane mode · Zero cloud' },
        ],
      },
      splitApi: {
        kicker: '02 · CLOUD & PRIVATE ON-PREMISE',
        title: '3D Sign Translation API',
        body: 'OpenDeaf1-4B streams 3D signing into live broadcasts and apps. Use OpenDeaf1-35B-A3B Pro for complex official PDFs with 6-point deterministic verification. Enterprises and hospitals can choose hosted cloud or private on-premise deployment, where data stays inside their network.',
        specs: [
          { k: 'PRO · POLARITY', v: '360/360 Cantonese · 356/360 across 60 languages' },
          { k: 'EVENT & POLARITY', v: '0.8059 F1 (Pro) · 0.7906 F1 (4B)' },
          { k: 'PDF PARSE', v: '20.6 ms · 4 pages · deterministic' },
        ],
      },
      splitMotion: {
        kicker: '03 · 3D KINEMATIC ENGINE',
        title: 'Meaning moves from brows to fingertips.',
        body: 'A raised eyebrow can change a sentence. Our shared 3D representation uses continuous 3D joint rotations (rot6d) for 55 bones and ARKit-52 for facial movement. A 4-step flow model and MotionVAE generate continuous motion at 30 FPS.',
        specs: [
          { k: 'GENERATOR', v: '4-Step CFM (36.5 ms · 3.61× Faster)' },
          { k: 'RIG SPEC', v: '55-Bone rot6d + ARKit-52 @ 30 FPS' },
          { k: 'GEOMETRY', v: 'Zero Self-Collision · VRM / MHR' },
        ],
      },
      phoneStatus: 'AIRPLANE MODE',
      phoneLocation: 'MTR ISLAND LINE · LOCAL',
      phoneEngine: 'MLX 4-BIT + COREML · ~85 MS',
      phoneBreakdown: [
        { label: 'MLX 4-bit Planner', size: '423.5 MB', pct: 72 },
        { label: 'HKSL Lexicon (4,234)', size: '63.2 MB', pct: 11 },
        { label: 'CoreML 4-Step CFM', size: '59.0 MB', pct: 10 },
        { label: 'CoreML MotionVAE', size: '20.5 MB', pct: 7 },
      ],
      grammarPromptLabel: 'CANTONESE INPUT → SEMANTIC PLAN',
      grammarNmmLabel: 'FACIAL & HEAD GRAMMAR (SZE 2022)',
      grammarBitsLabel: '6-CLASS POLARITY & MODALITY',
      rigControls: {
        all: 'All 55 Bones',
        hands: 'Hands (30)',
        face: 'ARKit-52 Face',
        dragHint: 'DRAG TO ORBIT 3D',
      },
    },
    grammarCases: [
      {
        id: 'not_yet',
        token: '未',
        statusCode: 'NOT_YET',
        label: 'Still expected',
        sentence: '「醫生仲未打電話嚟。」',
        translation: '“The doctor hasn’t called yet.”',
        actionDelta: 'Keep waiting — pending future event.',
        nonManuals: ['BROW_FURROW', 'HEAD_TILT_BACK', 'NOT_YET_RHYTHM'],
        statusBits: '[0, 0, 1, 0, 0, 0]',
      },
      {
        id: 'negated',
        token: '冇',
        statusCode: 'NEGATED',
        label: 'Did not happen',
        sentence: '「醫生冇打電話嚟。」',
        translation: '“The doctor didn’t call.”',
        actionDelta: 'Closed negative past fact — no default ASL headshake.',
        nonManuals: ['PURE_MANUAL_NEG', 'NEUTRAL_HEAD (Sze 2022)', 'LIP_PRESS'],
        statusBits: '[0, 1, 0, 0, 0, 0]',
      },
      {
        id: 'not_required',
        token: '唔使',
        statusCode: 'NOT_REQUIRED',
        label: 'Optional / waived',
        sentence: '「今日覆診唔使空肚。」',
        translation: '“No need to fast for today’s checkup.”',
        actionDelta: 'Permission / exemption — distinct from prohibition.',
        nonManuals: ['RELAXED_BROW', 'PALM_DISMISS_ARC', 'SOFT_NOD'],
        statusBits: '[0, 0, 0, 0, 0, 1]',
      },
      {
        id: 'prohibited',
        token: '唔准',
        statusCode: 'PROHIBITED',
        label: 'Forbidden',
        sentence: '「病房入面唔准影相。」',
        translation: '“Photography is prohibited inside the ward.”',
        actionDelta: 'Hard rule enforcement — crisp boundary sign + chin lock.',
        nonManuals: ['SHARP_BROW_LOWER', 'CHIN_LOCK', 'STACCATO_STOP'],
        statusBits: '[0, 0, 0, 1, 0, 0]',
      },
    ],
    weights: {
      index: '02 / OPEN WEIGHTS',
      heading: 'Five models. Open weights.',
      lead: 'Inspect the planners, motion generator and decoder. The code is Apache-2.0. The v1 motion weights are a research preview subject to upstream terms.',
      evalLinkLabel: 'Benchmarks & Blind Eval →',
      cards: [
        {
          id: '0.8b',
          name: 'OpenDeaf 0.8B',
          tier: 'EDGE · OFFLINE',
          size: '588 MB',
          metricA: '~85 ms iPhone',
          metricB: 'F1 0.7383',
          summary: 'Single .opendeaf airplane-mode bundle for iOS & macOS Apple Silicon.',
          license: 'Apache-2.0',
          hfRepo: 'OpenDeaf/OpenDeaf1-0.8B',
          hfUrl: 'https://huggingface.co/OpenDeaf/OpenDeaf1-0.8B',
        },
        {
          id: '4b',
          name: 'OpenDeaf 4B',
          tier: 'LIVE BRIDGE',
          size: '~2.5 GB Q4',
          metricA: '110 ms TTFT',
          metricB: 'F1 0.7906',
          summary: '35B-distilled live companion for real-time ASR & WebSocket streaming.',
          license: 'Apache-2.0',
          hfRepo: 'OpenDeaf/OpenDeaf1-4B',
          hfUrl: 'https://huggingface.co/OpenDeaf/OpenDeaf1-4B',
        },
        {
          id: '35b',
          name: 'OpenDeaf 35B-A3B Pro',
          tier: 'FLAGSHIP MOE',
          size: '3B Active / 35B',
          metricA: '360/360 Cant.',
          metricB: 'F1 0.8059',
          summary: 'On-premise model for official PDFs, hospitals and newsrooms, trained in BF16.',
          license: 'Apache-2.0',
          hfRepo: 'OpenDeaf/OpenDeaf1-35B-A3B-Pro',
          hfUrl: 'https://huggingface.co/OpenDeaf/OpenDeaf1-35B-A3B-Pro',
          featured: true,
        },
        {
          id: 'cfm',
          name: 'OpenDeaf Motion 32M Fast',
          tier: '4-STEP CFM DIT',
          size: '59 MB CoreML',
          metricA: '17.25 ms / 3s',
          metricB: 'Zero Collision',
          summary: '4-step Shortcut Flow Matching DiT — 3.61× faster continuous motion.',
          license: 'Preview',
          hfRepo: 'OpenDeaf/OpenDeaf1-Motion-32M-Fast',
          hfUrl: 'https://huggingface.co/OpenDeaf/OpenDeaf1-Motion-32M-Fast',
        },
        {
          id: 'vae',
          name: 'OpenDeaf VAE 10M',
          tier: '3D MOTION VAE',
          size: '20.5 MB CoreML',
          metricA: '6.17 ms Decode',
          metricB: '55-Bone + ARKit-52',
          summary: 'Part-factorized 3D Motion VAE outputting continuous joint rotations (rot6d) and facial cues.',
          license: 'Preview',
          hfRepo: 'OpenDeaf/OpenDeaf1-VAE-10M',
          hfUrl: 'https://huggingface.co/OpenDeaf/OpenDeaf1-VAE-10M',
        },
      ],
      quickstartLabel: 'PYTHON · LOAD THE MLX PLANNER',
      copyLabel: 'Copy',
      copiedLabel: 'Copied',
      links: {
        api: 'API Quickstart ↗',
        enterprise: 'Private On-Premise ↗',
        eval: 'Full Benchmarks & Blind Eval (/eval/) ↗',
      },
    },
    mission: {
      index: '03 / MISSION',
      statement: 'Deaf communities should shape the AI that signs their languages.',
      body: 'OpenDeaf is an open-weights research and engineering effort built on the shoulders of the AI, 3D, and sign-linguistics communities. We publish weights so people can inspect, critique, and adapt the models. Native signers decide whether a message comes through.',
      pillars: [
        {
          index: '01 · SKELETON-ONLY DATA',
          title: 'Zero raw video redistribution.',
          body: 'Only de-identified 55-bone rotations and 52 numeric facial weights leave extraction. Original footage stays with signers.',
        },
        {
          index: '02 · FREE FOREVER ON EDGE',
          title: 'Private by architecture.',
          body: 'The 588 MB personal edition stays free forever. Conversations stay on your device, with no telemetry.',
        },
        {
          index: '03 · HUMAN INTERPRETERS FIRST',
          title: 'Human interpreters take the lead.',
          body: 'The verifier flags high-risk medical and legal passages for a qualified HKSL interpreter.',
        },
      ],
      honestNote: 'Automated benchmarks only. We invite Deaf HKSL signers and interpreters to evaluate the clips without captions.',
      honestCta: 'Join Blind Eval ↗',
      ctaCharter: 'Data & Ethics Charter',
      ctaEval: 'Join Blind Evaluation',
      ctaEnterprise: 'Partner / Contribute',
    },
    enquiries: {
      kicker: 'INSTITUTIONAL, NGO & RESEARCH ENQUIRIES',
      title: 'Pilot OpenDeaf with your organization.',
      body: 'Hospitals, banks, museums, public agencies, Deaf NGOs, and universities can reach our founder directly to schedule a live offline 3D demo, Deaf community evaluation, or private on-premise pilot.',
      emailCta: 'Email vincent@opendeaf.ai',
      whatsappCta: 'WhatsApp +852 5617 1671',
      briefCta: 'Draft a Pilot Brief ↗',
      emailSubject: 'OpenDeaf Institutional / Partnership Enquiry',
      whatsappText: 'Hi Vincent, I am reaching out regarding an OpenDeaf 3D sign language pilot or partnership.',
    },
    footer: {
      tagline: 'OPENDEAF · 3D SIGN LANGUAGE RESEARCH',
      colPlatform: 'PLATFORM',
      colWeights: 'OPEN WEIGHTS',
      colEcosystem: 'ECOSYSTEM',
      directEnquiries: 'DIRECT ENQUIRIES',
      legal:
        'OpenDeaf · Code & verifier under Apache-2.0 · Upstream training datasets carry item-level provenance licenses. Assistive research preview — "human_or_deaf_validation": false.',
    },
  },

  'zh-TW': {
    htmlLang: 'zh-Hant-TW',
    pageTitle: 'OpenDeaf — 即時 3D 手語生成開源基礎模型',
    pageDesc: '將文字、語音與文件轉化為連續 3D 手語的即時 3D 手語生成開源基礎模型家族。以香港手語（HKSL）深耕起步，架構可擴展至全球各種手語。',
    nav: {
      demos: '互動示範',
      models: '開源權重',
      mission: '核心使命',
      eval: '聾人盲測',
      api: 'API',
      enquiries: '合作洽詢',
      cta: '下載權重 ↓',
    },
    railLabels: ['01 首頁', '02 示範', '03 權重', '04 使命'],
    hero: {
      kicker: 'OPENDEAF · 開源 3D 手語基礎模型',
      title: '即時 3D 手語生成開源基礎模型。',
      subhead: '從香港手語（HKSL）深耕起步，架構設計以攜手各地聾人社群擴展至每一種手語為目標。',
      ctaPrimary: '個人離線版',
      ctaSecondary: '3D 手語翻譯 API',
      ctaEval: '參與香港手語無字幕盲測 ↗',
      pills: ['支援 60 多種輸入語言', '55 骨 + ARKit-52', '研究預覽版'],
      stageHud: '3D 香港手語示範 · 60 FPS',
      stageHint: '選擇示範語句',
      blindEvalLink: '無字幕盲測 ↗',
      playLabel: '播放',
      pauseLabel: '暫停',
    },
    phrases: [
      {
        id: 'home',
        index: '01',
        src: '/videos/opendeaf/home.mp4',
        poster: '/videos/opendeaf/home.jpg',
        cantonese: '「屋企食飯」',
        cantoneseShort: '「屋企食飯」',
        gloss: '在家裡吃飯 · Sam',
        status: 'AFFIRMED',
        lociTag: 'SAM · 香港手語 · 日常肯定句',
      },
      {
        id: 'pudding',
        index: '02',
        src: '/videos/opendeaf/pudding.mp4',
        poster: '/videos/opendeaf/pudding.jpg',
        cantonese: '「我想食豆腐花」',
        cantoneseShort: '「想食豆腐花」',
        gloss: '我想吃豆花 · Amy',
        status: 'AFFIRMED',
        lociTag: 'AMY · 香港手語 · 第一人稱意願',
      },
      {
        id: 'lunch',
        index: '03',
        src: '/videos/opendeaf/lunch.mp4',
        poster: '/videos/opendeaf/lunch.jpg',
        cantonese: '「我今日仲未食午飯，唔使等我」',
        cantoneseShort: '「仲未食午飯」',
        gloss: '還沒吃午飯，不用等我 · Amy',
        status: 'NOT_YET',
        lociTag: 'AMY · 香港手語 · 尚未完成 (NOT_YET)',
      },
    ],
    capabilities: {
      index: '01 / 示範與核心架構',
      heading: '兩種使用方式。',
      lead: '共用的語意模型可處理 60 多種輸入語言。每種手語都有自己的語法與詞彙。從香港手語出發，同一套 3D 動作引擎可逐步延伸至 ASL、CSL、BSL、JSL、LSF、Auslan 等手語。',
      splitOffline: {
        kicker: '01 · OpenDeaf1-0.8B Edge',
        title: '100% 離線，開啟飛航模式也能用。',
        body: '單一 588 MB 套件整合 MLX 4 位元語意規劃與 CoreML 3D 動作生成。日常對話全程在 iPhone 或搭載 Apple Silicon 的 Mac 上處理，無須上傳雲端或訂閱，個人使用永久免費。',
        specs: [
          { k: '封裝體積', v: '588 MB（.opendeaf · SHA-256）' },
          { k: '裝置端延遲', v: 'Apple Silicon 約 85 ms' },
          { k: '連線需求', v: '100% 飛航模式 · 零遙測' },
        ],
      },
      splitApi: {
        kicker: '02 · 雲端服務與機構內網部署',
        title: '3D 手語翻譯 API',
        body: 'OpenDeaf1-4B 為直播與應用程式提供即時串流。OpenDeaf1-35B-A3B Pro 處理複雜的 PDF 公文，並執行 6 項確定性核對。企業與醫院可選用雲端服務，或使用機構內部離線伺服器（資料不離開內部網路）。',
        specs: [
          { k: 'Pro 語法狀態', v: '粵語 360/360 · 60 種語言 356/360' },
          { k: '有向事件', v: '0.8059 F1（Pro）· 0.7906 F1（4B）' },
          { k: 'PDF 解析', v: '4 頁 · 20.6 ms · 確定性解析' },
        ],
      },
      splitMotion: {
        kicker: '03 · 連續 3D 動作引擎',
        title: '從指尖到眉梢，動作都能傳達語意。',
        body: '共用的 3D 動作架構以 rot6d 記錄 55 根骨骼的旋轉，搭配 ARKit 的 52 項臉部表情參數。4 步流匹配模型與 MotionVAE 每秒產生 30 格連續動作。',
        specs: [
          { k: '動作生成', v: '4 步 CFM（36.5 ms · 提速 3.61 倍）' },
          { k: '骨架規格', v: '55 骨 rot6d + ARKit-52 @ 30 FPS' },
          { k: '幾何品質', v: '零穿模（0.0 mm）· VRM / MHR' },
        ],
      },
      phoneStatus: '飛航模式',
      phoneLocation: '港鐵港島線 · 本機推論',
      phoneEngine: 'MLX 4-BIT + COREML · 約 85 MS',
      phoneBreakdown: [
        { label: 'MLX 4-bit 規劃器', size: '423.5 MB', pct: 72 },
        { label: '香港手語詞庫 (4,234)', size: '63.2 MB', pct: 11 },
        { label: 'CoreML 4 步 CFM', size: '59.0 MB', pct: 10 },
        { label: 'CoreML MotionVAE', size: '20.5 MB', pct: 7 },
      ],
      grammarPromptLabel: '粵語原文 → 語義狀態規劃',
      grammarNmmLabel: 'SZE (2022) 香港手語非手部語法',
      grammarBitsLabel: '六維語篇狀態向量',
      rigControls: {
        all: '全 55 骨骼',
        hands: '雙手（30 骨）',
        face: 'ARKit-52 臉部',
        dragHint: '拖曳旋轉 3D 骨架',
      },
    },
    grammarCases: [
      {
        id: 'not_yet',
        token: '「未」',
        statusCode: 'NOT_YET',
        label: '尚未發生',
        sentence: '「醫生仲未打電話嚟。」',
        translation: '醫生還沒打電話來。',
        actionDelta: '仍在等待後續發展——專屬手動詞彙與微仰等待節奏。',
        nonManuals: ['BROW_FURROW', 'HEAD_TILT_BACK', 'NOT_YET_RHYTHM'],
        statusBits: '[0, 0, 1, 0, 0, 0]',
      },
      {
        id: 'negated',
        token: '「冇」',
        statusCode: 'NEGATED',
        label: '事實否定',
        sentence: '「醫生冇打電話嚟。」',
        translation: '醫生沒有打電話來。',
        actionDelta: '已結束的否定事實——依 Sze (2022) 採純手動否定，不預設美式手語搖頭。',
        nonManuals: ['PURE_MANUAL_NEG', 'NEUTRAL_HEAD (Sze 2022)', 'LIP_PRESS'],
        statusBits: '[0, 1, 0, 0, 0, 0]',
      },
      {
        id: 'not_required',
        token: '「唔使」',
        statusCode: 'NOT_REQUIRED',
        label: '不必／豁免',
        sentence: '「今日覆診唔使空肚。」',
        translation: '今天回診不必空腹。',
        actionDelta: '明確區分「豁免」與「禁止」，避免醫療指示誤解。',
        nonManuals: ['RELAXED_BROW', 'PALM_DISMISS_ARC', 'SOFT_NOD'],
        statusBits: '[0, 0, 0, 0, 0, 1]',
      },
      {
        id: 'prohibited',
        token: '「唔准」',
        statusCode: 'PROHIBITED',
        label: '明文禁止',
        sentence: '「病房入面唔准影相。」',
        translation: '病房內禁止拍照。',
        actionDelta: '強制禁令邊界——下顎收緊與頓點收勢清楚區隔。',
        nonManuals: ['SHARP_BROW_LOWER', 'CHIN_LOCK', 'STACCATO_STOP'],
        statusBits: '[0, 0, 0, 1, 0, 0]',
      },
    ],
    weights: {
      index: '02 / 開源權重陣容',
      heading: '五款模型，公開權重。',
      lead: '從語意規劃到動作生成與解碼，各階段皆可檢視。程式碼採 Apache-2.0 授權，第一版動作權重為研究預覽版，適用上游授權條款。',
      evalLinkLabel: '完整基準與盲測 →',
      cards: [
        {
          id: '0.8b',
          name: 'OpenDeaf 0.8B',
          tier: '裝置端離線',
          size: '588 MB',
          metricA: 'iPhone 約 85 ms',
          metricB: 'F1 0.7383',
          summary: '單一 .opendeaf 飛航模式封裝，專為 Apple Silicon 打造。',
          license: 'Apache-2.0',
          hfRepo: 'OpenDeaf/OpenDeaf1-0.8B',
          hfUrl: 'https://huggingface.co/OpenDeaf/OpenDeaf1-0.8B',
        },
        {
          id: '4b',
          name: 'OpenDeaf 4B',
          tier: '即時串流橋接',
          size: '約 2.5 GB Q4',
          metricA: '首個詞元 110 ms',
          metricB: 'F1 0.7906',
          summary: '由 35B 旗艦蒸餾而來，支援即時語音串流與 4 步 CFM 動作。',
          license: 'Apache-2.0',
          hfRepo: 'OpenDeaf/OpenDeaf1-4B',
          hfUrl: 'https://huggingface.co/OpenDeaf/OpenDeaf1-4B',
        },
        {
          id: '35b',
          name: 'OpenDeaf 35B-A3B Pro',
          tier: '旗艦 MOE',
          size: '3B 活躍 / 35B',
          metricA: '粵語 360/360',
          metricB: 'F1 0.8059',
          summary: '可部署於機構內部離線伺服器，供醫院與新聞編輯室翻譯 PDF 公文。',
          license: 'Apache-2.0',
          hfRepo: 'OpenDeaf/OpenDeaf1-35B-A3B-Pro',
          hfUrl: 'https://huggingface.co/OpenDeaf/OpenDeaf1-35B-A3B-Pro',
          featured: true,
        },
        {
          id: 'cfm',
          name: 'OpenDeaf Motion 32M Fast',
          tier: '4 步 CFM DIT',
          size: '59 MB CoreML',
          metricA: '17.25 ms / 3 秒',
          metricB: '零穿模',
          summary: '4 步 Shortcut 流匹配動作模型，較教師模型提速 3.61 倍。',
          license: 'Preview',
          hfRepo: 'OpenDeaf/OpenDeaf1-Motion-32M-Fast',
          hfUrl: 'https://huggingface.co/OpenDeaf/OpenDeaf1-Motion-32M-Fast',
        },
        {
          id: 'vae',
          name: 'OpenDeaf VAE 10M',
          tier: '3D 動作自編碼器',
          size: '20.5 MB CoreML',
          metricA: '6.17 ms 解碼',
          metricB: '55 骨 + ARKit-52',
          summary: '分區解耦 3D 動作自編碼器（MotionVAE），精準輸出連續骨骼旋轉與臉部權重。',
          license: 'Preview',
          hfRepo: 'OpenDeaf/OpenDeaf1-VAE-10M',
          hfUrl: 'https://huggingface.co/OpenDeaf/OpenDeaf1-VAE-10M',
        },
      ],
      quickstartLabel: 'PYTHON · 載入 MLX 規劃器',
      copyLabel: '複製',
      copiedLabel: '已複製',
      links: {
        api: 'API 快速入門 ↗',
        enterprise: '私有內部部署 ↗',
        eval: '完整基準與盲測（/eval/）↗',
      },
    },
    mission: {
      index: '03 / 核心使命',
      statement: '讓每一種手語都能在 AI 時代保有自己的語法與表達方式。',
      body: 'OpenDeaf 建立在開源人工智慧、3D 圖學與手語語言學社群的累積之上。我們公開模型權重，讓各地聾人社群能檢視、批評並調整模型。手語是否自然、意思是否清楚，由手語使用者判斷。',
      pillars: [
        {
          index: '01 · 僅提取去識別化骨架',
          title: '絕不再散布原始影片與人臉。',
          body: '僅保留去識別化的 55 骨旋轉與 52 維表情數值，原始影像版權永遠歸屬手語者與原機構。',
        },
        {
          index: '02 · 個人版永久免費',
          title: '以架構落實隱私保護。',
          body: '588 MB 個人離線套件永久免費、零遙測追蹤，私人對話無須上傳任何遠端伺服器。',
        },
        {
          index: '03 · 專業手語傳譯優先',
          title: '高風險情境交由專業人員處理。',
          body: '驗證器會標示醫療及法律文件中的高風險段落，提醒使用者尋求合格的香港手語翻譯員協助。',
        },
      ],
      honestNote: '目前僅有自動化評測結果。我們邀請以香港手語為母語的聾人及手語翻譯員參與無字幕盲測。',
      honestCta: '參與無字幕盲測 ↗',
      ctaCharter: '閱讀資料倫理憲章',
      ctaEval: '參與聾人盲測',
      ctaEnterprise: '機構合作與貢獻',
    },
    enquiries: {
      kicker: '機構、聾人團體與研究合作洽詢',
      title: '與您的機構共同推動離線 3D 手語試點。',
      body: '歡迎醫院、銀行、博物館、公部門、聾人社福機構及大專院校直接聯絡創辦人，預約離線 3D 手語原型示範、聾人社群評測或內網部署合作。',
      emailCta: '電郵 vincent@opendeaf.ai',
      whatsappCta: 'WhatsApp +852 5617 1671',
      briefCta: '填寫試點合作簡報 ↗',
      emailSubject: 'OpenDeaf 機構試點／合作洽詢',
      whatsappText: '您好 Vincent，我們希望了解 OpenDeaf 離線 3D 手語試點及合作機會。',
    },
    footer: {
      tagline: 'OPENDEAF · 3D 手語研究',
      colPlatform: '平台導覽',
      colWeights: '開源模型',
      colEcosystem: '開源生態',
      directEnquiries: '直接聯絡',
      legal:
        'OpenDeaf · 程式碼與驗證器採 Apache-2.0 授權 · 上游訓練資料集保留逐項來源授權宣告。目前為輔助研究預覽版——"human_or_deaf_validation": false。',
    },
  },

  'zh-CN': {
    htmlLang: 'zh-Hans-CN',
    pageTitle: 'OpenDeaf — 实时 3D 手语生成开源基础模型',
    pageDesc: '将文字、语音与文档转化为连续 3D 手语的实时 3D 手语生成开源基础模型家族。从香港手语（HKSL）深耕起步，架构可扩展至全球各种手语。',
    nav: {
      demos: '互动演示',
      models: '开源权重',
      mission: '核心使命',
      eval: '聋人盲测',
      api: 'API',
      enquiries: '合作咨询',
      cta: '获取权重 ↓',
    },
    railLabels: ['01 首页', '02 演示', '03 权重', '04 使命'],
    hero: {
      kicker: 'OPENDEAF · 开源 3D 手语基础模型',
      title: '实时 3D 手语生成开源基础模型。',
      subhead: '从香港手语（HKSL）深耕起步，架构设计以携手各地聋人社区扩展至每一种手语为目标。',
      ctaPrimary: '个人离线版',
      ctaSecondary: '3D 手语翻译 API',
      ctaEval: '参与香港手语无字幕盲测 ↗',
      pills: ['支持 60 多种输入语言', '55 骨 + ARKit-52', '研究预览版'],
      stageHud: '3D 香港手语演示 · 60 FPS',
      stageHint: '选择演示语句',
      blindEvalLink: '无字幕盲测 ↗',
      playLabel: '播放',
      pauseLabel: '暂停',
    },
    phrases: [
      {
        id: 'home',
        index: '01',
        src: '/videos/opendeaf/home.mp4',
        poster: '/videos/opendeaf/home.jpg',
        cantonese: '“屋企食饭”',
        cantoneseShort: '“屋企食饭”',
        gloss: '在家里吃饭 · Sam',
        status: 'AFFIRMED',
        lociTag: 'SAM · 香港手语 · 日常肯定句',
      },
      {
        id: 'pudding',
        index: '02',
        src: '/videos/opendeaf/pudding.mp4',
        poster: '/videos/opendeaf/pudding.jpg',
        cantonese: '“我想食豆腐花”',
        cantoneseShort: '“想食豆腐花”',
        gloss: '我想吃豆腐花 · Amy',
        status: 'AFFIRMED',
        lociTag: 'AMY · 香港手语 · 第一人称意愿',
      },
      {
        id: 'lunch',
        index: '03',
        src: '/videos/opendeaf/lunch.mp4',
        poster: '/videos/opendeaf/lunch.jpg',
        cantonese: '“我今日仲未食午饭，唔使等我”',
        cantoneseShort: '“仲未食午饭”',
        gloss: '还没吃午饭，不用等我 · Amy',
        status: 'NOT_YET',
        lociTag: 'AMY · 香港手语 · 尚未完成 (NOT_YET)',
      },
    ],
    capabilities: {
      index: '01 / 演示与核心架构',
      heading: '两种使用方式。',
      lead: '共享语义模型可处理 60 多种输入语言。每种手语都有自己的语法和词汇。从香港手语出发，同一套 3D 动作引擎可逐步扩展到 ASL、CSL、BSL、JSL、LSF、Auslan 等手语。',
      splitOffline: {
        kicker: '01 · OpenDeaf1-0.8B Edge',
        title: '100% 离线，开启飞行模式也能用。',
        body: '一个 588 MB 安装包集成 MLX 4 位语义规划和 CoreML 3D 动作生成。日常对话全程在 iPhone 或搭载 Apple Silicon 的 Mac 上处理，无需上传云端或订阅，个人使用永久免费。',
        specs: [
          { k: '封装体积', v: '588 MB（.opendeaf · SHA-256）' },
          { k: '端侧延迟', v: 'Apple Silicon 约 85 ms' },
          { k: '网络需求', v: '100% 飞行模式 · 零遥测' },
        ],
      },
      splitApi: {
        kicker: '02 · 云端服务与机构内网部署',
        title: '3D 手语翻译 API',
        body: 'OpenDeaf1-4B 为直播和应用提供实时流式翻译。OpenDeaf1-35B-A3B Pro 处理复杂的 PDF 公文，并执行 6 项确定性校验。企业和医院可选择云端服务，也可使用机构内部离线服务器（数据不离开内网）。',
        specs: [
          { k: 'Pro 语法状态', v: '粤语 360/360 · 60 种语言 356/360' },
          { k: '有向事件', v: '0.8059 F1（Pro）· 0.7906 F1（4B）' },
          { k: 'PDF 解析', v: '4 页 · 20.6 ms · 确定性解析' },
        ],
      },
      splitMotion: {
        kicker: '03 · 连续 3D 动作引擎',
        title: '从指尖到眉梢，动作都能传达语义。',
        body: '共享的 3D 动作架构用 rot6d 表示 55 根骨骼的旋转，结合 ARKit 的 52 个面部表情参数。4 步流匹配模型与 MotionVAE 每秒生成 30 帧连续动作。',
        specs: [
          { k: '动作生成', v: '4 步 CFM（36.5 ms · 提速 3.61 倍）' },
          { k: '骨架规格', v: '55 骨 rot6d + ARKit-52 @ 30 FPS' },
          { k: '几何质量', v: '零穿模（0.0 mm）· VRM / MHR' },
        ],
      },
      phoneStatus: '飞行模式',
      phoneLocation: '港铁港岛线 · 本地推理',
      phoneEngine: 'MLX 4-BIT + COREML · 约 85 MS',
      phoneBreakdown: [
        { label: 'MLX 4-bit 规划器', size: '423.5 MB', pct: 72 },
        { label: '香港手语词库 (4,234)', size: '63.2 MB', pct: 11 },
        { label: 'CoreML 4 步 CFM', size: '59.0 MB', pct: 10 },
        { label: 'CoreML MotionVAE', size: '20.5 MB', pct: 7 },
      ],
      grammarPromptLabel: '粤语原文 → 语义状态规划',
      grammarNmmLabel: 'SZE (2022) 香港手语非手部语法',
      grammarBitsLabel: '六维语篇状态向量',
      rigControls: {
        all: '全 55 骨骼',
        hands: '双手（30 骨）',
        face: 'ARKit-52 面部',
        dragHint: '拖拽旋转 3D 骨架',
      },
    },
    grammarCases: [
      {
        id: 'not_yet',
        token: '“未”',
        statusCode: 'NOT_YET',
        label: '尚未发生',
        sentence: '“医生仲未打电话嚟。”',
        translation: '医生还没打电话来。',
        actionDelta: '仍在等待后续进展——专属手动词汇与微仰等待节奏。',
        nonManuals: ['BROW_FURROW', 'HEAD_TILT_BACK', 'NOT_YET_RHYTHM'],
        statusBits: '[0, 0, 1, 0, 0, 0]',
      },
      {
        id: 'negated',
        token: '“冇”',
        statusCode: 'NEGATED',
        label: '事实否定',
        sentence: '“医生冇打电话嚟。”',
        translation: '医生没有打电话来。',
        actionDelta: '已结束的否定事实——依 Sze (2022) 采用纯手动否定，不默认美式手语摇头。',
        nonManuals: ['PURE_MANUAL_NEG', 'NEUTRAL_HEAD (Sze 2022)', 'LIP_PRESS'],
        statusBits: '[0, 1, 0, 0, 0, 0]',
      },
      {
        id: 'not_required',
        token: '“唔使”',
        statusCode: 'NOT_REQUIRED',
        label: '不必／豁免',
        sentence: '“今日复诊唔使空肚。”',
        translation: '今天复诊不必空腹。',
        actionDelta: '明确区分“豁免”与“禁止”，避免医疗指示误解。',
        nonManuals: ['RELAXED_BROW', 'PALM_DISMISS_ARC', 'SOFT_NOD'],
        statusBits: '[0, 0, 0, 0, 0, 1]',
      },
      {
        id: 'prohibited',
        token: '“唔准”',
        statusCode: 'PROHIBITED',
        label: '明文禁止',
        sentence: '“病房入面唔准影相。”',
        translation: '病房内禁止拍照。',
        actionDelta: '强制禁令边界——下颌收紧与顿点收势清楚区分。',
        nonManuals: ['SHARP_BROW_LOWER', 'CHIN_LOCK', 'STACCATO_STOP'],
        statusBits: '[0, 0, 0, 1, 0, 0]',
      },
    ],
    weights: {
      index: '02 / 开源权重阵容',
      heading: '五款模型，开放权重。',
      lead: '从语义规划到动作生成和解码，每个环节都可查看。代码采用 Apache-2.0 许可，第一版动作权重为研究预览版，适用上游许可条款。',
      evalLinkLabel: '完整基准与盲测 →',
      cards: [
        {
          id: '0.8b',
          name: 'OpenDeaf 0.8B',
          tier: '端侧全离线',
          size: '588 MB',
          metricA: 'iPhone 约 85 ms',
          metricB: 'F1 0.7383',
          summary: '单个 .opendeaf 飞行模式安装包，专为 Apple Silicon 打造。',
          license: 'Apache-2.0',
          hfRepo: 'OpenDeaf/OpenDeaf1-0.8B',
          hfUrl: 'https://huggingface.co/OpenDeaf/OpenDeaf1-0.8B',
        },
        {
          id: '4b',
          name: 'OpenDeaf 4B',
          tier: '实时流桥接',
          size: '约 2.5 GB Q4',
          metricA: '首个词元 110 ms',
          metricB: 'F1 0.7906',
          summary: '由 35B 旗舰蒸馏而来，支持实时语音流与 4 步 CFM 动作。',
          license: 'Apache-2.0',
          hfRepo: 'OpenDeaf/OpenDeaf1-4B',
          hfUrl: 'https://huggingface.co/OpenDeaf/OpenDeaf1-4B',
        },
        {
          id: '35b',
          name: 'OpenDeaf 35B-A3B Pro',
          tier: '旗舰 MOE',
          size: '3B 活跃 / 35B',
          metricA: '粤语 360/360',
          metricB: 'F1 0.8059',
          summary: '可部署在机构内部离线服务器上，供医院和新闻编辑部翻译 PDF 公文。',
          license: 'Apache-2.0',
          hfRepo: 'OpenDeaf/OpenDeaf1-35B-A3B-Pro',
          hfUrl: 'https://huggingface.co/OpenDeaf/OpenDeaf1-35B-A3B-Pro',
          featured: true,
        },
        {
          id: 'cfm',
          name: 'OpenDeaf Motion 32M Fast',
          tier: '4 步 CFM DIT',
          size: '59 MB CoreML',
          metricA: '17.25 ms / 3 秒',
          metricB: '零穿模',
          summary: '4 步 Shortcut 流匹配动作模型，较教师模型提速 3.61 倍。',
          license: 'Preview',
          hfRepo: 'OpenDeaf/OpenDeaf1-Motion-32M-Fast',
          hfUrl: 'https://huggingface.co/OpenDeaf/OpenDeaf1-Motion-32M-Fast',
        },
        {
          id: 'vae',
          name: 'OpenDeaf VAE 10M',
          tier: '3D 动作自编码器',
          size: '20.5 MB CoreML',
          metricA: '6.17 ms 解码',
          metricB: '55 骨 + ARKit-52',
          summary: '分区解耦 3D 动作自编码器（MotionVAE），精准输出连续骨骼旋转与面部权重。',
          license: 'Preview',
          hfRepo: 'OpenDeaf/OpenDeaf1-VAE-10M',
          hfUrl: 'https://huggingface.co/OpenDeaf/OpenDeaf1-VAE-10M',
        },
      ],
      quickstartLabel: 'PYTHON · 加载 MLX 规划器',
      copyLabel: '复制',
      copiedLabel: '已复制',
      links: {
        api: 'API 快速入门 ↗',
        enterprise: '私有本地部署 ↗',
        eval: '完整基准与盲测（/eval/）↗',
      },
    },
    mission: {
      index: '03 / 核心使命',
      statement: '让每一种手语都能在 AI 时代保留自己的语法和表达方式。',
      body: 'OpenDeaf 建立在开源人工智能、3D 图形学与手语语言学社区的积累之上。我们开放模型权重，让各地聋人社区能够检视、批评并调整模型。手语是否自然、意思是否清楚，由手语使用者判断。',
      pillars: [
        {
          index: '01 · 仅提取去识别化骨架',
          title: '绝不再分发原始视频与人脸。',
          body: '仅保留去识别化的 55 骨旋转与 52 维表情数值，原始影像版权永远归属手语者与原机构。',
        },
        {
          index: '02 · 端侧永久免费离线',
          title: '以架构落实隐私保护。',
          body: '588 MB 个人离线套件永久免费、零遥测追踪，私人对话无需上传任何远端服务器。',
        },
        {
          index: '03 · 专业手语传译优先',
          title: '高风险场景由专业人员处理。',
          body: '校验器会标记医疗和法律文件中的高风险段落，提醒用户寻求合格的香港手语翻译员协助。',
        },
      ],
      honestNote: '目前仅有自动化评测结果。我们邀请以香港手语为母语的聋人和手语翻译员参与无字幕盲测。',
      honestCta: '参与无字幕盲测 ↗',
      ctaCharter: '阅读数据伦理宪章',
      ctaEval: '参与聋人盲测',
      ctaEnterprise: '机构合作与贡献',
    },
    enquiries: {
      kicker: '机构、聋人组织与研究合作咨询',
      title: '与您的机构共同推进离线 3D 手语试点。',
      body: '欢迎医院、银行、博物馆、公共部门、聋人公益组织及高校科研团队直接联系创始人，预约离线 3D 手语原型演示、聋人社区盲测或机构内网部署合作。',
      emailCta: '邮件 vincent@opendeaf.ai',
      whatsappCta: 'WhatsApp +852 5617 1671',
      briefCta: '填写试点合作简报 ↗',
      emailSubject: 'OpenDeaf 机构试点与合作咨询',
      whatsappText: '您好 Vincent，我们希望了解 OpenDeaf 离线 3D 手语试点及合作机会。',
    },
    footer: {
      tagline: 'OPENDEAF · 3D 手语研究',
      colPlatform: '平台导航',
      colWeights: '开源模型',
      colEcosystem: '开源生态',
      directEnquiries: '直接联系',
      legal:
        'OpenDeaf · 代码与校验器采用 Apache-2.0 协议 · 上游训练数据集保留逐项来源协议声明。当前为辅助研究预览版——"human_or_deaf_validation": false。',
    },
  },
};
