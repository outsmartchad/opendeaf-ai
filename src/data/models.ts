export type SiteLang = 'en' | 'zh-TW' | 'zh-CN';

export const HUMAN_OR_DEAF_VALIDATION = false as const;

export interface ModelTierSpec {
  id: string;
  name: string;
  hfRepo: string;
  cardPath: string;
  activeParams: string;
  hardware: Record<SiteLang, string>;
  packageSize: string;
  latency: Record<SiteLang, string>;
  cantStatusOrig: string;
  cantStatusCant: string;
  cantStatusBoth: string;
  lang60Status: string;
  naturalCantonese: string;
  spokenF1: string;
  directedEventF1: string;
  highlight?: boolean;
  role: Record<SiteLang, string>;
  useCase: Record<SiteLang, string>;
}

export const MODEL_FAMILY: ModelTierSpec[] = [
  {
    id: '0.8b',
    name: 'OpenDeaf1-0.8B (v1 / v2)',
    hfRepo: 'opendeaf/OpenDeaf1-0.8B',
    cardPath: 'hf-release-cards/OpenDeaf1-0.8B/README.md',
    activeParams: '0.8B + 42M motion',
    hardware: {
      en: 'iPhone / Mac (Apple Silicon MLX + CoreML)',
      'zh-TW': 'iPhone / Mac（Apple Silicon MLX + CoreML）',
      'zh-CN': 'iPhone / Mac（Apple Silicon MLX + CoreML）',
    },
    packageSize: '588 MB',
    latency: {
      en: '~85 ms end-to-end (100% offline)',
      'zh-TW': '約 85 ms 端到端（100% 離線）',
      'zh-CN': '约 85 ms 端到端（100% 离线）',
    },
    cantStatusOrig: '324/360 (v2) · 316/360 (v1)',
    cantStatusCant: '322/360 (v2) · 306/360 (v1)',
    cantStatusBoth: '314/360 (v2) · 294/360 (v1)',
    lang60Status: '306/360 (v2) · 297/360 (v1)',
    naturalCantonese: '139/178 (v2)',
    spokenF1: '0.6575 (v1) · 0.5833 (v2)',
    directedEventF1: '0.7383 (v2)',
    role: {
      en: 'Offline Edge All-in-One',
      'zh-TW': '端側全離線一體版',
      'zh-CN': '端侧全离线一体版',
    },
    useCase: {
      en: 'Subway / airplane-mode daily communication · 6/6 offline HK Cantonese status',
      'zh-TW': '地鐵／飛航模式日常通訊 · 離線粵語六態 6/6 滿分',
      'zh-CN': '地铁／飞行模式日常沟通 · 离线粤语六态 6/6 满分',
    },
  },
  {
    id: '4b',
    name: 'OpenDeaf1-4B (v2 · 35B-Distilled)',
    hfRepo: 'opendeaf/OpenDeaf1-4B',
    cardPath: 'hf-release-cards/OpenDeaf1-4B/README.md',
    activeParams: '4.0B + 42M motion',
    hardware: {
      en: 'Consumer GPU / NVIDIA DGX Spark',
      'zh-TW': '消費級 GPU / NVIDIA DGX Spark',
      'zh-CN': '消费级 GPU / NVIDIA DGX Spark',
    },
    packageSize: '~2.5 GB (Q4)',
    latency: {
      en: '36.5 ms motion · 59 ms ping · 110 ms TTFT',
      'zh-TW': '36.5 ms 動作 · 59 ms 連線 · 110 ms 首幀',
      'zh-CN': '36.5 ms 动作 · 59 ms 连接 · 110 ms 首帧',
    },
    cantStatusOrig: '355/360 (v2) · 357/360 (v1)',
    cantStatusCant: '353/360 (v2) · 356/360 (v1)',
    cantStatusBoth: '349/360 (v2) · 353/360 (v1)',
    lang60Status: '327/360 (54/60 NOT_YET)',
    naturalCantonese: '162/178',
    spokenF1: '0.7436 (v2 · 0 false assert)',
    directedEventF1: '0.7906 (v2 · +2.72% vs v1)',
    role: {
      en: 'Live Real-Time Bridge',
      'zh-TW': '線上即時串流橋接版',
      'zh-CN': '在线实时流桥接版',
    },
    useCase: {
      en: 'Live speech ASR & companion streaming over WebSocket (.od3m)',
      'zh-TW': '即時語音辨識與行動端串流（WebSocket .od3m）',
      'zh-CN': '实时语音识别与移动端流式翻译（WebSocket .od3m）',
    },
  },
  {
    id: '35b-pro',
    name: 'OpenDeaf1-35B-A3B Pro',
    hfRepo: 'opendeaf/OpenDeaf1-35B-A3B-Pro',
    cardPath: 'hf-release-cards/OpenDeaf1-35B-A3B-Pro/README.md',
    activeParams: '3B active / 35B MoE + 42M',
    hardware: {
      en: 'Single DGX Spark / On-Prem Workstation',
      'zh-TW': '單台 DGX Spark / 地端工作站',
      'zh-CN': '单台 DGX Spark / 本地工作站',
    },
    packageSize: '~20 GB (Q4) · 106 GB (BF16)',
    latency: {
      en: '36.5 ms motion · 20.6 ms Official PDF parse',
      'zh-TW': '36.5 ms 動作 · 20.6 ms 官方 PDF 解析',
      'zh-CN': '36.5 ms 动作 · 20.6 ms 官方 PDF 解析',
    },
    cantStatusOrig: '359/360',
    cantStatusCant: '360/360 (100%)',
    cantStatusBoth: '359/360 (99.7%)',
    lang60Status: '356/360 (98.9%)',
    naturalCantonese: '170/178 (95.5%)',
    spokenF1: '0.7470',
    directedEventF1: '0.8059',
    highlight: true,
    role: {
      en: 'Flagship Discourse Engine',
      'zh-TW': '旗艦語篇翻譯引擎',
      'zh-CN': '旗舰语篇翻译引擎',
    },
    useCase: {
      en: 'Official PDFs, hospitals, newsrooms, on-premise servers & teacher distillation',
      'zh-TW': '官方 PDF、醫院、新聞室、私有內部部署與蒸餾教師模型',
      'zh-CN': '官方 PDF、医院、新闻室、私有本地部署与蒸馏教师模型',
    },
  },
];

