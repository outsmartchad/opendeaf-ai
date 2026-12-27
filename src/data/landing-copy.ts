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

export interface LongVideoDemoItem {
  id: 'pip' | 'side-by-side';
  index: string;
  tabTag: string;
  tabTitle: string;
  tabMeta: string;
  src: string;
  poster: string;
  modeTag: string;
  caption: string;
  status: string;
  ariaLabel: string;
}

export interface LongMediaSplitCopy {
  kicker: string;
  title: string;
  body: string;
  pdfCard: {
    endpoint: string;
    title: string;
    body: string;
  };
  videoCard: {
    endpoint: string;
    title: string;
    body: string;
  };
  specs: Array<{ k: string; v: string }>;
  stageHud: string;
  stageHint: string;
  stageModelBadge: string;
  draftNoticeLabel: string;
  demos: [LongVideoDemoItem, LongVideoDemoItem];
}

export interface EditionCopy {
  index: string;
  heading: string;
  lead: string;
  ce: {
    badge: string;
    price: string;
    title: string;
    subtitle: string;
    bullets: Array<{ title: string; detail: string }>;
    ctaPrimary: string;
    ctaSecondary: string;
  };
  ee: {
    badge: string;
    price: string;
    title: string;
    subtitle: string;
    sectors: string;
    bullets: Array<{ title: string; detail: string }>;
    ctaPrimary: string;
    ctaSecondary: string;
  };
  showcase: {
    hudLeft: string;
    hudRight: string;
    videoAria: string;
    tracks: Array<{ tag: string; label: string }>;
    note: string;
  };
  whyTitle: string;
  whyLead: string;
  whyItems: Array<{ index: string; tag: string; title: string; body: string }>;
  whyCtaCard: {
    index: string;
    tag: string;
    title: string;
    body: string;
    ctaPrimary: string;
    ctaSecondary: string;
  };
}

export interface LandingCopy {
  htmlLang: string;
  pageTitle: string;
  pageDesc: string;
  nav: {
    editions: string;
    demos: string;
    models: string;
    enterprise: string;
    api: string;
    eval: string;
    cta: string;
  };
  railLabels: [string, string, string, string, string];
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
  editions: EditionCopy;
  phrases: DemoPhrase[];
  capabilities: {
    index: string;
    heading: string;
    lead: string;
    splitOffline: EditorialSplitCopy;
    splitApi: EditorialSplitCopy;
    splitMotion: EditorialSplitCopy;
    splitLongMedia: LongMediaSplitCopy;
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
    pilotCta: string;
    emailCta: string;
    whatsappCta: string;
    pricingCta: string;
    emailSubject: string;
    whatsappText: string;
  };
  footer: {
    tagline: string;
    colPlatform: string;
    colWeights: string;
    colEcosystem: string;
    directEnquiries: string;
    linkPricing: string;
    linkPilot: string;
    linkEnterprise: string;
    linkCharter: string;
    linkEval: string;
    legal: string;
  };
}

