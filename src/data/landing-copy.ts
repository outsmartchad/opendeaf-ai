import type { SiteLang } from './models';
import { routeFor } from './routes';

export interface DemoPhrase {
  id: 'home' | 'pudding' | 'lunch';
  src: string;
  poster: string;
  label: string;
  shortLabel: string;
  gloss: string;
  ariaLabel: string;
}

export interface ProductCard {
  id: 'mobile' | 'extension' | 'overlay' | 'broadcast';
  badge: string;
  tier: 'free' | 'ee';
  title: string;
  body: string;
  actionLabel: string;
  actionHref: string;
  external?: boolean;
  secondaryActionLabel?: string;
  secondaryActionHref?: string;
  secondaryExternal?: boolean;
}

export interface ShowcaseItem {
  id: 'platform' | 'pip' | 'adaptive';
  tab: string;
  src: string;
  poster?: string;
  caption: string;
  ariaLabel: string;
}

export interface OpenModelCard {
  id: '0.8b' | '4b' | '35b';
  name: string;
  badge: string;
  license: string;
  summary: string;
  hfUrl: string;
  hfLabel: string;
  featured?: boolean;
}

export interface LandingCopy {
  htmlLang: string;
  pageTitle: string;
  pageDesc: string;
  skip: string;
  nav: {
    products: string;
    enterprise: string;
    developers: string;
    eval: string;
    charter: string;
    cta: string;
    menuLabel: string;
    homeAria: string;
    primaryNavAria: string;
    mobileNavAria: string;
    langSwitcherAria: string;
  };
  hero: {
    kicker: string;
    title: string;
    subhead: string;
    ctaPrimary: string;
    ctaPrimaryHref?: string;
    ctaPrimaryExternal?: boolean;
    ctaSecondary: string;
    playLabel: string;
    pauseLabel: string;
    phraseTabsAria: string;
  };
  phrases: DemoPhrase[];
  products: {
    eyebrow: string;
    title: string;
    sub: string;
    cards: ProductCard[];
    showcase: ShowcaseItem[];
    showcaseTabsAria: string;
    showcaseNote: string;
  };
  editions: {
    eyebrow: string;
    title: string;
    sub: string;
    free: {
      tag: string;
      price: string;
      title: string;
      desc: string;
      bullets: [string, string, string, string];
      ctaPrimary: string;
      ctaAppStore: string;
      appStoreHref: string;
      ctaModels: string;
      ctaSecondary: string;
    };
    enterprise: {
      tag: string;
      price: string;
      title: string;
      desc: string;
      bullets: [string, string, string, string];
      ctaPrimary: string;
      ctaSecondary: string;
    };
  };
  models: {
    eyebrow: string;
    title: string;
    sub: string;
    cards: [OpenModelCard, OpenModelCard, OpenModelCard];
    devNote: string;
    githubLink: string;
    hfLink: string;
    apiLink: string;
  };
  mission: {
    eyebrow: string;
    title: string;
    body: string;
    charterLink: string;
    mobilePrivacyLink: string;
    extensionPrivacyLink: string;
    evalLink: string;
    contactTitle: string;
    contactBody: string;
    pilotCta: string;
    emailSubject: string;
    whatsappText: string;
  };
  footer: {
    tagline: string;
    colProducts: string;
    colDevelopers: string;
    colTrust: string;
    linkProducts: string;
    linkEnterprise: string;
    linkPricing: string;
    linkPilot: string;
    linkModels: string;
    linkApi: string;
    linkCharter: string;
    linkMobilePrivacy: string;
    linkExtensionPrivacy: string;
    linkEval: string;
    copyright: string;
    disclosure: string;
  };
}