export interface MotionStackSpec {
  name: string;
  hfRepo: string;
  cardPath: string;
  params: string;
  coremlPackage: string;
  sparkLatency: string;
  coremlLatency: string;
  keyMetric: Record<SiteLang, string>;
}

export const MOTION_STACK: MotionStackSpec[] = [
  {
    name: 'OpenDeaf1-Motion-32M-Fast',
    hfRepo: 'opendeaf/OpenDeaf1-Motion-32M-Fast',
    cardPath: 'hf-release-cards/OpenDeaf1-Motion-32M-Fast/README.md',
    params: '32M (4-Step Shortcut CFM DiT)',
    coremlPackage: 'MotionCFMStep.mlpackage (59.0 MB, FP16)',
    sparkLatency: '36.5 ms (3.61× faster)',
    coremlLatency: '17.25 ms (90 frames / 3.0 s)',
    keyMetric: {
      en: '84.11 mm body MPJPE (-8.0%) · 86.26 mm hands · 42.3% R@1 · zero self-collision (0.0 mm)',
      'zh-TW': '身體 MPJPE 84.11 mm（-8.0%）· 手部 86.26 mm · 檢索 R@1 42.3% · 零穿模（0.0 mm）',
      'zh-CN': '身体 MPJPE 84.11 mm（-8.0%）· 手部 86.26 mm · 检索 R@1 42.3% · 零穿模（0.0 mm）',
    },
  },
  {
    name: 'OpenDeaf1-VAE-10M',
    hfRepo: 'opendeaf/OpenDeaf1-VAE-10M',
    cardPath: 'hf-release-cards/OpenDeaf1-VAE-10M/README.md',
    params: '10M (Part-Factorized MotionVAE)',
    coremlPackage: 'MotionVAEDecode.mlpackage (20.5 MB, FP32)',
    sparkLatency: '< 4 ms (CUDA FP32)',
    coremlLatency: '6.17 ms (0 NaN, exact 52 blendshapes)',
    keyMetric: {
      en: '112-D latents → 55-bone rot6d + 52 ARKit facial blendshapes @ 30 FPS',
      'zh-TW': '112 維連續潛空間 → 55 骨 rot6d ＋ 52 維 ARKit 臉部表情（30 FPS）',
      'zh-CN': '112 维连续潜空间 → 55 骨 rot6d ＋ 52 维 ARKit 面部表情（30 FPS）',
    },
  },
];

export interface ScoreboardRow {
  model: string;
  isOpenDeaf: boolean;
  highlight?: boolean;
  cantOrig: string;
  cantCant: string;
  cantBoth: string;
  lang60: string;
  natural: string;
  spokenF1: string;
  directedF1: string;
}

