import type { SiteLang } from './models';

export interface DemoPhrase {
  id: 'pudding' | 'sushi' | 'home';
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
    cta: string;
  };
  railLabels: [string, string, string, string];
  hero: {
    kicker: string;
    titleLine1: string;
    titleLine2: string;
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
    splitGrammar: EditorialSplitCopy;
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
  footer: {
    tagline: string;
    colPlatform: string;
    colWeights: string;
    colEcosystem: string;
    legal: string;
  };
}

export const LANDING_COPY: Record<SiteLang, LandingCopy> = {
  en: {
    htmlLang: 'en',
    pageTitle: 'OpenDeaf1 — Open-Weights 3D Sign Language',
    pageDesc:
      'Open-weights 3D sign language foundation models starting with Hong Kong Sign Language (HKSL). 588 MB offline on iPhone (~85 ms), 55-bone + ARKit-52 continuous motion, Apache-2.0.',
    nav: {
      demos: 'Demos',
      models: 'Open Weights',
      mission: 'Mission',
      eval: 'Blind Eval',
      api: 'API',
      cta: 'Weights ↓',
    },
    railLabels: ['01 HERO', '02 DEMOS', '03 WEIGHTS', '04 MISSION'],
    hero: {
      kicker: 'OPENDEAF1 · HONG KONG SIGN LANGUAGE',
      titleLine1: 'Open-Weights 3D',
      titleLine2: 'Sign Language.',
      subhead:
        'Cantonese and 60 languages to continuous 55-bone 3D HKSL signing. Runs 100% offline on iPhone in 588\u00A0MB.',
      ctaPrimary: 'Explore Open Weights',
      ctaSecondary: 'Read Mission',
      ctaEval: 'Join Deaf Blind Eval (/eval/) ↗',
      pills: ['588 MB Offline · ~85 ms', '55-Bone + ARKit-52', 'Apache-2.0'],
      stageHud: 'LIVE 3D HKSL · 30 FPS',
      stageHint: 'SELECT PHRASE',
      blindEvalLink: 'Blind Eval (/eval/) ↗',
      playLabel: 'Play',
      pauseLabel: 'Pause',
    },
    phrases: [
      {
        id: 'pudding',
        index: '01',
        src: '/videos/opendeaf/pudding.mp4',
        poster: '/videos/opendeaf/pudding.jpg',
        cantonese: '我想食豆腐花',
        cantoneseShort: '我想食豆腐花',
        gloss: 'Tofu pudding',
        status: 'AFFIRMED',
        lociTag: 'LOCUS 01 · SELF → DESIRE',
      },
      {
        id: 'sushi',
        index: '02',
        src: '/videos/opendeaf/sushi.mp4',
        poster: '/videos/opendeaf/sushi.jpg',
        cantonese: '我們星期日夜晚去食壽司',
        cantoneseShort: '星期日食壽司',
        gloss: 'Sunday sushi',
        status: 'AFFIRMED',
        lociTag: 'LOCUS 03 · TIME ANCHOR',
      },
      {
        id: 'home',
        index: '03',
        src: '/videos/opendeaf/home.mp4',
        poster: '/videos/opendeaf/home.jpg',
        cantonese: '屋企食飯',
        cantoneseShort: '屋企食飯',
        gloss: 'Home dinner',
        status: 'AFFIRMED',
        lociTag: 'LOCUS 02 · DOMESTIC',
      },
    ],
    capabilities: {
      index: '01 / DEMOS & ARCHITECTURE',
      heading: 'Built for the MTR. Engineered for real grammar.',
      lead: 'No dictionary stitching. No cloud dependency. Continuous 3D signing from semantic intent to fingertip trajectory.',
      splitOffline: {
        kicker: '01 · ON-DEVICE EDGE',
        title: 'True airplane-mode iPhone 3D signing.',
        body: 'One 588 MB .opendeaf bundle pairs 4-bit MLX planning with CoreML 4-step Flow Matching and MotionVAE on Apple Silicon. Works underground on the MTR at ~85 ms with zero internet and zero telemetry.',
        specs: [
          { k: 'BUNDLE', v: '588 MB (.opendeaf · SHA-256)' },
          { k: 'LATENCY', v: '~85 ms on Apple Silicon' },
          { k: 'NETWORK', v: '100% Airplane Mode · Zero Cloud' },
        ],
      },
      splitGrammar: {
        kicker: '02 · HKSL LINGUISTICS',
        title: 'Real sign grammar, not word-by-word guessing.',
        body: 'Before moving a single joint, OpenDeaf1 resolves 6-way Cantonese polarity, passive role flips, Sze (2022) HKSL non-manual expressions, and exact zero-float rational numerals.',
        specs: [
          { k: 'POLARITY', v: '6-Way Status · 360/360 Cant.' },
          { k: 'DIRECTED F1', v: '0.8059 (35B) · 0.7906 (4B)' },
          { k: 'CIVIC PDF', v: 'Exact Rationals · 20.6 ms Parse' },
        ],
      },
      splitMotion: {
        kicker: '03 · 3D KINEMATIC ENGINE',
        title: 'Continuous 55-bone motion, zero SMPL-X lock-in.',
        body: 'Our 4-step Shortcut CFM DiT (32M) and 6-Group MotionVAE (10M) generate smooth rot6d finger trajectories and 52 ARKit facial cues at 30 FPS — commercial-safe on open VRM/MHR rigs with 0.0 mm self-penetration.',
        specs: [
          { k: 'GENERATOR', v: '4-Step CFM (36.5 ms · 3.61× Faster)' },
          { k: 'RIG SPEC', v: '55-Bone rot6d + ARKit-52 @ 30 FPS' },
          { k: 'GEOMETRY', v: '0.0 mm Penetration · VRM / MHR' },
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
      grammarNmmLabel: 'SZE (2022) HKSL NON-MANUALS',
      grammarBitsLabel: '6-WAY DISCOURSE VECTOR',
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
      heading: 'Five open models. One shared 3D pipeline.',
      lead: 'From 588 MB airplane-mode iPhone to single-workstation 35B MoE. Apache-2.0 code and weights — inspect every checkpoint.',
      evalLinkLabel: 'Benchmarks & Blind Eval →',
      cards: [
        {
          id: '0.8b',
          name: 'OpenDeaf1-0.8B',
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
          name: 'OpenDeaf1-4B',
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
          name: 'OpenDeaf1-35B-A3B-Pro',
          tier: 'FLAGSHIP MOE',
          size: '3B Active / 35B',
          metricA: '360/360 Cant.',
          metricB: 'F1 0.8059',
          summary: 'Air-gapped civic PDF, hospital, and newsroom flagship trained in BF16.',
          license: 'Apache-2.0',
          hfRepo: 'OpenDeaf/OpenDeaf1-35B-A3B-Pro',
          hfUrl: 'https://huggingface.co/OpenDeaf/OpenDeaf1-35B-A3B-Pro',
          featured: true,
        },
        {
          id: 'cfm',
          name: 'OpenDeaf1-Motion-32M-Fast',
          tier: '4-STEP CFM DIT',
          size: '59 MB CoreML',
          metricA: '17.25 ms / 3s',
          metricB: '0.0 mm Pen.',
          summary: '4-step Shortcut Flow Matching DiT — 3.61× faster continuous motion.',
          license: 'Apache-2.0',
          hfRepo: 'OpenDeaf/OpenDeaf1-Motion-32M-Fast',
          hfUrl: 'https://huggingface.co/OpenDeaf/OpenDeaf1-Motion-32M-Fast',
        },
        {
          id: 'vae',
          name: 'OpenDeaf1-VAE-10M',
          tier: '3D MOTION CODEC',
          size: '20.5 MB CoreML',
          metricA: '6.17 ms Decode',
          metricB: '55-Bone + ARKit-52',
          summary: '6-Group continuous 3D motion codec outputting rot6d and facial cues.',
          license: 'Apache-2.0',
          hfRepo: 'OpenDeaf/OpenDeaf1-VAE-10M',
          hfUrl: 'https://huggingface.co/OpenDeaf/OpenDeaf1-VAE-10M',
        },
      ],
      quickstartLabel: 'PYTHON QUICKSTART · 3 LINES',
      copyLabel: 'Copy',
      copiedLabel: 'Copied',
      links: {
        api: 'API Playground (/api/) ↗',
        enterprise: 'Air-Gapped On-Prem (/enterprise/) ↗',
        eval: 'Full Benchmarks & Blind Eval (/eval/) ↗',
      },
    },
    mission: {
      index: '03 / MISSION',
      statement: 'Sign language infrastructure should belong to the Deaf community — never locked behind a cloud paywall.',
      body: 'OpenDeaf exists so sign language AI is open-weight, runs offline in your pocket, and stays auditable by native signers. Automated benchmarks only prove our pipeline works — Deaf signers decide whether it communicates.',
      pillars: [
        {
          index: '01 · SKELETON-ONLY DATA',
          title: 'Zero raw video redistribution.',
          body: 'Only de-identified 55-bone rotations and 52 numeric facial weights leave extraction. Original footage stays with signers.',
        },
        {
          index: '02 · FREE FOREVER ON EDGE',
          title: 'Private by architecture.',
          body: 'Personal 588 MB offline weights stay free forever with zero telemetry — hospital, legal, and family chats stay on-device.',
        },
        {
          index: '03 · HUMAN INTERPRETERS FIRST',
          title: 'Assistive bridge, never replacement.',
          body: 'High-stakes medical or legal clauses abstain fail-closed and defer to qualified human HKSL interpreters.',
        },
      ],
      honestNote:
        'Native HKSL Deaf signer & certified interpreter caption-hidden blind evaluation is actively in progress.',
      honestCta: 'Join Blind Eval ↗',
      ctaCharter: 'Data & Ethics Charter',
      ctaEval: 'Join Blind Evaluation',
      ctaEnterprise: 'Partner / Contribute',
    },
    footer: {
      tagline: 'OPEN-WEIGHTS 3D SIGN LANGUAGE · HONG KONG SIGN LANGUAGE',
      colPlatform: 'PLATFORM',
      colWeights: 'OPEN WEIGHTS',
      colEcosystem: 'ECOSYSTEM',
      legal:
        'OpenDeaf1 · Code & verifier under Apache-2.0 · Upstream training datasets carry item-level provenance licenses. Assistive research preview — "human_or_deaf_validation": false.',
    },
  },

  'zh-TW': {
    htmlLang: 'zh-Hant-TW',
    pageTitle: 'OpenDeaf1 — 開源權重 3D 手語基礎模型',
    pageDesc:
      '開源權重 3D 手語基礎模型，從香港手語（HKSL）出發。588 MB iPhone 全離線運行（約 85 ms）、55 骨＋ARKit-52 連續動作、Apache-2.0 開源授權。',
    nav: {
      demos: '即時示範',
      models: '開源權重',
      mission: '核心使命',
      eval: '聾人盲測',
      api: 'API',
      cta: '下載權重 ↓',
    },
    railLabels: ['01 首頁', '02 示範', '03 權重', '04 使命'],
    hero: {
      kicker: 'OPENDEAF1 · 香港手語基礎模型',
      titleLine1: '開源權重 3D',
      titleLine2: '手語基礎模型。',
      subhead:
        '將粵語與 60 種語言轉化為連續 55 骨 3D 香港手語，588\u00A0MB 即可於 iPhone 100% 離線運行。',
      ctaPrimary: '探索開源權重',
      ctaSecondary: '閱讀核心使命',
      ctaEval: '參與聾人無字幕盲測（/eval/）↗',
      pills: ['588 MB 離線 · 約 85 ms', '55 骨 + ARKit-52', 'Apache-2.0'],
      stageHud: '即時 3D 香港手語 · 30 FPS',
      stageHint: '點擊切換示範',
      blindEvalLink: '無字幕盲測 ↗',
      playLabel: '播放',
      pauseLabel: '暫停',
    },
    phrases: [
      {
        id: 'pudding',
        index: '01',
        src: '/videos/opendeaf/pudding.mp4',
        poster: '/videos/opendeaf/pudding.jpg',
        cantonese: '「我想食豆腐花」',
        cantoneseShort: '「想食豆腐花」',
        gloss: '我想吃豆花',
        status: 'AFFIRMED',
        lociTag: '空間點位 01 · 第一人稱意願',
      },
      {
        id: 'sushi',
        index: '02',
        src: '/videos/opendeaf/sushi.mp4',
        poster: '/videos/opendeaf/sushi.jpg',
        cantonese: '「我們星期日夜晚去食壽司」',
        cantoneseShort: '「星期日壽司」',
        gloss: '星期日吃壽司',
        status: 'AFFIRMED',
        lociTag: '空間點位 03 · 未來時間軸',
      },
      {
        id: 'home',
        index: '03',
        src: '/videos/opendeaf/home.mp4',
        poster: '/videos/opendeaf/home.jpg',
        cantonese: '「屋企食飯」',
        cantoneseShort: '「屋企食飯」',
        gloss: '在家裡吃飯',
        status: 'AFFIRMED',
        lociTag: '空間點位 02 · 日常地點動作',
      },
    ],
    capabilities: {
      index: '01 / 示範與核心架構',
      heading: '地鐵斷網照常打手語，語法不再逐字拼湊。',
      lead: '告別生硬的詞典拼接與雲端依賴——從語義意圖到指尖軌跡，端到端連續 3D 生成。',
      splitOffline: {
        kicker: '01 · 端側真離線',
        title: '飛航模式也能跑的 iPhone 3D 手語。',
        body: '單一 588 MB .opendeaf 封裝整合 4-bit MLX 語義規劃與 CoreML 4 步流匹配及動作解碼器。即使置身地下鐵路完全無訊號，仍以約 85 ms 本機即時生成，零雲端上傳。',
        specs: [
          { k: '封裝體積', v: '588 MB（.opendeaf · SHA-256）' },
          { k: '端側延遲', v: 'Apple Silicon 約 85 ms' },
          { k: '連線需求', v: '100% 飛航模式 · 零遙測' },
        ],
      },
      splitGrammar: {
        kicker: '02 · 香港手語語法',
        title: '理解真實手語語法，而非逐字生硬直譯。',
        body: '在驅動任何一根骨骼前，OpenDeaf1 會先完整辨識「未」、「冇」、「唔使」、「唔准」等六類語法狀態、粵語被動語態與 Sze (2022) 非手部表情，並以零浮點有理數精確處理數字。',
        specs: [
          { k: '語法狀態', v: '六態精準辨識 · 粵語 360/360' },
          { k: '有向事件 F1', v: '0.8059（35B）· 0.7906（4B）' },
          { k: '公共文件', v: '精確有理數 · 20.6 ms PDF 解析' },
        ],
      },
      splitMotion: {
        kicker: '03 · 連續 3D 動作引擎',
        title: '連續 55 骨 3D 動作，徹底擺脫 SMPL-X 商用枷鎖。',
        body: '4 步 Shortcut CFM DiT（32M）搭配 6 分組 MotionVAE（10M），以 30 FPS 輸出 rot6d 骨骼旋轉與 52 維 ARKit 臉部表情，達成 0.0 mm 身體穿模並採用可商用 VRM／MHR 骨架標準。',
        specs: [
          { k: '動作生成', v: '4 步 CFM（36.5 ms · 提速 3.61 倍）' },
          { k: '骨架規格', v: '55 骨 rot6d + ARKit-52 @ 30 FPS' },
          { k: '幾何品質', v: '0.0 mm 穿模 · VRM / MHR 商用安全' },
        ],
      },
      phoneStatus: '飛航模式',
      phoneLocation: '港鐵港島線 · 本機推理',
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
      heading: '五款開源模型，統一 3D 手語管線。',
      lead: '從 588 MB 飛航模式手機到單機 35B 旗艦 MoE，程式碼與核心權重全面開源可檢驗。',
      evalLinkLabel: '完整基準與盲測 →',
      cards: [
        {
          id: '0.8b',
          name: 'OpenDeaf1-0.8B',
          tier: '端側全離線',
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
          name: 'OpenDeaf1-4B',
          tier: '即時串流橋接',
          size: '約 2.5 GB Q4',
          metricA: '110 ms 首幀',
          metricB: 'F1 0.7906',
          summary: '由 35B 旗艦蒸餾而來，支援即時語音串流與 4 步 CFM 動作。',
          license: 'Apache-2.0',
          hfRepo: 'OpenDeaf/OpenDeaf1-4B',
          hfUrl: 'https://huggingface.co/OpenDeaf/OpenDeaf1-4B',
        },
        {
          id: '35b',
          name: 'OpenDeaf1-35B-A3B-Pro',
          tier: '旗艦 MOE',
          size: '3B 活躍 / 35B',
          metricA: '粵語 360/360',
          metricB: 'F1 0.8059',
          summary: '單台工作站即可部署的公共 PDF、醫院與新聞室旗艦模型。',
          license: 'Apache-2.0',
          hfRepo: 'OpenDeaf/OpenDeaf1-35B-A3B-Pro',
          hfUrl: 'https://huggingface.co/OpenDeaf/OpenDeaf1-35B-A3B-Pro',
          featured: true,
        },
        {
          id: 'cfm',
          name: 'OpenDeaf1-Motion-32M-Fast',
          tier: '4 步 CFM DIT',
          size: '59 MB CoreML',
          metricA: '17.25 ms / 3 秒',
          metricB: '0.0 mm 穿模',
          summary: '4 步 Shortcut 流匹配動作模型，較教師模型提速 3.61 倍。',
          license: 'Apache-2.0',
          hfRepo: 'OpenDeaf/OpenDeaf1-Motion-32M-Fast',
          hfUrl: 'https://huggingface.co/OpenDeaf/OpenDeaf1-Motion-32M-Fast',
        },
        {
          id: 'vae',
          name: 'OpenDeaf1-VAE-10M',
          tier: '3D 動作編解碼',
          size: '20.5 MB CoreML',
          metricA: '6.17 ms 解碼',
          metricB: '55 骨 + ARKit-52',
          summary: '6 分組連續動作編解碼器，精準輸出骨骼旋轉與臉部權重。',
          license: 'Apache-2.0',
          hfRepo: 'OpenDeaf/OpenDeaf1-VAE-10M',
          hfUrl: 'https://huggingface.co/OpenDeaf/OpenDeaf1-VAE-10M',
        },
      ],
      quickstartLabel: 'PYTHON 快速上手 · 3 行程式碼',
      copyLabel: '複製',
      copiedLabel: '已複製',
      links: {
        api: 'API 互動測試（/api/）↗',
        enterprise: '機構隔離部署（/enterprise/）↗',
        eval: '完整基準與盲測（/eval/）↗',
      },
    },
    mission: {
      index: '03 / 核心使命',
      statement: '手語基礎設施應屬於聾人社群，絕不該被鎖在封閉的雲端付費牆之後。',
      body: 'OpenDeaf 堅持開源權重、端側離線與公開可查驗，讓日常、醫療與家庭溝通都能在裝置本地完成。自動化基準只證明工程管線成立——最終是否清晰自然，由母語聾人社群決定。',
      pillars: [
        {
          index: '01 · 僅提取去識別化骨架',
          title: '絕不再散布原始影片與人臉。',
          body: '僅保留去識別化的 55 骨旋轉與 52 維表情數值，原始影像版權永遠歸屬手語者與原機構。',
        },
        {
          index: '02 · 端側永久免費離線',
          title: '以架構落實隱私保護。',
          body: '588 MB 個人離線套件永久免費、零遙測追蹤，私人對話無須上傳任何遠端伺服器。',
        },
        {
          index: '03 · 專業手語傳譯優先',
          title: '日常輔助橋樑，絕非取代傳譯員。',
          body: '遇到醫療、法律等高風險條文時採 Fail-Closed 停機護欄，引導轉介註冊香港手語傳譯員。',
        },
      ],
      honestNote:
        '由香港母語聾人與註冊手語傳譯員執行的正式無字幕盲測正積極進行中。',
      honestCta: '參與無字幕盲測 ↗',
      ctaCharter: '閱讀資料倫理憲章',
      ctaEval: '參與聾人盲測',
      ctaEnterprise: '機構合作與貢獻',
    },
    footer: {
      tagline: '開源權重 3D 手語基礎模型 · 香港手語',
      colPlatform: '平台導覽',
      colWeights: '開源模型',
      colEcosystem: '開源生態',
      legal:
        'OpenDeaf1 · 程式碼與驗證器採 Apache-2.0 授權 · 上游訓練資料集保留逐項來源授權宣告。目前為輔助研究預覽版——"human_or_deaf_validation": false。',
    },
  },

  'zh-CN': {
    htmlLang: 'zh-Hans-CN',
    pageTitle: 'OpenDeaf1 — 开源权重 3D 手语基础模型',
    pageDesc:
      '开源权重 3D 手语基础模型，从香港手语（HKSL）出发。588 MB iPhone 全离线运行（约 85 ms）、55 骨＋ARKit-52 连续动作、Apache-2.0 开源协议。',
    nav: {
      demos: '实时演示',
      models: '开源权重',
      mission: '核心使命',
      eval: '聋人盲测',
      api: 'API',
      cta: '获取权重 ↓',
    },
    railLabels: ['01 首页', '02 演示', '03 权重', '04 使命'],
    hero: {
      kicker: 'OPENDEAF1 · 香港手语基础模型',
      titleLine1: '开源权重 3D',
      titleLine2: '手语基础模型。',
      subhead:
        '将粤语与 60 种语言实时转化为连续 55 骨 3D 香港手语，588\u00A0MB 即可在 iPhone 100% 离线运行。',
      ctaPrimary: '探索开源权重',
      ctaSecondary: '阅读核心使命',
      ctaEval: '参与聋人无字幕盲测（/eval/）↗',
      pills: ['588 MB 离线 · 约 85 ms', '55 骨 + ARKit-52', 'Apache-2.0'],
      stageHud: '实时 3D 香港手语 · 30 FPS',
      stageHint: '点击切换示范',
      blindEvalLink: '无字幕盲测 ↗',
      playLabel: '播放',
      pauseLabel: '暂停',
    },
    phrases: [
      {
        id: 'pudding',
        index: '01',
        src: '/videos/opendeaf/pudding.mp4',
        poster: '/videos/opendeaf/pudding.jpg',
        cantonese: '“我想食豆腐花”',
        cantoneseShort: '“想食豆腐花”',
        gloss: '我想吃豆腐花',
        status: 'AFFIRMED',
        lociTag: '空间点位 01 · 第一人称意愿',
      },
      {
        id: 'sushi',
        index: '02',
        src: '/videos/opendeaf/sushi.mp4',
        poster: '/videos/opendeaf/sushi.jpg',
        cantonese: '“我们星期日夜晚去食寿司”',
        cantoneseShort: '“星期日寿司”',
        gloss: '星期日吃寿司',
        status: 'AFFIRMED',
        lociTag: '空间点位 03 · 未来时间轴',
      },
      {
        id: 'home',
        index: '03',
        src: '/videos/opendeaf/home.mp4',
        poster: '/videos/opendeaf/home.jpg',
        cantonese: '“屋企食饭”',
        cantoneseShort: '“屋企食饭”',
        gloss: '在家里吃饭',
        status: 'AFFIRMED',
        lociTag: '空间点位 02 · 日常地点动作',
      },
    ],
    capabilities: {
      index: '01 / 演示与核心架构',
      heading: '地铁断网照常打手语，语法不再逐词拼凑。',
      lead: '告别生硬的词典拼接与云端依赖——从语义意图到指尖轨迹，端到端连续 3D 生成。',
      splitOffline: {
        kicker: '01 · 端侧真离线',
        title: '飞行模式也能跑的 iPhone 3D 手语。',
        body: '单个 588 MB .opendeaf 安装包集成 4-bit MLX 语义规划与 CoreML 4 步流匹配及动作解码器。即使在地下铁路完全无信号，仍以约 85 ms 本地实时生成，零云端上传。',
        specs: [
          { k: '封装体积', v: '588 MB（.opendeaf · SHA-256）' },
          { k: '端侧延迟', v: 'Apple Silicon 约 85 ms' },
          { k: '网络需求', v: '100% 飞行模式 · 零遥测' },
        ],
      },
      splitGrammar: {
        kicker: '02 · 香港手语语法',
        title: '理解真实手语语法，而非逐词生硬直译。',
        body: '在驱动任何一根骨骼前，OpenDeaf1 会先完整区分“未”、“冇”、“唔使”、“唔准”等六类语法状态、粤语被动语态与 Sze (2022) 非手部表情，并以零浮点有理数精确处理数字。',
        specs: [
          { k: '语法状态', v: '六态精准识别 · 粤语 360/360' },
          { k: '有向事件 F1', v: '0.8059（35B）· 0.7906（4B）' },
          { k: '公共文档', v: '精确有理数 · 20.6 ms PDF 解析' },
        ],
      },
      splitMotion: {
        kicker: '03 · 连续 3D 动作引擎',
        title: '连续 55 骨 3D 动作，彻底摆脱 SMPL-X 商用限制。',
        body: '4 步 Shortcut CFM DiT（32M）配合 6 分组 MotionVAE（10M），以 30 FPS 输出 rot6d 骨骼旋转与 52 维 ARKit 面部表情，实现 0.0 mm 身体穿模并采用可商用 VRM／MHR 骨架标准。',
        specs: [
          { k: '动作生成', v: '4 步 CFM（36.5 ms · 提速 3.61 倍）' },
          { k: '骨架规格', v: '55 骨 rot6d + ARKit-52 @ 30 FPS' },
          { k: '几何质量', v: '0.0 mm 穿模 · VRM / MHR 商用安全' },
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
      heading: '五款开源模型，统一 3D 手语管线。',
      lead: '从 588 MB 飞行模式手机到单机 35B 旗舰 MoE，代码与核心权重全面开源可审计。',
      evalLinkLabel: '完整基准与盲测 →',
      cards: [
        {
          id: '0.8b',
          name: 'OpenDeaf1-0.8B',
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
          name: 'OpenDeaf1-4B',
          tier: '实时流桥接',
          size: '约 2.5 GB Q4',
          metricA: '110 ms 首帧',
          metricB: 'F1 0.7906',
          summary: '由 35B 旗舰蒸馏而来，支持实时语音流与 4 步 CFM 动作。',
          license: 'Apache-2.0',
          hfRepo: 'OpenDeaf/OpenDeaf1-4B',
          hfUrl: 'https://huggingface.co/OpenDeaf/OpenDeaf1-4B',
        },
        {
          id: '35b',
          name: 'OpenDeaf1-35B-A3B-Pro',
          tier: '旗舰 MOE',
          size: '3B 活跃 / 35B',
          metricA: '粤语 360/360',
          metricB: 'F1 0.8059',
          summary: '单台工作站即可部署的公共 PDF、医院与新闻室旗舰模型。',
          license: 'Apache-2.0',
          hfRepo: 'OpenDeaf/OpenDeaf1-35B-A3B-Pro',
          hfUrl: 'https://huggingface.co/OpenDeaf/OpenDeaf1-35B-A3B-Pro',
          featured: true,
        },
        {
          id: 'cfm',
          name: 'OpenDeaf1-Motion-32M-Fast',
          tier: '4 步 CFM DIT',
          size: '59 MB CoreML',
          metricA: '17.25 ms / 3 秒',
          metricB: '0.0 mm 穿模',
          summary: '4 步 Shortcut 流匹配动作模型，较教师模型提速 3.61 倍。',
          license: 'Apache-2.0',
          hfRepo: 'OpenDeaf/OpenDeaf1-Motion-32M-Fast',
          hfUrl: 'https://huggingface.co/OpenDeaf/OpenDeaf1-Motion-32M-Fast',
        },
        {
          id: 'vae',
          name: 'OpenDeaf1-VAE-10M',
          tier: '3D 动作编解码',
          size: '20.5 MB CoreML',
          metricA: '6.17 ms 解码',
          metricB: '55 骨 + ARKit-52',
          summary: '6 分组连续动作编解码器，精准输出骨骼旋转与面部权重。',
          license: 'Apache-2.0',
          hfRepo: 'OpenDeaf/OpenDeaf1-VAE-10M',
          hfUrl: 'https://huggingface.co/OpenDeaf/OpenDeaf1-VAE-10M',
        },
      ],
      quickstartLabel: 'PYTHON 快速上手 · 3 行代码',
      copyLabel: '复制',
      copiedLabel: '已复制',
      links: {
        api: 'API 交互测试（/api/）↗',
        enterprise: '机构离线部署（/enterprise/）↗',
        eval: '完整基准与盲测（/eval/）↗',
      },
    },
    mission: {
      index: '03 / 核心使命',
      statement: '手语基础设施应属于聋人社区，绝不该被锁在封闭的云端付费墙之后。',
      body: 'OpenDeaf 坚持开源权重、端侧离线与公开可审计，让日常、医疗与家庭沟通都能在设备本地完成。自动化基准只证明工程管线成立——最终是否清晰自然，由母语聋人社区决定。',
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
          title: '日常辅助桥梁，绝非取代传译员。',
          body: '遇到医疗、法律等高风险条款时采用 Fail-Closed 停机护栏，引导转介注册香港手语传译员。',
        },
      ],
      honestNote:
        '由香港母语聋人与注册手语传译员执行的正式无字幕盲测正积极进行中。',
      honestCta: '参与无字幕盲测 ↗',
      ctaCharter: '阅读数据伦理宪章',
      ctaEval: '参与聋人盲测',
      ctaEnterprise: '机构合作与贡献',
    },
    footer: {
      tagline: '开源权重 3D 手语基础模型 · 香港手语',
      colPlatform: '平台导航',
      colWeights: '开源模型',
      colEcosystem: '开源生态',
      legal:
        'OpenDeaf1 · 代码与校验器采用 Apache-2.0 协议 · 上游训练数据集保留逐项来源协议声明。当前为辅助研究预览版——"human_or_deaf_validation": false。',
    },
  },
};