export const LANDING_COPY: Record<SiteLang, LandingCopy> = {
  en: {
    htmlLang: 'en',
    pageTitle: 'OpenDeaf — Open-Core 3D Sign Language Platform (Free CE & Paid Enterprise EE)',
    pageDesc: 'Open-core 3D sign language platform: Free Community Edition (CE) and open weights (0.6B/0.8B, 4B, 35B-A3B-Pro) for people; closed-source Enterprise Edition (EE) for governments, hospitals, banks, and broadcasters.',
    nav: {
      editions: 'Editions',
      demos: 'Demos',
      models: 'Open Weights',
      enterprise: 'Enterprise & Pricing',
      api: 'API',
      eval: 'Blind Eval',
      cta: 'Buy EE / Pilot →',
    },
    railLabels: ['01 HERO', '02 EDITIONS', '03 DEMOS', '04 WEIGHTS', '05 MISSION'],
    hero: {
      kicker: 'OPENDEAF · OPEN-CORE 3D SIGN LANGUAGE PLATFORM',
      title: 'Open-core 3D sign language — free CE for people, closed-source EE for institutions.',
      subhead: 'Open weights (0.6B/0.8B, 4B, 35B-A3B-Pro) and our free Community Edition build public trust. Paid closed-source Enterprise Edition delivers certified web signing, Deaf linguist sign-off, broadcast MP4/SCAIL-2, and sovereign SLA for governments, hospitals, and banks.',
      ctaPrimary: 'Explore Enterprise (EE) →',
      ctaSecondary: 'Try Free CE / Open Weights',
      ctaEval: 'Join the HKSL blind evaluation ↗',
      pills: ['CE Free Forever (B2C)', 'EE Managed / On-Prem (B2G · B2B)', 'Open Weights 0.8B · 4B · 35B-A3B'],
      stageHud: '3D HKSL DEMO · 60 FPS',
      stageHint: 'SELECT PHRASE',
      blindEvalLink: 'Blind Eval (/eval/) ↗',
      playLabel: 'Play',
      pauseLabel: 'Pause',
    },
    editions: {
      index: '01 / OPEN-CORE PLATFORM',
      heading: 'Community Edition vs Enterprise Edition.',
      lead: 'Open weights let Deaf communities, auditors, and engineers inspect how OpenDeaf works. Enterprise Edition turns that engine into a Deaf-review & certification workflow platform (per-publication sign-off) built for public agencies and regulated enterprises.',
      ce: {
        badge: 'COMMUNITY EDITION · CE · B2C',
        price: 'FREE FOREVER · $0',
        title: 'For Deaf individuals, families & open researchers',
        subtitle: 'Personal offline tools and inspectable open weights that keep everyday conversations private on your own device.',
        bullets: [
          {
            title: 'iOS & Android Offline App (0.6B Edge)',
            detail: '100% private on-device default. Optional default-OFF de-identified text/gloss model improvement — never audio, camera, or OCR.',
          },
          {
            title: 'Personal Chrome Extension (CE · AI Draft)',
            detail: 'Instant browser AI preview on any web page with transparent unverified draft labeling.',
          },
          {
            title: 'Open Weights Build Trust',
            detail: 'Inspect OpenDeaf 0.6B/0.8B, 4B, and 35B-A3B-Pro weights plus Apache-2.0 source and verifier tests.',
          },
        ],
        ctaPrimary: 'Inspect Open Weights ↓',
        ctaSecondary: 'Read Data Charter ↗',
      },
      ee: {
        badge: 'ENTERPRISE EDITION · EE · CLOSED-SOURCE PAID',
        price: 'B2G / B2B COMMERCIAL',
        title: 'For Governments, Hospitals, Banks & Broadcasters',
        subtitle: 'Turnkey certified sign language compliance, Deaf linguist review, broadcast rendering, and sovereign on-premise deployment under SLA.',
        sectors: 'GOVERNMENTS · HOSPITALS · BANKS · BROADCASTERS · UNIVERSITIES · TRANSIT',
        bullets: [
          {
            title: 'Zero-Install 1-Line Web Widget + Sovereign Appliance',
            detail: 'Drop-in @opendeaf/web-widget or air-gapped GPU cluster with SSO/RBAC, PDPO (Cap. 486) audit trails, and commercial SLA.',
          },
          {
            title: 'Deaf Certification Studio & Cryptographic /verify QR',
            detail: 'Paid Deaf linguist review, tamper-proof verification receipts, transparent HKD payout ledger, and Cap. 1 §10B safety gates.',
          },
          {
            title: 'Broadcast 1080p/4K MP4, SCAIL-2 & Live Human VRS Kiosk',
            detail: 'Ofcom §5.18 PiP exports, photoreal SCAIL-2 real-human rendering, and 2-way hospital/counter kiosks with 1-tap interpreter handoff.',
          },
        ],
        ctaPrimary: 'View Pricing & Pilot Tiers →',
        ctaSecondary: 'Contact support@opendeaf.ai',
      },
      showcase: {
        hudLeft: 'OPENDEAF PLATFORM SHOWCASE · 20S REEL',
        hudRight: 'EE · B2G  |  EE · B2B  |  CE · B2C',
        videoAria: 'OpenDeaf open-core platform showcase showing Enterprise Edition B2G, Enterprise Edition B2B, and Community Edition B2C software in action',
        tracks: [
          { tag: 'EE · B2G', label: '1-Line Certified Web Widget, Cap. 1 §10B Gate & /verify QR' },
          { tag: 'EE · B2B', label: 'Deaf Certification Studio, Broadcast MP4 & Counter Kiosk VRS' },
          { tag: 'CE · B2C', label: 'Offline 0.6B Mobile App & Personal Chrome Extension' },
        ],
        note: 'Sample workflow preview only — not an official HKSAR endorsement; human_or_deaf_validation: false.',
      },
      whyTitle: 'Why institutions pay for EE even when 35B-A3B weights are open.',
      whyLead: 'Inspectable open weights with reproducible automated benchmarks build technical transparency — they do not give a hospital, bank, or government bureau compliance, per-publication Deaf sign-off workflows, broadcast rendering, or a contractual SLA.',
      whyItems: [
        {
          index: '01',
          tag: 'SOVEREIGN INFRASTRUCTURE',
          title: 'Managed Cloud / Sovereign On-Premise Appliance',
          body: 'Air-gapped Docker/GPU appliance running 35B-A3B + 4,235-clip HKSL Hybrid, SSO/RBAC, Hong Kong PDPO (Cap. 486) audit logs, commercial SLA, and institutional licensing.',
        },
        {
          index: '02',
          tag: 'ZERO CITIZEN INSTALL',
          title: '1-Line Certified Web Widget (@opendeaf/web-widget)',
          body: 'Drop-in <script> tag for public portals, clinics, and banking sites — zero citizen install, high-contrast theme designed for WCAG 2.2 AA/AAA contrast targets (pending formal third-party audit), strict CSP/CORS isolation, and verified domain registry.',
        },
        {
          index: '03',
          tag: 'HUMAN CERTIFICATION & AUDIT',
          title: 'Deaf Certification Studio & QR Verification (/verify)',
          body: 'Paid Deaf linguist review studio issuing tamper-proof cryptographic certificates, transparent HKD payout ledger, Cap. 1 §10B bilingual equivalence, and fail-closed safety gates.',
        },
        {
          index: '04',
          tag: 'MEDIA & TV PRODUCTION',
          title: 'Broadcast 1080p/4K MP4 & SCAIL-2 Real-Human Rendering',
          body: 'Ofcom §5.18 PiP layout with zero subtitle overlap, burned-in /verify QR badge, plus photoreal async SCAIL-2 real-human signer rendering for TV and public service announcements.',
        },
        {
          index: '05',
          tag: 'FRONTLINE COUNTERS',
          title: 'Two-Way Hospital / Counter Kiosk & Live Human VRS',
          body: 'Touchscreen reception kiosk for hospitals, banks, and transit hubs with instant 1-tap transcript handoff to paid live human HKSL interpreters whenever stakes escalate.',
        },
      ],
      whyCtaCard: {
        index: '06',
        tag: 'PROCUREMENT & PILOTS',
        title: 'Start with an 8–12 week fixed-fee institutional pilot.',
        body: 'Validate 1-Line Web Widget or Broadcast Certification on one real workflow with Deaf reviewer calibration and a full PDPO/WCAG/Cap. 1 §10B readiness report.',
        ctaPrimary: 'View Pricing & Pilot Tiers →',
        ctaSecondary: 'Email support@opendeaf.ai ↗',
      },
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
      index: '02 / DEMOS & ARCHITECTURE',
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
      splitLongMedia: {
        kicker: '04 · LONG-PDF BRIEF & LONG-VIDEO SYNC',
        title: 'Long PDFs and hour-long video, paced for Deaf eyes.',
        body: 'Dense hospital PDFs and fast lectures break verbatim subtitle-speed signing. Our v3 pipeline distills multi-page documents into verified Deaf-first briefs and locks 3D HKSL sign overlays onto long video timelines with zero split-attention.',
        pdfCard: {
          endpoint: 'POST /api/v3/doc/brief · V7 VERIFIER',
          title: 'Deaf-First Long PDF Brief',
          body: '3-layer output: Key Callout Cards, ≤60-char Topic-Comment bullets, and a ≤6.0s natural-tempo playlist with 2D table row prompts. PCPD PII redaction (0 leaks) and fail-closed V7 checks block any polarity, dosage, or exception mutation.',
        },
        videoCard: {
          endpoint: 'POST /api/v3/video/plan · SYNC ENGINE',
          title: 'Long-Video Synchronized 3D Sign',
          body: 'Ofcom ≥1/6 PiP (19.4% area) for continuous video plus Adaptive Educational Hold that freezes slides during dense explanations so Deaf viewers never split visual attention — holding <1 frame drift across 60-minute tracks.',
        },
        specs: [
          { k: 'PDF BRIEF', v: '3-layer · ≤60-char bullets · ≤6.0s clips · 2D tables' },
          { k: 'SAFETY & PII', v: 'Fail-closed V7 verifier · PCPD PII 0 leaks' },
          { k: 'VIDEO SYNC', v: 'Ofcom ≥1/6 PiP (19.4%) · Adaptive Hold · <1 frame / 60m' },
          { k: 'DEMO ENGINE', v: 'SignFamily-MoE-DiT V3 PRO · 10-frame SLERP stitch' },
        ],
        stageHud: 'KONGISH 3D HKSL · V3 PRO DEMO',
        stageHint: 'SELECT VIDEO SYNC LAYOUT',
        stageModelBadge: '1280×720 · 30 FPS',
        draftNoticeLabel: 'Unverified research preview',
        demos: [
          {
            id: 'pip',
            index: '01',
            tabTag: 'OFCOM ≥1/6 PIP · 19.4%',
            tabTitle: 'Condensed PiP · 20.0s',
            tabMeta: '0.00ms drift · Continuous video',
            src: '/videos/opendeaf/v3_pro_kongish_pip_condensed.mp4',
            poster: '/videos/opendeaf/v3_pro_kongish_pip_condensed_preview.png',
            modeTag: 'OFCOM ≥1/6 PIP (19.4%) · 20.0S',
            caption: 'Kongish HKSL PiP (19.4% area) · Continuous playback · 20.0s',
            status: '0.00MS DRIFT',
            ariaLabel: 'Kongish 3D HKSL Ofcom >=1/6 PiP condensed demo video',
          },
          {
            id: 'side-by-side',
            index: '02',
            tabTag: 'ADAPTIVE EDUCATIONAL HOLD',
            tabTitle: 'Side-by-Side Hold · 22.8s',
            tabMeta: '0.00ms drift · Zero split-attention',
            src: '/videos/opendeaf/v3_pro_kongish_side_by_side_adaptive.mp4',
            poster: '/videos/opendeaf/v3_pro_kongish_side_by_side_adaptive_preview.png',
            modeTag: 'SIDE-BY-SIDE ADAPTIVE HOLD · 22.8S',
            caption: 'Kongish HKSL Side-by-Side · Slides freeze on hold · 22.8s',
            status: '0.00MS DRIFT',
            ariaLabel: 'Kongish 3D HKSL Side-by-Side Adaptive Educational Hold demo video',
          },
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
      index: '03 / OPEN WEIGHTS',
      heading: 'Seven models. Open weights.',
      lead: 'Inspect the planners, v1 HKSL motion stack, and our new 757K-clip 6-SL SignFamily-MoE-DiT research foundation models. Code is Apache-2.0; motion weights are non-commercial research previews.',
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
        {
          id: 'moe-100m',
          name: 'SignFamily-MoE-DiT 100m (6-SL)',
          tier: '6-SL EDGE MOE-DIT',
          size: '221 MB INT8 · +28 MB/SL',
          metricA: '53.7 ms / 3.2s',
          metricB: '0.0 FP32 Drift',
          summary: 'Trained on 757K clips across HKSL/ASL/BSL/CSL/TSL/IS with hard-walled bit-exact edge slicing (26.72° unseen 6-SL, Flow-GRPO RL). human_or_deaf_validation: false.',
          license: 'Research NC',
          hfRepo: '6-SL Research Preview (Staging)',
          hfUrl: '/eval/',
        },
        {
          id: 'moe-pro',
          name: 'SignFamily-MoE-DiT Pro (6-SL)',
          tier: '6-SL FLAGSHIP MOE-DIT · V3 PRO',
          size: '696M → 360M 1-SL · 0.0 Drift',
          metricA: 'HKSL 20.37° (V2.2 21.67°) · 0.075 Face · 0% Dead',
          metricB: 'BSL 22.87° · ASL 20.41°',
          summary: '696M (6-SL) → 360M bit-exact 1-SL slice (0.0 FP32 drift) on Qwen3.5-4B with 10-frame SLERP clause stitching. Unverified AI preview (human_or_deaf_validation: false).',
          license: 'Research NC',
          hfRepo: '6-SL Research Preview (Staging)',
          hfUrl: '/eval/',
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
      index: '04 / MISSION',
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
      kicker: 'ENTERPRISE EDITION (EE) · COMMERCIAL PILOTS & PROCUREMENT',
      title: 'Start an 8–12 week institutional pilot with OpenDeaf.',
      body: 'Governments, hospitals, banks, broadcasters, universities, and transit operators can request a fixed-fee pilot, security & PDPO (Cap. 486) review, or annual sovereign on-premise license directly from our team.',
      pilotCta: 'Plan a Paid Pilot →',
      emailCta: 'Email support@opendeaf.ai',
      whatsappCta: 'WhatsApp +852 5617 1671',
      pricingCta: 'View EE Licensing & Pricing Tiers →',
      emailSubject: 'OpenDeaf Enterprise Edition (EE) Pilot & Licensing Enquiry',
      whatsappText: 'Hello OpenDeaf team, we would like to discuss an Enterprise Edition (EE) pilot or institutional license.',
    },
    footer: {
      tagline: 'OPENDEAF · OPEN-CORE 3D SIGN LANGUAGE PLATFORM',
      colPlatform: 'EDITIONS & PROCUREMENT',
      colWeights: 'OPEN WEIGHTS',
      colEcosystem: 'ECOSYSTEM',
      directEnquiries: 'ENTERPRISE & SUPPORT DESK',
      linkPricing: 'Enterprise Pricing & Tiers',
      linkPilot: 'Plan a Paid Pilot',
      linkEnterprise: 'Enterprise Edition (EE)',
      linkCharter: 'Data & Ethics Charter',
      linkEval: 'Blind Eval',
      legal:
        'OpenDeaf · Open-Core: Apache-2.0 source code & CE free forever · Closed-source Enterprise Edition (EE) commercial platform · Upstream datasets carry item-level licenses. Assistive research preview — "human_or_deaf_validation": false.',
    },
  },

  'zh-TW': {
    htmlLang: 'zh-Hant-TW',
    pageTitle: 'OpenDeaf — 開放核心 3D 手語平台（免費社群版 CE 與付費企業版 EE）',
    pageDesc: '開放核心 3D 手語平台：個人免費社群版（CE）與開源權重（0.6B/0.8B、4B、35B-A3B-Pro）建立信任；政府、醫院、銀行與廣播媒體專用閉源付費企業版（EE）。',
    nav: {
      editions: '版本比較',
      demos: '互動示範',
      models: '開源權重',
      enterprise: '企業版與定價',
      api: 'API',
      eval: '聾人盲測',
      cta: '購買企業版 / 試點 →',
    },
    railLabels: ['01 首頁', '02 版本', '03 示範', '04 權重', '05 使命'],
    hero: {
      kicker: 'OPENDEAF · 開放核心 3D 手語平台',
      title: '開放核心 3D 手語平台：個人免費社群版，機構專用企業版。',
      subhead: '透過開源權重（0.6B/0.8B、4B、35B-A3B-Pro）與永久免費的社群版（CE）建立透明信任；閉源付費企業版（EE）則為政府、醫院與銀行提供認證網頁手語、聾人專家簽核、廣播影片與商業 SLA。',
      ctaPrimary: '探索企業版（EE）→',
      ctaSecondary: '免費社群版與開源權重',
      ctaEval: '參與香港手語無字幕盲測 ↗',
      pills: ['CE 個人永久免費（B2C）', 'EE 雲端／地端（B2G · B2B）', '開源權重 0.8B · 4B · 35B-A3B'],
      stageHud: '3D 香港手語示範 · 60 FPS',
      stageHint: '選擇示範語句',
      blindEvalLink: '無字幕盲測 ↗',
      playLabel: '播放',
      pauseLabel: '暫停',
    },
    editions: {
      index: '01 / 開放核心平台',
      heading: '社群版 CE 與企業版 EE',
      lead: '開源權重讓聾人社群、稽核單位與工程師檢驗模型運作方式；企業版（EE）則將核心引擎封裝為聾人審查與認證工作流平台（逐件發布簽核），提供機構合規與商業 SLA。',
      ce: {
        badge: '社群版 · CE · B2C 個人用途',
        price: '永久免費 · $0',
        title: '服務聾人、家庭與開放研究者',
        subtitle: '個人離線工具與可檢視的開源權重，讓日常對話全程留在自己的裝置上。',
        bullets: [
          {
            title: 'iOS 與 Android 離線應用程式（0.6B Edge）',
            detail: '預設 100% 裝置端隱私。可選填之模型改進項目預設關閉，僅傳送去識別化文字／詞彙，絕不收集音訊、鏡頭或 OCR。',
          },
          {
            title: '個人 Chrome 擴充元件（CE · AI 草稿）',
            detail: '於一般網頁提供即時 AI 手語草稿預覽，並清楚標示尚未經人工認證。',
          },
          {
            title: '以開源權重建立信任',
            detail: '公開檢視 OpenDeaf 0.6B/0.8B、4B、35B-A3B-Pro 權重，以及 Apache-2.0 原始碼與驗證測試。',
          },
        ],
        ctaPrimary: '檢視開源權重 ↓',
        ctaSecondary: '閱讀資料憲章 ↗',
      },
      ee: {
        badge: '企業版 · EE · 閉源商業付費平台',
        price: 'B2G / B2B 商業授權',
        title: '服務政府、醫院、銀行與廣播媒體',
        subtitle: '一站式認證手語無障礙合規、支薪聾人語言專家審查、廣播級影片產製與主權地端部署，附帶完整商業 SLA。',
        sectors: '政府機關 · 醫院 · 銀行 · 廣播媒體 · 大專院校 · 公共運輸',
        bullets: [
          {
            title: '一行程式碼認證網頁元件 ＋ 主權地端設備',
            detail: '嵌入 @opendeaf/web-widget 或部署氣隙隔離 GPU 叢集，內建 SSO/RBAC、PDPO（第 486 章）稽核紀錄與商業 SLA。',
          },
          {
            title: '聾人認證工作室與加密 /verify QR 驗證',
            detail: '支薪聾人語言專家簽核、防竄改加密憑證、透明港幣酬勞帳本，以及第 1 章 §10B 安全閘門。',
          },
          {
            title: '廣播 1080p/4K MP4、SCAIL-2 與雙向真人 VRS 資訊站',
            detail: 'Ofcom §5.18 畫中畫輸出、擬真 SCAIL-2 真人算繪，以及醫院／櫃檯觸控資訊站一鍵轉接真人傳譯員。',
          },
        ],
        ctaPrimary: '檢視定價與試點方案 →',
        ctaSecondary: '聯絡 support@opendeaf.ai',
      },
      showcase: {
        hudLeft: 'OPENDEAF 平台實機展示 · 20 秒精華',
        hudRight: 'EE · B2G  |  EE · B2B  |  CE · B2C',
        videoAria: 'OpenDeaf 開放核心平台實機展示影片，呈現企業版 B2G、企業版 B2B 與社群版 B2C 實際運作畫面',
        tracks: [
          { tag: 'EE · B2G', label: '一行程式碼認證網頁元件、第 1 章 §10B 閘門與 /verify QR' },
          { tag: 'EE · B2B', label: '聾人認證工作室、廣播 MP4 與櫃檯 VRS 資訊站' },
          { tag: 'CE · B2C', label: '離線 0.6B 行動應用與個人 Chrome 擴充元件' },
        ],
        note: '僅供工作流程示範預覽——非香港特區政府官方背書；human_or_deaf_validation: false。',
      },
      whyTitle: '既然 35B-A3B 權重已開源，為何機構仍選擇付費採用企業版（EE）？',
      whyLead: '可檢視的開源權重搭配可重現自動化基準測試能建立技術透明度，但醫院、銀行與政府部門還需要法規合規、逐件聾人審查簽核流程、廣播產製管線與合約層級 SLA。',
      whyItems: [
        {
          index: '01',
          tag: '主權基礎設施',
          title: '託管雲端／主權地端一體機',
          body: '氣隙隔離 Docker/GPU 設備運行 35B-A3B ＋ 4,235 片段 HKSL 混合引擎，提供 SSO/RBAC、香港個人資料（私隱）條例（第 486 章）稽核紀錄、商業 SLA 與授權。',
        },
        {
          index: '02',
          tag: '民眾免安裝',
          title: '一行程式碼認證網頁元件（@opendeaf/web-widget）',
          body: '公部門、診所與銀行網站嵌入單一 <script> 標籤即可啟用，民眾無須安裝應用程式，採用依 WCAG 2.2 AA/AAA 對比目標設計的高對比主題（尚待第三方正式稽核），並具備 CSP/CORS 隔離與官方網域清冊。',
        },
        {
          index: '03',
          tag: '人工認證與稽核',
          title: '聾人認證工作室與 QR 驗證（/verify）',
          body: '由支薪聾人語言專家審查，簽發防竄改加密憑證與透明港幣酬勞帳本，落實第 1 章 §10B 雙語等效與失敗即攔截安全閘門。',
        },
        {
          index: '04',
          tag: '媒體與電視產製',
          title: '廣播 1080p/4K MP4 與 SCAIL-2 真人算繪',
          body: '符合 Ofcom §5.18 畫中畫規範、零字幕遮擋、內嵌 /verify QR 碼，並支援電視公益宣導專用的 SCAIL-2 擬真真人手語非同步渲染管線。',
        },
        {
          index: '05',
          tag: '前線服務櫃檯',
          title: '雙向醫院／櫃檯資訊站與真人即時 VRS',
          body: '醫院、銀行與交通場站觸控資訊站，遇高風險診療、金融或法律溝通時，一鍵帶對話紀錄轉接至支薪真人香港手語傳譯員。',
        },
      ],
      whyCtaCard: {
        index: '06',
        tag: '機構採購與試點',
        title: '從 8–12 週固定費用機構試點開始。',
        body: '選定單一實際工作流驗證網頁元件或廣播認證，包含聾人審查校準與完整 PDPO／WCAG／第 1 章 §10B 就緒報告。',
        ctaPrimary: '檢視定價與試點方案 →',
        ctaSecondary: '電郵 support@opendeaf.ai ↗',
      },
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
      index: '02 / 示範與核心架構',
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
      splitLongMedia: {
        kicker: '04 · 長份 PDF 簡報與長片手語同步',
        title: '長份 PDF 與一小時影片，以聾人視覺節奏同步呈現。',
        body: '密集的醫院公文與快節奏講座無法直接套用逐字字幕速度打手語。v3 管線將多頁文件提煉為通過驗證的聾人優先簡報，並把 3D 香港手語精準鎖定於長片時間軸，消除視覺分散。',
        pdfCard: {
          endpoint: 'POST /api/v3/doc/brief · V7 忠實度驗證',
          title: '聾人優先長 PDF 簡報',
          body: '三層架構：重點提示卡、≤60 字主題—評述要點，以及 ≤6.0 秒自然節奏播放清單與二維表格逐列提示。內建香港私隱專員公署（PCPD）個資遮罩（零外洩），並以失敗即攔截（fail-closed）V7 驗證器阻擋任何極性、劑量或例外條件改動。',
        },
        videoCard: {
          endpoint: 'POST /api/v3/video/plan · 同步排程引擎',
          title: '長片同步 3D 手語',
          body: '連續影片採用符合 Ofcom ≥1/6 面積（19.4%）的畫中畫配置；教學簡報則啟用自適應教學定格（Adaptive Educational Hold），讓投影片在重點講解時暫停畫面，避免聾人觀眾左右分心，60 分鐘長片漂移低於 1 幀。',
        },
        specs: [
          { k: 'PDF 簡報', v: '三層結構 · ≤60 字要點 · ≤6.0 秒片段 · 2D 表格提示' },
          { k: '安全與私隱', v: 'Fail-closed V7 驗證器 · PCPD 零個資外洩' },
          { k: '影片同步', v: 'Ofcom ≥1/6 畫中畫（19.4%）· 自適應定格 · 60 分鐘 <1 幀漂移' },
          { k: '示範引擎', v: 'SignFamily-MoE-DiT V3 PRO · 10 幀 SLERP 分句銜接' },
        ],
        stageHud: '港式粵英 3D 香港手語 · V3 PRO 示範',
        stageHint: '切換長片同步版面',
        stageModelBadge: '1280×720 · 30 FPS',
        draftNoticeLabel: '未經驗證之研究預覽',
        demos: [
          {
            id: 'pip',
            index: '01',
            tabTag: 'OFCOM ≥1/6 畫中畫 · 19.4%',
            tabTitle: '濃縮畫中畫 · 20.0 秒',
            tabMeta: '0.00ms 漂移 · 連續影片模式',
            src: '/videos/opendeaf/v3_pro_kongish_pip_condensed.mp4',
            poster: '/videos/opendeaf/v3_pro_kongish_pip_condensed_preview.png',
            modeTag: 'OFCOM ≥1/6 畫中畫 (19.4%) · 20.0S',
            caption: '港式粵英 HKSL 畫中畫（19.4% 面積）· 連續播放 · 20.0 秒',
            status: '0.00MS 漂移',
            ariaLabel: '港式粵英 3D 香港手語 Ofcom 畫中畫示範影片',
          },
          {
            id: 'side-by-side',
            index: '02',
            tabTag: '自適應教學定格',
            tabTitle: '並排自適應定格 · 22.8 秒',
            tabMeta: '0.00ms 漂移 · 零視覺分散',
            src: '/videos/opendeaf/v3_pro_kongish_side_by_side_adaptive.mp4',
            poster: '/videos/opendeaf/v3_pro_kongish_side_by_side_adaptive_preview.png',
            modeTag: '並排自適應教學定格 · 22.8S',
            caption: '港式粵英 HKSL 並排版面 · 定格投影片不分散視線 · 22.8 秒',
            status: '0.00MS 漂移',
            ariaLabel: '港式粵英 3D 香港手語並排自適應教學定格示範影片',
          },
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
      index: '03 / 開源權重陣容',
      heading: '七款模型，公開權重。',
      lead: '涵蓋語意規劃器、v1 HKSL 動作套件，以及全新 75.7 萬片段六語 SignFamily-MoE-DiT 基礎動作模型。程式碼採 Apache-2.0，動作權重為非商業研究預覽版。',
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
        {
          id: 'moe-100m',
          name: 'SignFamily-MoE-DiT 100m（六語）',
          tier: '端側六語 MOE-DIT',
          size: '221 MB INT8 · +28 MB/語',
          metricA: '53.7 ms / 3.2 秒',
          metricB: '0.0 比特精準切片',
          summary: '75.7 萬片段六語訓練（HKSL/ASL/BSL/CSL/TSL/IS），硬牆隔離端側切片零誤差，未見測試集 26.72°；human_or_deaf_validation: false。',
          license: 'Research NC',
          hfRepo: '六語研究預覽（籌備公開）',
          hfUrl: '/eval/',
        },
        {
          id: 'moe-pro',
          name: 'SignFamily-MoE-DiT Pro（六語）',
          tier: '旗艦六語 MOE-DIT · V3 PRO',
          size: '696M → 360M 單語 · 0.0 漂移',
          metricA: 'HKSL 20.37°（V2.2 21.67°）· 0.075 臉部 · 0% 僵臉',
          metricB: 'BSL 22.87° · ASL 20.41°',
          summary: '696M 六語模型比特精準切片至 360M 單語（0.0 FP32 漂移），採用 Qwen3.5-4B 骨幹與 10 幀 SLERP 分句銜接；human_or_deaf_validation: false。',
          license: 'Research NC',
          hfRepo: '六語研究預覽（籌備公開）',
          hfUrl: '/eval/',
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
      index: '04 / 核心使命',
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
      kicker: '企業版（EE）· 商業試點與機構採購',
      title: '與您的機構啟動 8–12 週付費試點。',
      body: '歡迎政府部門、醫院、銀行、電視廣播機構、大專院校及交通營運商直接聯絡團隊，預約固定費用試點、香港個人資料（私隱）條例（第 486 章）架構審查或年度地端主權授權。',
      pilotCta: '規劃付費試點 →',
      emailCta: '電郵 support@opendeaf.ai',
      whatsappCta: 'WhatsApp +852 5617 1671',
      pricingCta: '檢視企業版授權與定價方案 →',
      emailSubject: 'OpenDeaf 企業版（EE）機構試點與採購洽詢',
      whatsappText: '您好 OpenDeaf 團隊，我們希望洽詢企業版（EE）機構試點或年度授權方案。',
    },
    footer: {
      tagline: 'OPENDEAF · 開放核心 3D 手語平台',
      colPlatform: '版本與機構採購',
      colWeights: '開源權重',
      colEcosystem: '開源生態',
      directEnquiries: '企業採購與支援信箱',
      linkPricing: '企業版定價與方案',
      linkPilot: '規劃付費試點',
      linkEnterprise: '企業版（EE）總覽',
      linkCharter: '資料與倫理憲章',
      linkEval: '聾人盲測',
      legal:
        'OpenDeaf · 開放核心：Apache-2.0 原始碼與個人社群版（CE）永久免費 · 閉源付費企業版（EE）商業授權 · 上游訓練資料集保留逐項來源授權宣告。目前為輔助研究預覽版——"human_or_deaf_validation": false。',
    },
  },

  'zh-CN': {
    htmlLang: 'zh-Hans-CN',
    pageTitle: 'OpenDeaf — 开放核心 3D 手语平台（免费社区版 CE 与付费企业版 EE）',
    pageDesc: '开放核心 3D 手语平台：个人免费社区版（CE）与开源权重（0.6B/0.8B、4B、35B-A3B-Pro）建立信任；政府、医院、银行与广电媒体专用闭源付费企业版（EE）。',
    nav: {
      editions: '版本对比',
      demos: '互动演示',
      models: '开源权重',
      enterprise: '企业版与定价',
      api: 'API',
      eval: '聋人盲测',
      cta: '购买企业版 / 试点 →',
    },
    railLabels: ['01 首页', '02 版本', '03 演示', '04 权重', '05 使命'],
    hero: {
      kicker: 'OPENDEAF · 开放核心 3D 手语平台',
      title: '开放核心 3D 手语平台：个人免费社区版，机构专用企业版。',
      subhead: '通过开源权重（0.6B/0.8B、4B、35B-A3B-Pro）与永久免费的社区版（CE）建立透明信任；闭源付费企业版（EE）则为政府、医院与银行提供认证网页手语、聋人专家签核、广播视频与商业 SLA。',
      ctaPrimary: '探索企业版（EE）→',
      ctaSecondary: '免费社区版与开源权重',
      ctaEval: '参与香港手语无字幕盲测 ↗',
      pills: ['CE 个人永久免费（B2C）', 'EE 云端／私有本地（B2G · B2B）', '开源权重 0.8B · 4B · 35B-A3B'],
      stageHud: '3D 香港手语演示 · 60 FPS',
      stageHint: '选择演示语句',
      blindEvalLink: '无字幕盲测 ↗',
      playLabel: '播放',
      pauseLabel: '暂停',
    },
    editions: {
      index: '01 / 开放核心平台',
      heading: '社区版 CE 与企业版 EE',
      lead: '开源权重让聋人社区、审计方与工程师检验模型如何工作；企业版（EE）则将核心引擎封装为聋人审核与认证工作流平台（逐件发布签核），提供机构合规与商业 SLA。',
      ce: {
        badge: '社区版 · CE · B2C 个人用途',
        price: '永久免费 · $0',
        title: '服务聋人、家庭与开放研究者',
        subtitle: '个人离线工具与可检验的开源权重，让日常对话全程留在自己的设备上。',
        bullets: [
          {
            title: 'iOS 与 Android 离线应用（0.6B Edge）',
            detail: '默认 100% 端侧隐私。可选的模型改进开关默认关闭，仅提交去识别化文本／词汇，绝不采集音频、摄像头或 OCR。',
          },
          {
            title: '个人 Chrome 扩展插件（CE · AI 草稿）',
            detail: '在任意网页提供实时 AI 手语草稿预览，并清晰标示未经人工认证。',
          },
          {
            title: '用开源权重建立透明信任',
            detail: '开放检验 OpenDeaf 0.6B/0.8B、4B、35B-A3B-Pro 权重，以及 Apache-2.0 源码与校验测试。',
          },
        ],
        ctaPrimary: '查看开源权重 ↓',
        ctaSecondary: '阅读数据宪章 ↗',
      },
      ee: {
        badge: '企业版 · EE · 闭源商业付费平台',
        price: 'B2G / B2B 商业授权',
        title: '服务政府、医院、银行与广播媒体',
        subtitle: '一站式认证手语无障碍合规、付费聋人语言专家审核、广播级视频输出与主权本地部署，附带完整商业 SLA。',
        sectors: '政府部门 · 医院 · 银行 · 广播媒体 · 高校 · 公共交通',
        bullets: [
          {
            title: '一行代码认证网页组件 ＋ 主权本地一体机',
            detail: '嵌入 @opendeaf/web-widget 或部署物理隔离 GPU 集群，内置 SSO/RBAC、PDPO（第 486 章）审计日志与商业 SLA。',
          },
          {
            title: '聋人认证工作室与加密 /verify 二维码核验',
            detail: '付费聋人语言专家签核、防篡改加密证书、透明港币结算账本，以及第 1 章 §10B 安全门控。',
          },
          {
            title: '广播 1080p/4K MP4、SCAIL-2 与双向真人 VRS 柜台终端',
            detail: 'Ofcom §5.18 画中画导出、拟真 SCAIL-2 真人渲染，以及医院／柜台触控终端一键转接真人传译员。',
          },
        ],
        ctaPrimary: '查看定价与试点方案 →',
        ctaSecondary: '联系 support@opendeaf.ai',
      },
      showcase: {
        hudLeft: 'OPENDEAF 平台实机演示 · 20 秒精华',
        hudRight: 'EE · B2G  |  EE · B2B  |  CE · B2C',
        videoAria: 'OpenDeaf 开放核心平台实机演示视频，展示企业版 B2G、企业版 B2B 与社区版 B2C 真实运行效果',
        tracks: [
          { tag: 'EE · B2G', label: '一行代码认证网页组件、第 1 章 §10B 门控与 /verify 二维码' },
          { tag: 'EE · B2B', label: '聋人认证工作室、广播 MP4 与柜台 VRS 终端' },
          { tag: 'CE · B2C', label: '离线 0.6B 移动应用与个人 Chrome 扩展插件' },
        ],
        note: '仅供工作流程演示预览——非香港特区政府官方背书；human_or_deaf_validation: false。',
      },
      whyTitle: '既然 35B-A3B 权重已开源，为什么机构仍选择付费采购企业版（EE）？',
      whyLead: '可检验的开源权重与可复现自动化基准测试能建立技术透明度，但医院、银行与政府机构还需要合规保障、逐件聋人审核签核流程、广播制作管线与合同级 SLA。',
      whyItems: [
        {
          index: '01',
          tag: '主权基础设施',
          title: '托管云端／主权本地一体机',
          body: '物理隔离 Docker/GPU 设备运行 35B-A3B ＋ 4,235 片段 HKSL 混合引擎，提供 SSO/RBAC、香港个人资料（私隐）条例（第 486 章）审计日志、商业 SLA 与授权。',
        },
        {
          index: '02',
          tag: '市民零安装',
          title: '一行代码认证网页组件（@opendeaf/web-widget）',
          body: '公共门户、医院与银行网站嵌入单行 <script> 标签即可启用，市民无需安装应用，采用按 WCAG 2.2 AA/AAA 对比度目标设计的高对比主题（尚待第三方正式审计），并具备 CSP/CORS 隔离与域名登记。',
        },
        {
          index: '03',
          tag: '人工认证与审计',
          title: '聋人认证工作室与二维码核验（/verify）',
          body: '由付费聋人语言专家审核，签发防篡改加密证书与透明港币酬劳账本，落实第 1 章 §10B 双语等效与失败即阻断安全门控。',
        },
        {
          index: '04',
          tag: '媒体与电视制作',
          title: '广播 1080p/4K MP4 与 SCAIL-2 真人渲染',
          body: '符合 Ofcom §5.18 画中画比例、零字幕遮挡、烧录 /verify 二维码标识，并支持电视公益宣传专用的 SCAIL-2 拟真真人手语异步渲染管线。',
        },
        {
          index: '05',
          tag: '一线服务柜台',
          title: '双向医院／柜台终端与实时真人 VRS',
          body: '医院、银行与交通枢纽触控柜台终端，遇到高风险医疗、金融或法律沟通时，一键携带对话记录转接至付费真人香港手语传译员。',
        },
      ],
      whyCtaCard: {
        index: '06',
        tag: '机构采购与试点',
        title: '从 8–12 周固定费用机构试点起步。',
        body: '围绕单个真实业务流程验证网页组件或广播认证，包含聋人审核校准与完整 PDPO／WCAG／第 1 章 §10B 就绪报告。',
        ctaPrimary: '查看定价与试点方案 →',
        ctaSecondary: '邮件 support@opendeaf.ai ↗',
      },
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
      index: '02 / 演示与核心架构',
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
      splitLongMedia: {
        kicker: '04 · 长篇 PDF 简报与长视频手语同步',
        title: '长篇 PDF 与一小时视频，按聋人视觉节奏同步呈现。',
        body: '密集的医院公文与快节奏讲座无法按逐字字幕速度直接打手语。v3 管线将多页文档提炼为经过校验的聋人优先简报，并将 3D 香港手语精准锁定到长视频时间轴，消除视觉分散。',
        pdfCard: {
          endpoint: 'POST /api/v3/doc/brief · V7 忠实度校验',
          title: '聋人优先长 PDF 简报',
          body: '三层结构：重点提示卡、≤60 字主题—评述要点，以及 ≤6.0 秒自然节奏播放清单与二维表格逐行提示。内置香港私隐专员公署（PCPD）个人隐私脱敏（零泄露），并以失败即阻断（fail-closed）V7 校验器拦截任何极性、剂量或例外条件篡改。',
        },
        videoCard: {
          endpoint: 'POST /api/v3/video/plan · 同步排程引擎',
          title: '长视频同步 3D 手语',
          body: '连续视频采用符合 Ofcom ≥1/6 面积（19.4%）的画中画布局；教学课件则启用自适应教学定格（Adaptive Educational Hold），在重点讲解时冻结幻灯片，避免聋人观众左右分心，60 分钟长片漂移低于 1 帧。',
        },
        specs: [
          { k: 'PDF 简报', v: '三层结构 · ≤60 字要点 · ≤6.0 秒片段 · 2D 表格提示' },
          { k: '安全与隐私', v: 'Fail-closed V7 校验器 · PCPD 零隐私泄露' },
          { k: '视频同步', v: 'Ofcom ≥1/6 画中画（19.4%）· 自适应定格 · 60 分钟 <1 帧漂移' },
          { k: '演示引擎', v: 'SignFamily-MoE-DiT V3 PRO · 10 帧 SLERP 分句衔接' },
        ],
        stageHud: '港式粤英 3D 香港手语 · V3 PRO 演示',
        stageHint: '切换长视频同步版式',
        stageModelBadge: '1280×720 · 30 FPS',
        draftNoticeLabel: '未经验证的研究预览',
        demos: [
          {
            id: 'pip',
            index: '01',
            tabTag: 'OFCOM ≥1/6 画中画 · 19.4%',
            tabTitle: '浓缩画中画 · 20.0 秒',
            tabMeta: '0.00ms 漂移 · 连续视频模式',
            src: '/videos/opendeaf/v3_pro_kongish_pip_condensed.mp4',
            poster: '/videos/opendeaf/v3_pro_kongish_pip_condensed_preview.png',
            modeTag: 'OFCOM ≥1/6 画中画 (19.4%) · 20.0S',
            caption: '港式粤英 HKSL 画中画（19.4% 面积）· 连续播放 · 20.0 秒',
            status: '0.00MS 漂移',
            ariaLabel: '港式粤英 3D 香港手语 Ofcom 画中画演示视频',
          },
          {
            id: 'side-by-side',
            index: '02',
            tabTag: '自适应教学定格',
            tabTitle: '并排自适应定格 · 22.8 秒',
            tabMeta: '0.00ms 漂移 · 零视觉分散',
            src: '/videos/opendeaf/v3_pro_kongish_side_by_side_adaptive.mp4',
            poster: '/videos/opendeaf/v3_pro_kongish_side_by_side_adaptive_preview.png',
            modeTag: '并排自适应教学定格 · 22.8S',
            caption: '港式粤英 HKSL 并排版式 · 定格幻灯片不分散视线 · 22.8 秒',
            status: '0.00MS 漂移',
            ariaLabel: '港式粤英 3D 香港手语并排自适应教学定格演示视频',
          },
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
      index: '03 / 开源权重阵容',
      heading: '七款模型，开放权重。',
      lead: '涵盖语义规划器、v1 HKSL 动作套件，以及全新 75.7 万片段六语 SignFamily-MoE-DiT 基础动作模型。代码采用 Apache-2.0，动作权重为非商业研究预览版。',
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
        {
          id: 'moe-100m',
          name: 'SignFamily-MoE-DiT 100m（六语）',
          tier: '端侧六语 MOE-DIT',
          size: '221 MB INT8 · +28 MB/语',
          metricA: '53.7 ms / 3.2 秒',
          metricB: '0.0 比特精准切片',
          summary: '75.7 万片段六语训练（HKSL/ASL/BSL/CSL/TSL/IS），硬墙隔离端侧切片零误差，未见测试集 26.72°；human_or_deaf_validation: false。',
          license: 'Research NC',
          hfRepo: '六语研究预览（筹备公开）',
          hfUrl: '/eval/',
        },
        {
          id: 'moe-pro',
          name: 'SignFamily-MoE-DiT Pro（六语）',
          tier: '旗舰六语 MOE-DIT · V3 PRO',
          size: '696M → 360M 单语 · 0.0 漂移',
          metricA: 'HKSL 20.37°（V2.2 21.67°）· 0.075 面部 · 0% 僵脸',
          metricB: 'BSL 22.87° · ASL 20.41°',
          summary: '696M 六语模型比特精准切片至 360M 单语（0.0 FP32 漂移），采用 Qwen3.5-4B 骨干与 10 帧 SLERP 分句衔接；human_or_deaf_validation: false。',
          license: 'Research NC',
          hfRepo: '六语研究预览（筹备公开）',
          hfUrl: '/eval/',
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
      index: '04 / 核心使命',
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
      kicker: '企业版（EE）· 商业试点与机构采购',
      title: '与您的机构启动 8–12 周付费试点。',
      body: '欢迎政府部门、医院、银行、广播电视机构、高校及交通运营方直接联系团队，预约固定费用试点、香港个人资料（私隐）条例（第 486 章）架构评审或年度私有本地主权授权。',
      pilotCta: '规划付费试点 →',
      emailCta: '邮件 support@opendeaf.ai',
      whatsappCta: 'WhatsApp +852 5617 1671',
      pricingCta: '查看企业版授权与定价方案 →',
      emailSubject: 'OpenDeaf 企业版（EE）机构试点与采购咨询',
      whatsappText: '您好 OpenDeaf 团队，我们希望咨询企业版（EE）机构试点或年度授权方案。',
    },
    footer: {
      tagline: 'OPENDEAF · 开放核心 3D 手语平台',
      colPlatform: '版本与机构采购',
      colWeights: '开源权重',
      colEcosystem: '开源生态',
      directEnquiries: '企业采购与支持邮箱',
      linkPricing: '企业版定价与方案',
      linkPilot: '规划付费试点',
      linkEnterprise: '企业版（EE）总览',
      linkCharter: '数据伦理宪章',
      linkEval: '聋人盲测',
      legal:
        'OpenDeaf · 开放核心：Apache-2.0 源码与个人社区版（CE）永久免费 · 闭源付费企业版（EE）商业授权 · 上游训练数据集保留逐项来源协议声明。当前为辅助研究预览版——"human_or_deaf_validation": false。',
    },
  },
};