export const SEALED_SCOREBOARD: ScoreboardRow[] = [
  {
    model: 'Qwen3.5-0.8B (Base)',
    isOpenDeaf: false,
    cantOrig: '137',
    cantCant: '133',
    cantBoth: '118',
    lang60: '127 (11)',
    natural: '123',
    spokenF1: '0.0000',
    directedF1: '0.0000',
  },
  {
    model: 'OpenDeaf1-0.8B v1 (4B Teacher)',
    isOpenDeaf: true,
    cantOrig: '316',
    cantCant: '306',
    cantBoth: '294',
    lang60: '297 (50)',
    natural: '136',
    spokenF1: '0.6575',
    directedF1: '0.7273',
  },
  {
    model: 'OpenDeaf1-0.8B v2 (35B Teacher)',
    isOpenDeaf: true,
    cantOrig: '324',
    cantCant: '322',
    cantBoth: '314',
    lang60: '306 (54)',
    natural: '139',
    spokenF1: '0.5833',
    directedF1: '0.7383',
  },
  {
    model: 'Qwen3-4B (Base)',
    isOpenDeaf: false,
    cantOrig: '308',
    cantCant: '284',
    cantBoth: '260',
    lang60: '310 (57)',
    natural: '148',
    spokenF1: '0.0000',
    directedF1: '—',
  },
  {
    model: 'Qwen3.5-4B (Base)',
    isOpenDeaf: false,
    cantOrig: '323',
    cantCant: '327',
    cantBoth: '291',
    lang60: '275 (15)',
    natural: '161',
    spokenF1: '0.0000',
    directedF1: '—',
  },
  {
    model: 'OpenDeaf1-4B v1 (Balanced SFT)',
    isOpenDeaf: true,
    cantOrig: '357',
    cantCant: '356',
    cantBoth: '353',
    lang60: '327 (56)',
    natural: '162',
    spokenF1: '0.7356',
    directedF1: '0.7634',
  },
  {
    model: 'OpenDeaf1-4B v2 (35B-Distilled · 0 False Assert)',
    isOpenDeaf: true,
    cantOrig: '355',
    cantCant: '353',
    cantBoth: '349',
    lang60: '327 (54)',
    natural: '162',
    spokenF1: '0.7436',
    directedF1: '0.7906',
  },
  {
    model: 'Qwen4-35B-A3B (Base)',
    isOpenDeaf: false,
    cantOrig: '357',
    cantCant: '353',
    cantBoth: '351',
    lang60: '342 (57)',
    natural: '169',
    spokenF1: '0.2083',
    directedF1: '0.3506',
  },
  {
    model: 'OpenDeaf1-35B-A3B Pro',
    isOpenDeaf: true,
    highlight: true,
    cantOrig: '359',
    cantCant: '360',
    cantBoth: '359',
    lang60: '356 (58)',
    natural: '170',
    spokenF1: '0.7470',
    directedF1: '0.8059',
  },
];

export interface SigningClip {
  id: string;
  blindCode: string;
  blindLabelEn: string;
  blindLabelTw: string;
  src: string;
  poster: string;
  cantoneseVerbatim: string;
  cantoneseSimplified: string;
  englishGloss: string;
  standardTwGloss: string;
  tabLabel: Record<SiteLang, string>;
  intendedStatus: 'AFFIRMED' | 'NEGATED' | 'NOT_YET' | 'PROHIBITED' | 'UNSPECIFIED' | 'NOT_REQUIRED';
  aspectNoteEn: string;
  aspectNoteTw: string;
}