export const LANDING_COPY: Record<SiteLang, LandingCopy> = {
  en: {
    htmlLang: 'en',
    pageTitle: 'OpenDeaf — Real-Time 3D Sign Language for Everyone',
    pageDesc:
      'Real-time 3D sign language starting with Hong Kong Sign Language (HKSL). Free apps and open weights for everyday people, certified enterprise tools for public institutions.',
    skip: 'Skip to content',
    nav: {
      products: 'Products',
      enterprise: 'Enterprise',
      developers: 'Developers',
      eval: 'Blind Eval',
      charter: 'Charter',
      cta: 'Get Pilot',
      menuLabel: 'Toggle navigation menu',
      homeAria: 'OpenDeaf home',
      primaryNavAria: 'Primary navigation',
      mobileNavAria: 'Mobile navigation',
      langSwitcherAria: 'Language switcher',
    },
    hero: {
      kicker: 'HKSL-First · Open-Core 3D Sign Language',
      title: 'Real-time 3D sign language for everyone.',
      subhead:
        'Starting with Hong Kong Sign Language (HKSL) — free apps for everyday people, certified enterprise tools for public institutions.',
      ctaPrimary: 'Download on App Store ↗',
      ctaPrimaryHref: 'https://apps.apple.com/us/app/opendeaf-sign-language-ai/id6854030650',
      ctaPrimaryExternal: true,
      ctaSecondary: 'For Organizations',
      playLabel: 'Play',
      pauseLabel: 'Pause',
      phraseTabsAria: 'Select 3D sign language phrase',
    },
    phrases: [
      {
        id: 'home',
        src: '/videos/opendeaf/home.mp4',
        poster: '/videos/opendeaf/home.jpg',
        label: '屋企食飯 · Home dinner (Sam)',
        shortLabel: '屋企食飯',
        gloss: 'Home dinner · Sam',
        ariaLabel: 'Sam signing Home dinner in 3D HKSL',
      },
      {
        id: 'pudding',
        src: '/videos/opendeaf/pudding.mp4',
        poster: '/videos/opendeaf/pudding.jpg',
        label: '我想食豆腐花 · Tofu pudding (Amy)',
        shortLabel: '我想食豆腐花',
        gloss: 'Tofu pudding · Amy',
        ariaLabel: 'Amy signing I want tofu pudding in 3D HKSL',
      },
      {
        id: 'lunch',
        src: '/videos/opendeaf/lunch.mp4',
        poster: '/videos/opendeaf/lunch.jpg',
        label: '我今日仲未食午飯，唔使等我 · Haven’t had lunch (Amy)',
        shortLabel: '仲未食午飯',
        gloss: 'No lunch yet · Amy',
        ariaLabel: 'Amy signing I have not had lunch yet in 3D HKSL',
      },
    ],
    products: {
      eyebrow: 'Products',
      title: 'Built for everyday life and public scale.',
      sub: 'Free personal tools that stay private on your device, paired with turnkey sign language for portals, broadcasts, and service counters.',
      cards: [
        {
          id: 'mobile',
          badge: 'iOS Live · Android Alpha · Free',
          tier: 'free',
          title: 'Mobile Apps',
          body: 'Offline everyday signing, live voice-to-sign, camera scan for printed notices, and shareable clips — private on your phone.',
          actionLabel: 'Download on App Store ↗',
          actionHref: 'https://apps.apple.com/us/app/opendeaf-sign-language-ai/id6854030650',
          external: true,
          secondaryActionLabel: 'Android Closed Test ↗',
          secondaryActionHref: 'https://play.google.com/apps/testing/ai.opendeaf.app',
          secondaryExternal: true,
        },
        {
          id: 'extension',
          badge: 'Chrome · In Review · Free',
          tier: 'free',
          title: 'Chrome Extension',
          body: 'One-click 3D signing overlay on websites and videos so Deaf readers can preview pages at their own pace.',
          actionLabel: 'Extension Privacy & Preview →',
          actionHref: routeFor('charter', 'en', 'extension-privacy'),
        },
        {
          id: 'overlay',
          badge: 'Enterprise',
          tier: 'ee',
          title: 'Certified Web Overlay',
          body: 'Add Deaf-reviewed sign language to public portals, clinics, and banking sites in minutes — nothing for visitors to install.',
          actionLabel: 'Explore Enterprise →',
          actionHref: routeFor('enterprise', 'en'),
        },
        {
          id: 'broadcast',
          badge: 'Enterprise',
          tier: 'ee',
          title: 'Broadcast & Counter Kiosks',
          body: 'Turnkey sign-language video exports for campaigns and lectures, plus live counter kiosks with instant human interpreter handoff.',
          actionLabel: 'See Broadcast Plans →',
          actionHref: routeFor('enterprise', 'en', 'pricing'),
        },
      ],
      showcase: [
        {
          id: 'platform',
          tab: 'Platform Overview',
          src: '/videos/opendeaf/opendeaf_showcase_reel.mp4',
          caption: '20-second look across free personal apps, web overlays, and Deaf review workflows.',
          ariaLabel: 'OpenDeaf platform overview video reel',
        },
        {
          id: 'pip',
          tab: 'Video Overlay',
          src: '/videos/opendeaf/v3_pro_kongish_pip_condensed.mp4',
          poster: '/videos/opendeaf/v3_pro_kongish_pip_condensed_preview.png',
          caption: 'Clear picture-in-picture 3D signing synced smoothly alongside continuous video.',
          ariaLabel: '3D HKSL picture-in-picture video overlay preview',
        },
        {
          id: 'adaptive',
          tab: 'Slides & Documents',
          src: '/videos/opendeaf/v3_pro_kongish_side_by_side_adaptive.mp4',
          poster: '/videos/opendeaf/v3_pro_kongish_side_by_side_adaptive_preview.png',
          caption: 'Side-by-side layout pauses dense slides automatically so Deaf viewers never split attention.',
          ariaLabel: '3D HKSL side-by-side lecture and document preview',
        },
      ],
      showcaseTabsAria: 'Select product preview video',
      showcaseNote: 'Preview only — not an official HKSAR endorsement · human_or_deaf_validation: false',
    },
    editions: {
      eyebrow: 'Open Core',
      title: 'Free for people. Built for institutions.',
      sub: 'Open weights keep our models inspectable and transparent. Enterprise adds Deaf review workflows, compliance, and dedicated support.',
      free: {
        tag: 'Personal & Open Research',
        price: '$0 Forever',
        title: 'Free Personal Apps & Open Weights',
        desc: 'Private everyday tools for Deaf individuals, families, and researchers.',
        bullets: [
          'Live free on iOS App Store (174 territories) & Android closed testing — stays private on your device',
          'Free Chrome extension for instant web and video previews',
          'Open-weight models for researchers and Deaf communities',
          'Transparent Apache-2.0 codebase & public blind evaluation',
        ],
        ctaPrimary: 'Try Blind Eval →',
        ctaAppStore: 'App Store ↗',
        appStoreHref: 'https://apps.apple.com/us/app/opendeaf-sign-language-ai/id6854030650',
        ctaModels: 'Open Models',
        ctaSecondary: 'Privacy Charter',
      },
      enterprise: {
        tag: 'Gov · Healthcare · Business',
        price: 'Pilot & Annual Plans',
        title: 'Enterprise Platform',
        desc: 'Turnkey certified sign language for public portals, hospitals, banks, and media.',
        bullets: [
          'Zero-install signing overlay for public websites and notices',
          'Paid Deaf linguist review studio & verifiable certificates',
          'Managed cloud or private on-premise deployment with SLA',
          'Broadcast video exports & live human interpreter handoff',
        ],
        ctaPrimary: 'View Enterprise & Pricing →',
        ctaSecondary: 'Request a Pilot →',
      },
    },
    models: {
      eyebrow: 'Open Models',
      title: 'Three open models. One signing engine.',
      sub: 'Run offline on a phone, stream live in real time, or deploy privately inside your own network.',
      cards: [
        {
          id: '0.8b',
          name: '0.8B Edge',
          badge: 'Offline Mobile',
          license: 'Apache-2.0',
          summary: 'Lightweight on-device model built for iPhone and Mac — works privately even in airplane mode.',
          hfUrl: 'https://huggingface.co/OpenDeaf/OpenDeaf1-0.8B',
          hfLabel: 'View on Hugging Face',
        },
        {
          id: '4b',
          name: '4B Balanced',
          badge: 'Real-Time',
          license: 'Apache-2.0',
          summary: 'Fast live model built for real-time captions, interactive apps, and streaming overlays.',
          hfUrl: 'https://huggingface.co/OpenDeaf/OpenDeaf1-4B',
          hfLabel: 'View on Hugging Face',
        },
        {
          id: '35b',
          name: '35B Flagship',
          badge: 'Flagship Capacity',
          license: 'Apache-2.0',
          summary: 'High-accuracy model for complex public notices, hospital briefs, and private on-premise servers.',
          hfUrl: 'https://huggingface.co/OpenDeaf/OpenDeaf1-35B-A3B-Pro',
          hfLabel: 'View on Hugging Face',
          featured: true,
        },
      ],
      devNote: 'Try the local bridge, compare model files and inspect a motion packet in OpenDeaf Docs.',
      githubLink: 'GitHub ↗',
      hfLink: 'Hugging Face ↗',
      apiLink: 'Developer Guide →',
    },
    mission: {
      eyebrow: 'Deaf-First Principle',
      title: 'Human interpreters always come first.',
      body: 'AI expands everyday access and speeds up drafting, while qualified human interpreters lead medical, legal, and high-stakes conversations. Native Deaf signers decide whether a message comes through.',
      charterLink: 'Data & Ethics Charter →',
      mobilePrivacyLink: 'Mobile Privacy →',
      extensionPrivacyLink: 'Extension Privacy →',
      evalLink: 'Join Blind Eval →',
      contactTitle: 'Talk to the OpenDeaf team',
      contactBody:
        'Planning an institutional pilot, portal rollout, or Deaf community review? Reach us directly.',
      pilotCta: 'Request a Pilot →',
      emailSubject: 'OpenDeaf Pilot & Enterprise Enquiry',
      whatsappText: 'Hello OpenDeaf team, we would like to discuss a pilot or enterprise deployment.',
    },
    footer: {
      tagline: 'Open-core 3D sign language — free apps for everyday people, certified tools for institutions.',
      colProducts: 'Platform',
      colDevelopers: 'Developers',
      colTrust: 'Trust & Privacy',
      linkProducts: 'Products',
      linkEnterprise: 'Enterprise Platform',
      linkPricing: 'Pricing & Pilots',
      linkPilot: 'Request a Pilot',
      linkModels: 'Open Models',
      linkApi: 'Developer Guide',
      linkCharter: 'Data & Ethics Charter',
      linkMobilePrivacy: 'Mobile Privacy Policy',
      linkExtensionPrivacy: 'Chrome Extension Privacy',
      linkEval: 'Blind Evaluation',
      copyright: 'OpenDeaf · Open-Core (Apache-2.0 & Enterprise Platform)',
      disclosure: 'Uncertified open-weight previews: "human_or_deaf_validation": false',
    },
  },

  'zh-TW': {
    htmlLang: 'zh-Hant-TW',
    pageTitle: 'OpenDeaf — 為每個人打造的即時 3D 手語',
    pageDesc:
      '從香港手語出發的即時 3D 手語平台。個人永久免費應用程式與開放權重，以及政府、醫療與企業專用的認證無障礙方案。',
    skip: '跳至主要內容',
    nav: {
      products: '產品',
      enterprise: '企業方案',
      developers: '開發者',
      eval: '盲測',
      charter: '倫理憲章',
      cta: '預約試點',
      menuLabel: '開啟或關閉導覽選單',
      homeAria: 'OpenDeaf 首頁',
      primaryNavAria: '主要導覽',
      mobileNavAria: '行動版導覽',
      langSwitcherAria: '語言切換',
    },
    hero: {
      kicker: '香港手語優先 · 開放核心 3D 手語',
      title: '為每個人打造的即時 3D 手語。',
      subhead:
        '從香港手語（HKSL）出發——個人永久免費使用，公私機構享有專業認證的企業無障礙工具。',
      ctaPrimary: 'App Store 免費下載 ↗',
      ctaPrimaryHref: 'https://apps.apple.com/hk/app/opendeaf-3d-%E6%89%8B%E8%AA%9E%E6%BA%9D%E9%80%9A%E5%8A%A9%E6%89%8B/id6854030650',
      ctaPrimaryExternal: true,
      ctaSecondary: '企業與機構方案',
      playLabel: '播放',
      pauseLabel: '暫停',
      phraseTabsAria: '選擇 3D 手語示範短句',
    },
    phrases: [
      {
        id: 'home',
        src: '/videos/opendeaf/home.mp4',
        poster: '/videos/opendeaf/home.jpg',
        label: '「屋企食飯」· 在家吃飯（Sam）',
        shortLabel: '「屋企食飯」',
        gloss: '在家吃飯 · Sam',
        ariaLabel: 'Sam 以 3D 香港手語示範在家吃飯',
      },
      {
        id: 'pudding',
        src: '/videos/opendeaf/pudding.mp4',
        poster: '/videos/opendeaf/pudding.jpg',
        label: '「我想食豆腐花」· 我想吃豆花（Amy）',
        shortLabel: '「我想食豆腐花」',
        gloss: '我想吃豆花 · Amy',
        ariaLabel: 'Amy 以 3D 香港手語示範我想吃豆花',
      },
      {
        id: 'lunch',
        src: '/videos/opendeaf/lunch.mp4',
        poster: '/videos/opendeaf/lunch.jpg',
        label: '「我今日仲未食午飯，唔使等我」· 還沒吃午飯（Amy）',
        shortLabel: '「仲未食午飯」',
        gloss: '還沒吃午飯 · Amy',
        ariaLabel: 'Amy 以 3D 香港手語示範還沒吃午飯不用等我',
      },
    ],
    products: {
      eyebrow: '產品',
      title: '兼顧日常溝通與機構規模。',
      sub: '個人工具全程保留在您的裝置上，同時為網站、廣播影片與服務櫃檯提供即裝即用的手語方案。',
      cards: [
        {
          id: 'mobile',
          badge: 'iOS 已上架 · Android 封閉測試 · 免費',
          tier: 'free',
          title: '行動應用程式',
          body: '日常離線手語、即時語音轉手語、相機掃描印刷通知，並可匯出分享片段——全程保護裝置隱私。',
          actionLabel: '前往 App Store 下載 ↗',
          actionHref: 'https://apps.apple.com/hk/app/opendeaf-3d-%E6%89%8B%E8%AA%9E%E6%BA%9D%E9%80%9A%E5%8A%A9%E6%89%8B/id6854030650',
          external: true,
          secondaryActionLabel: 'Android 封閉測試 ↗',
          secondaryActionHref: 'https://play.google.com/apps/testing/ai.opendeaf.app',
          secondaryExternal: true,
        },
        {
          id: 'extension',
          badge: 'Chrome · 審核中 · 免費',
          tier: 'free',
          title: 'Chrome 擴充功能',
          body: '一鍵於網頁與影片開啟 3D 手語視窗，讓聾人讀者能依自己的節奏輕鬆瀏覽資訊。',
          actionLabel: '擴充功能隱私與預覽 →',
          actionHref: routeFor('charter', 'zh-TW', 'extension-privacy'),
        },
        {
          id: 'overlay',
          badge: '企業方案',
          tier: 'ee',
          title: '認證網頁手語層',
          body: '數分鐘內為政府網站、醫院與銀行加入經聾人專家審核的手語服務，訪客無須安裝任何軟體。',
          actionLabel: '探索企業方案 →',
          actionHref: routeFor('enterprise', 'zh-TW'),
        },
        {
          id: 'broadcast',
          badge: '企業方案',
          tier: 'ee',
          title: '廣播影片與櫃檯資訊站',
          body: '一站式產製宣導與課程手語影片，並提供支援一鍵轉接真人手語傳譯員的雙向服務櫃檯。',
          actionLabel: '檢視廣播方案 →',
          actionHref: routeFor('enterprise', 'zh-TW', 'pricing'),
        },
      ],
      showcase: [
        {
          id: 'platform',
          tab: '平台總覽',
          src: '/videos/opendeaf/opendeaf_showcase_reel.mp4',
          caption: '20 秒一覽免費個人應用、認證網頁手語與聾人審核流程。',
          ariaLabel: 'OpenDeaf 平台總覽展示影片',
        },
        {
          id: 'pip',
          tab: '影片畫中畫',
          src: '/videos/opendeaf/v3_pro_kongish_pip_condensed.mp4',
          poster: '/videos/opendeaf/v3_pro_kongish_pip_condensed_preview.png',
          caption: '清晰 3D 手語與連續影片順暢同步，自然呈現重點內容。',
          ariaLabel: '3D 香港手語影片畫中畫展示',
        },
        {
          id: 'adaptive',
          tab: '簡報與文件模式',
          src: '/videos/opendeaf/v3_pro_kongish_side_by_side_adaptive.mp4',
          poster: '/videos/opendeaf/v3_pro_kongish_side_by_side_adaptive_preview.png',
          caption: '並排版面於重點講解時自動定格投影片，避免聾人觀眾分散視線。',
          ariaLabel: '3D 香港手語並排簡報展示',
        },
      ],
      showcaseTabsAria: '選擇產品預覽影片',
      showcaseNote: '僅供預覽——非香港特區政府官方背書 · human_or_deaf_validation: false',
    },
    editions: {
      eyebrow: '開放核心',
      title: '個人永久免費，機構安心部署。',
      sub: '開放模型權重確保公開透明；企業平台則補齊聾人專家審核流程、合規治理與專屬支援。',
      free: {
        tag: '個人與開放研究',
        price: '永久免費 · $0',
        title: '免費個人應用與開放權重',
        desc: '專為聾人朋友、家庭與研究者打造的隱私日常工具。',
        bullets: [
          'iOS App Store 已免費上架（174 地區），Android 封閉測試中——對話留在自己手機內',
          '免費 Chrome 擴充功能，隨時預覽網頁與影片手語',
          '公開模型權重，歡迎研究人員與聾人社群共同檢驗',
          'Apache-2.0 透明原始碼與公開無字幕盲測平台',
        ],
        ctaPrimary: '參與無字幕盲測 →',
        ctaAppStore: 'App Store 下載 ↗',
        appStoreHref: 'https://apps.apple.com/hk/app/opendeaf-3d-%E6%89%8B%E8%AA%9E%E6%BA%9D%E9%80%9A%E5%8A%A9%E6%89%8B/id6854030650',
        ctaModels: '開放模型',
        ctaSecondary: '隱私與倫理憲章',
      },
      enterprise: {
        tag: '政府 · 醫療 · 企業',
        price: '試點與年度方案',
        title: '企業平台',
        desc: '面向公部門、醫院、銀行與媒體的一站式認證手語方案。',
        bullets: [
          '免安裝網頁手語層，快速啟用官方網站與公告服務',
          '支薪聾人語言專家審查工作室與可核驗認證憑證',
          '支援託管雲端或私有地端部署，附帶合約層級 SLA',
          '廣播級手語影片輸出與現場真人手語傳譯即時轉接',
        ],
        ctaPrimary: '檢視企業方案與定價 →',
        ctaSecondary: '申請機構試點 →',
      },
    },
    models: {
      eyebrow: '開放模型',
      title: '三款開放模型，同一套手語引擎。',
      sub: '無論手機離線使用、即時直播串流，或機構內網私有部署，都能彈性選用。',
      cards: [
        {
          id: '0.8b',
          name: '0.8B Edge',
          badge: '手機離線',
          license: 'Apache-2.0',
          summary: '輕量裝置端模型，專為 iPhone 與 Mac 打造——開啟飛航模式也能私密使用。',
          hfUrl: 'https://huggingface.co/OpenDeaf/OpenDeaf1-0.8B',
          hfLabel: '前往 Hugging Face',
        },
        {
          id: '4b',
          name: '4B Balanced',
          badge: '即時反應',
          license: 'Apache-2.0',
          summary: '低延遲平衡模型，適合即時語音字幕橋接、互動應用與即時手語疊加。',
          hfUrl: 'https://huggingface.co/OpenDeaf/OpenDeaf1-4B',
          hfLabel: '前往 Hugging Face',
        },
        {
          id: '35b',
          name: '35B Flagship',
          badge: '旗艦規模',
          license: 'Apache-2.0',
          summary: '旗艦級高準確度模型，勝任複雜公部門公告、醫療指南與地端私有部署。',
          hfUrl: 'https://huggingface.co/OpenDeaf/OpenDeaf1-35B-A3B-Pro',
          hfLabel: '前往 Hugging Face',
          featured: true,
        },
      ],
      devNote: '開啟開發者文件，試用本機 Bridge、比較模型檔案，並檢查動作封包。',
      githubLink: 'GitHub ↗',
      hfLink: 'Hugging Face ↗',
      apiLink: '開發者指南 →',
    },
    mission: {
      eyebrow: '聾人優先原則',
      title: '專業真人手語傳譯永遠居於首位。',
      body: 'AI 協助擴大日常無障礙覆蓋並加速草擬；面對醫療、法律等關鍵情境，永遠由合格真人手語傳譯員主導。手語是否自然準確，由聾人母語者決定。',
      charterLink: '資料與倫理憲章 →',
      mobilePrivacyLink: '行動版隱私政策 →',
      extensionPrivacyLink: '擴充功能隱私政策 →',
      evalLink: '參與聾人盲測 →',
      contactTitle: '聯絡 OpenDeaf 團隊',
      contactBody: '規劃機構試點、網站手語導入或聾人社群評測合作？歡迎直接與我們聯繫。',
      pilotCta: '申請機構試點 →',
      emailSubject: 'OpenDeaf 機構試點與企業方案洽詢',
      whatsappText: '您好 OpenDeaf 團隊，我們希望洽詢企業試點或機構部署方案。',
    },
    footer: {
      tagline: '開放核心 3D 手語——個人永久免費使用，公私機構享有專業認證方案。',
      colProducts: '產品與方案',
      colDevelopers: '開發者資源',
      colTrust: '信任與隱私',
      linkProducts: '產品總覽',
      linkEnterprise: '企業平台',
      linkPricing: '定價與試點',
      linkPilot: '申請機構試點',
      linkModels: '開放模型',
      linkApi: '開發者指南',
      linkCharter: '資料與倫理憲章',
      linkMobilePrivacy: '行動版隱私政策',
      linkExtensionPrivacy: 'Chrome 擴充功能隱私',
      linkEval: '無字幕盲測',
      copyright: 'OpenDeaf · 開放核心（Apache-2.0 與企業平台）',
      disclosure: '未認證開源模型預覽："human_or_deaf_validation": false',
    },
  },

  'zh-CN': {
    htmlLang: 'zh-Hans-CN',
    pageTitle: 'OpenDeaf — 为每个人打造的实时 3D 手语',
    pageDesc:
      '从香港手语出发的实时 3D 手语平台。个人永久免费应用与开放权重，以及政府、医疗与企业专用的认证无障碍方案。',
    skip: '跳至主要内容',
    nav: {
      products: '产品',
      enterprise: '企业方案',
      developers: '开发者',
      eval: '盲测',
      charter: '伦理宪章',
      cta: '预约试点',
      menuLabel: '打开或关闭导航菜单',
      homeAria: 'OpenDeaf 首页',
      primaryNavAria: '主导航',
      mobileNavAria: '移动版导航',
      langSwitcherAria: '语言切换',
    },
    hero: {
      kicker: '香港手语优先 · 开放核心 3D 手语',
      title: '为每个人打造的实时 3D 手语。',
      subhead:
        '从香港手语（HKSL）出发——个人永久免费使用，公私机构享有专业认证的企业无障碍工具。',
      ctaPrimary: 'App Store 免费下载 ↗',
      ctaPrimaryHref: 'https://apps.apple.com/hk/app/opendeaf-3d-%E6%89%8B%E8%AA%9E%E6%BA%9D%E9%80%9A%E5%8A%A9%E6%89%8B/id6854030650',
      ctaPrimaryExternal: true,
      ctaSecondary: '企业与机构方案',
      playLabel: '播放',
      pauseLabel: '暂停',
      phraseTabsAria: '选择 3D 手语演示短句',
    },
    phrases: [
      {
        id: 'home',
        src: '/videos/opendeaf/home.mp4',
        poster: '/videos/opendeaf/home.jpg',
        label: '“屋企食饭”· 在家吃饭（Sam）',
        shortLabel: '“屋企食饭”',
        gloss: '在家吃饭 · Sam',
        ariaLabel: 'Sam 以 3D 香港手语演示在家吃饭',
      },
      {
        id: 'pudding',
        src: '/videos/opendeaf/pudding.mp4',
        poster: '/videos/opendeaf/pudding.jpg',
        label: '“我想食豆腐花”· 我想吃豆腐花（Amy）',
        shortLabel: '“我想食豆腐花”',
        gloss: '我想吃豆腐花 · Amy',
        ariaLabel: 'Amy 以 3D 香港手语演示我想吃豆腐花',
      },
      {
        id: 'lunch',
        src: '/videos/opendeaf/lunch.mp4',
        poster: '/videos/opendeaf/lunch.jpg',
        label: '“我今日仲未食午饭，唔使等我”· 还没吃午饭（Amy）',
        shortLabel: '“仲未食午饭”',
        gloss: '还没吃午饭 · Amy',
        ariaLabel: 'Amy 以 3D 香港手语演示还没吃午饭不用等我',
      },
    ],
    products: {
      eyebrow: '产品',
      title: '兼顾日常沟通与机构规模。',
      sub: '个人工具全程留在您的设备上，同时为网站、广播视频与服务柜台提供即装即用的手语方案。',
      cards: [
        {
          id: 'mobile',
          badge: 'iOS 已上架 · Android 封闭测试 · 免费',
          tier: 'free',
          title: '移动应用',
          body: '日常端侧手语、实时语音转手语、相机扫描纸质通知，并可导出分享片段——全程保护设备隐私。',
          actionLabel: '前往 App Store 下载 ↗',
          actionHref: 'https://apps.apple.com/hk/app/opendeaf-3d-%E6%89%8B%E8%AA%9E%E6%BA%9D%E9%80%9A%E5%8A%A9%E6%89%8B/id6854030650',
          external: true,
          secondaryActionLabel: 'Android 封闭测试 ↗',
          secondaryActionHref: 'https://play.google.com/apps/testing/ai.opendeaf.app',
          secondaryExternal: true,
        },
        {
          id: 'extension',
          badge: 'Chrome · 审核中 · 免费',
          tier: 'free',
          title: 'Chrome 扩展插件',
          body: '一键在网页与视频上开启 3D 手语浮窗，让聋人读者按自己的节奏轻松获取信息。',
          actionLabel: '扩展隐私与预览 →',
          actionHref: routeFor('charter', 'zh-CN', 'extension-privacy'),
        },
        {
          id: 'overlay',
          badge: '企业方案',
          tier: 'ee',
          title: '认证网页手语层',
          body: '数分钟内为政府网站、医院与银行接入经聋人专家审核的手语服务，访客无需安装任何软件。',
          actionLabel: '探索企业方案 →',
          actionHref: routeFor('enterprise', 'zh-CN'),
        },
        {
          id: 'broadcast',
          badge: '企业方案',
          tier: 'ee',
          title: '广播视频与柜台终端',
          body: '一站式制作宣传与课程手语视频，并提供支持一键转接真人手语传译员的双向服务柜台。',
          actionLabel: '查看广播方案 →',
          actionHref: routeFor('enterprise', 'zh-CN', 'pricing'),
        },
      ],
      showcase: [
        {
          id: 'platform',
          tab: '平台总览',
          src: '/videos/opendeaf/opendeaf_showcase_reel.mp4',
          caption: '20 秒速览免费个人应用、认证网页手语与聋人审核流程。',
          ariaLabel: 'OpenDeaf 平台总览演示视频',
        },
        {
          id: 'pip',
          tab: '视频画中画',
          src: '/videos/opendeaf/v3_pro_kongish_pip_condensed.mp4',
          poster: '/videos/opendeaf/v3_pro_kongish_pip_condensed_preview.png',
          caption: '清晰 3D 手语与连续视频流畅同步，自然呈现重点内容。',
          ariaLabel: '3D 香港手语视频画中画演示',
        },
        {
          id: 'adaptive',
          tab: '课件与文档模式',
          src: '/videos/opendeaf/v3_pro_kongish_side_by_side_adaptive.mp4',
          poster: '/videos/opendeaf/v3_pro_kongish_side_by_side_adaptive_preview.png',
          caption: '并排版式在重点讲解时自动定格幻灯片，避免聋人观众分散视线。',
          ariaLabel: '3D 香港手语并排课件演示',
        },
      ],
      showcaseTabsAria: '选择产品预览视频',
      showcaseNote: '仅供预览——非香港特区政府官方背书 · human_or_deaf_validation: false',
    },
    editions: {
      eyebrow: '开放核心',
      title: '个人永久免费，机构安心部署。',
      sub: '开放模型权重确保公开透明；企业平台则补齐聋人专家审核流程、合规治理与专属支持。',
      free: {
        tag: '个人与开放研究',
        price: '永久免费 · $0',
        title: '免费个人应用与开放权重',
        desc: '专为聋人朋友、家庭与研究者打造的隐私日常工具。',
        bullets: [
          'iOS App Store 已免费上架（174 地区），Android 封闭测试中——对话留在自己手机内',
          '免费 Chrome 扩展插件，随时预览网页与视频手语',
          '公开模型权重，欢迎研究人员与聋人社区共同检验',
          'Apache-2.0 透明源码与公开无字幕盲测平台',
        ],
        ctaPrimary: '参与无字幕盲测 →',
        ctaAppStore: 'App Store 下载 ↗',
        appStoreHref: 'https://apps.apple.com/hk/app/opendeaf-3d-%E6%89%8B%E8%AA%9E%E6%BA%9D%E9%80%9A%E5%8A%A9%E6%89%8B/id6854030650',
        ctaModels: '开放模型',
        ctaSecondary: '隐私与伦理宪章',
      },
      enterprise: {
        tag: '政府 · 医疗 · 企业',
        price: '试点与年度方案',
        title: '企业平台',
        desc: '面向公部门、医院、银行与媒体的一站式认证手语方案。',
        bullets: [
          '零安装网页手语层，快速上线官方网站与公告服务',
          '付费聋人专家审核工作室与可核验认证证书',
          '支持托管云端或私有本地部署，附带合同级 SLA',
          '广播级手语视频导出与现场真人手语传译实时转接',
        ],
        ctaPrimary: '查看企业方案与定价 →',
        ctaSecondary: '申请机构试点 →',
      },
    },
    models: {
      eyebrow: '开放模型',
      title: '三款开放模型，同一套手语引擎。',
      sub: '无论手机端侧运行、实时直播流，还是机构内网私有部署，均可灵活选用。',
      cards: [
        {
          id: '0.8b',
          name: '0.8B Edge',
          badge: '手机端侧',
          license: 'Apache-2.0',
          summary: '轻量端侧模型，专为 iPhone 与 Mac 打造——开启飞行模式也能私密使用。',
          hfUrl: 'https://huggingface.co/OpenDeaf/OpenDeaf1-0.8B',
          hfLabel: '前往 Hugging Face',
        },
        {
          id: '4b',
          name: '4B Balanced',
          badge: '实时响应',
          license: 'Apache-2.0',
          summary: '低延迟均衡模型，适合实时语音字幕桥接、互动应用与实时手语叠加。',
          hfUrl: 'https://huggingface.co/OpenDeaf/OpenDeaf1-4B',
          hfLabel: '前往 Hugging Face',
        },
        {
          id: '35b',
          name: '35B Flagship',
          badge: '旗舰规模',
          license: 'Apache-2.0',
          summary: '旗舰级高准确度模型，胜任复杂公部门公告、医疗指南与本地私有部署。',
          hfUrl: 'https://huggingface.co/OpenDeaf/OpenDeaf1-35B-A3B-Pro',
          hfLabel: '前往 Hugging Face',
          featured: true,
        },
      ],
      devNote: '打开开发者文档，试用本地 Bridge、比较模型文件，并检查动作数据包。',
      githubLink: 'GitHub ↗',
      hfLink: 'Hugging Face ↗',
      apiLink: '开发者指南 →',
    },
    mission: {
      eyebrow: '聋人优先原则',
      title: '专业真人手语传译永远居于首位。',
      body: 'AI 帮助扩大日常无障碍覆盖并加速起草；面对医疗、法律等关键场景，始终由合格真人手语传译员主导。手语是否自然准确，由聋人母语者决定。',
      charterLink: '数据与伦理宪章 →',
      mobilePrivacyLink: '移动版隐私政策 →',
      extensionPrivacyLink: '扩展插件隐私政策 →',
      evalLink: '参与聋人盲测 →',
      contactTitle: '联系 OpenDeaf 团队',
      contactBody: '规划机构试点、网站手语上线或聋人社区评测合作？欢迎直接与我们联系。',
      pilotCta: '申请机构试点 →',
      emailSubject: 'OpenDeaf 机构试点与企业方案咨询',
      whatsappText: '您好 OpenDeaf 团队，我们希望咨询企业试点或机构部署方案。',
    },
    footer: {
      tagline: '开放核心 3D 手语——个人永久免费使用，公私机构享有专业认证方案。',
      colProducts: '产品与方案',
      colDevelopers: '开发者资源',
      colTrust: '信任与隐私',
      linkProducts: '产品总览',
      linkEnterprise: '企业平台',
      linkPricing: '定价与试点',
      linkPilot: '申请机构试点',
      linkModels: '开放模型',
      linkApi: '开发者指南',
      linkCharter: '数据与伦理宪章',
      linkMobilePrivacy: '移动版隐私政策',
      linkExtensionPrivacy: 'Chrome 扩展隐私',
      linkEval: '无字幕盲测',
      copyright: 'OpenDeaf · 开放核心（Apache-2.0 与企业平台）',
      disclosure: '未认证开源模型预览："human_or_deaf_validation": false',
    },
  },
};