export const SIGNING_CLIPS: SigningClip[] = [
  {
    id: 'home',
    blindCode: 'OD-HKSL-A',
    blindLabelEn: 'Clip A',
    blindLabelTw: '片段 A',
    src: '/videos/opendeaf/home.mp4',
    poster: '/videos/opendeaf/home.jpg',
    cantoneseVerbatim: '屋企食飯',
    cantoneseSimplified: '屋企食饭',
    englishGloss: 'Eating at home',
    standardTwGloss: '在家裡吃飯',
    tabLabel: {
      en: 'Eating at home',
      'zh-TW': '「屋企食飯」',
      'zh-CN': '“屋企食饭”',
    },
    intendedStatus: 'AFFIRMED',
    aspectNoteEn: 'Everyday affirmative domestic statement (location + verb-object).',
    aspectNoteTw: '日常肯定句（地點與動賓結構）。',
  },
  {
    id: 'pudding',
    blindCode: 'OD-HKSL-B',
    blindLabelEn: 'Clip B',
    blindLabelTw: '片段 B',
    src: '/videos/opendeaf/pudding.mp4',
    poster: '/videos/opendeaf/pudding.jpg',
    cantoneseVerbatim: '我想食豆腐花',
    cantoneseSimplified: '我想食豆腐花',
    englishGloss: 'I want some tofu pudding',
    standardTwGloss: '我想吃豆花',
    tabLabel: {
      en: 'Tofu pudding',
      'zh-TW': '「我想食豆腐花」',
      'zh-CN': '“我想食豆腐花”',
    },
    intendedStatus: 'AFFIRMED',
    aspectNoteEn: 'First-person desire / affirmative request with Hong Kong culinary noun.',
    aspectNoteTw: '第一人稱意願肯定句，包含香港日常飲食詞彙。',
  },
  {
    id: 'lunch',
    blindCode: 'OD-HKSL-C',
    blindLabelEn: 'Clip C',
    blindLabelTw: '片段 C',
    src: '/videos/opendeaf/lunch.mp4',
    poster: '/videos/opendeaf/lunch.jpg',
    cantoneseVerbatim: '我今日仲未食午飯，唔使等我',
    cantoneseSimplified: '我今日仲未食午饭，唔使等我',
    englishGloss: 'I haven’t had lunch today yet — no need to wait for me',
    standardTwGloss: '我今天還沒吃午飯，不用等我',
    tabLabel: {
      en: 'Haven’t had lunch',
      'zh-TW': '「我今日仲未食午飯，唔使等我」',
      'zh-CN': '“我今日仲未食午饭，唔使等我”',
    },
    intendedStatus: 'NOT_YET',
    aspectNoteEn: 'Two-clause Cantonese aspect & waiver sentence (“not yet” + “no need to wait”).',
    aspectNoteTw: '雙子句日常時態與豁免句（尚未完成＋無須等待）。',
  },
];

export interface Isolated6FoundationSpec {
  id: '100m' | 'pro';
  name: string;
  versionTag?: string;
  track: 'research_nc';
  humanOrDeafValidation: false;
  corpusClips: number;
  languages: readonly string[];
  backbone?: string;
  clauseStitchFrames?: number;
  fullParamsM: number;
  slicedParamsM: number;
  slicedFp16Mb: number;
  slicedInt8Mb: number;
  deltaFp16Mb: number;
  deltaInt8Mb: number;
  unseenAll55Deg: number;
  unseenHkslDeg: number;
  unseenHkslV22LiveDeg?: number;
  unseenBslDeg?: number;
  unseenAslDeg?: number;
  unseenFaceMae: number;
  deadFacePct?: number;
  vaeFloorDeg: number;
  sparkB1MsF96: number;
  edgeParityFp32MaxDiff: 0.0;
  sharedZ0HkslDiversityDeg?: number;
}

export const ISOLATED6_MOTION_FOUNDATION: Isolated6FoundationSpec[] = [
  {
    id: '100m',
    name: 'SignFamily-MoE-DiT 100m (isolated_6)',
    track: 'research_nc',
    humanOrDeafValidation: false,
    corpusClips: 757148,
    languages: ['HKSL', 'ASL', 'BSL', 'CSL', 'TSL', 'IS'],
    fullParamsM: 305.19,
    slicedParamsM: 163.54,
    slicedFp16Mb: 327.12,
    slicedInt8Mb: 221.04,
    deltaFp16Mb: 56.67,
    deltaInt8Mb: 28.44,
    unseenAll55Deg: 26.723,
    unseenHkslDeg: 29.703,
    unseenFaceMae: 0.2066,
    vaeFloorDeg: 8.481,
    sparkB1MsF96: 53.74,
    edgeParityFp32MaxDiff: 0.0,
    sharedZ0HkslDiversityDeg: 5.769,
  },
  {
    id: 'pro',
    name: 'SignFamily-MoE-DiT Pro (isolated_6 · V3 PRO)',
    versionTag: 'V3 PRO',
    track: 'research_nc',
    humanOrDeafValidation: false,
    corpusClips: 757148,
    languages: ['HKSL', 'ASL', 'BSL', 'CSL', 'TSL', 'IS'],
    backbone: 'Qwen3.5-4B',
    clauseStitchFrames: 10,
    fullParamsM: 696,
    slicedParamsM: 360,
    slicedFp16Mb: 717.48,
    slicedInt8Mb: 494.18,
    deltaFp16Mb: 134.29,
    deltaInt8Mb: 67.32,
    unseenAll55Deg: 20.37,
    unseenHkslDeg: 20.37,
    unseenHkslV22LiveDeg: 21.67,
    unseenBslDeg: 22.87,
    unseenAslDeg: 20.41,
    unseenFaceMae: 0.075,
    deadFacePct: 0,
    vaeFloorDeg: 8.449,
    sparkB1MsF96: 106.91,
    edgeParityFp32MaxDiff: 0.0,
  },
];
