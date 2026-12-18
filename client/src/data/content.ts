export type Lang = "zh" | "en";
export type TabId = "home" | "about" | "philosophy" | "projects" | "achievements";

export interface OperatingPillar {
  index: string;
  title: string;
  subtitle: string;
  description: string;
  tag: string;
}

export interface MilestoneItem {
  period: string;
  title: string;
  detail: string;
  status: "completed" | "upcoming";
  statusLabel: string;
}

export interface HeritageAward {
  year: string;
  badge: string;
  title: string;
  caption: string;
  image: string;
  imageAlt: string;
  kind?: "trophy" | "award" | "seminar" | "exhibition";
  imagePosition?: string;
  gallery?: { src: string; alt: string; position?: string }[];
}

export interface MediaCoverage {
  outlet: string;
  date: string;
  type: "article" | "video";
  title: string;
  summary: string;
  url: string;
  cta: string;
}

export interface RosterMember {
  className: string;
  name: string;
  role?: string;
  isLeader?: boolean;
}

export interface RosterCohort {
  year: string;
  clubName: string;
  badge: string;
  countLabel: string;
  members: RosterMember[];
}

export interface PhilosophyPillar {
  index: string;
  title: string;
  description: string;
}

export interface LifecycleStage {
  step: string;
  label: string;
  shortDesc: string;
}

export interface ProjectItem {
  id: string;
  code: string;
  name: string;
  subtitle: string;
  category: string;
  status: "live" | "building";
  statusLabel: string;
  tagline: string;
  summary: string;
  highlights: string[];
  stats?: { value: string; label: string }[];
  developerName: string;
  developerRoles: string[];
  partner?: {
    badge: string;
    label: string;
    name: string;
    logo: string;
    note: string;
  };
  url?: string;
  urlDisplay?: string;
  ctaLabel: string;
  accent: "blue" | "teal" | "violet" | "rose";
}

export interface SiteContent {
  nav: {
    home: string;
    about: string;
    philosophy: string;
    projects: string;
    achievements: string;
    contact: string;
    schoolShort: string;
  };
  hero: {
    badge: string;
    clubNamePrimary: string;
    clubNameSecondary: string;
    sloganLine1: string;
    sloganLine2Prefix: string;
    sloganLine2Accent: string;
    intro: string;
    ctaPrimary: string;
    ctaSecondary: string;
    metrics: {
      value: string;
      label: string;
      sub: string;
    }[];
    featuredTitle: string;
    featuredSubtitle: string;
    viewAllProjects: string;
    launchShort: string;
  };
  about: {
    eyebrow: string;
    heading: string;
    lead: string;
    heritageLabel: string;
    heritageText: string;
    schoolLabel: string;
    schoolValue: string;
    advisorLabel: string;
    advisorValue: string;
    pillarsTitle: string;
    pillars: OperatingPillar[];
    milestonesTitle: string;
    milestones: MilestoneItem[];
    rosterEyebrow: string;
    rosterTitle: string;
    rosterSubtitle: string;
    rosterHeadingInCard: string;
    rosterCohorts: RosterCohort[];
    heritageAwardsEyebrow: string;
    heritageAwardsTitle: string;
    heritageAwardsSubtitle: string;
    heritageAwards: HeritageAward[];
    mediaTitle: string;
    mediaSubtitle: string;
    mediaCoverage: MediaCoverage[];
  };
  philosophy: {
    eyebrow: string;
    heading: string;
    subheading: string;
    litmusLabel: string;
    litmusQuestion: string;
    litmusNote: string;
    pillars: PhilosophyPillar[];
    lifecycleTitle: string;
    lifecycleSubtitle: string;
    lifecycleStages: LifecycleStage[];
  };
  projects: {
    eyebrow: string;
    heading: string;
    subheading: string;
    summaryPill: string;
    filterAll: string;
    filterLive: string;
    filterBuilding: string;
    developerLabel: string;
    highlightsLabel: string;
    buildingNotice: string;
    expandDetails: string;
    collapseDetails: string;
    expandAll: string;
    collapseAll: string;
    launchShort: string;
    items: ProjectItem[];
    reservedTitle: string;
    reservedDescription: string;
    reservedBadge: string;
    inquireText: string;
    inquireCta: string;
  };
  footer: {
    schoolFull: string;
    description: string;
    contactHeading: string;
    linksHeading: string;
    emailLabel: string;
    copyEmail: string;
    copiedEmail: string;
    instagramLabel: string;
    schoolLinkLabel: string;
    copyright: string;
    backToTop: string;
  };
}

export const SITE_LINKS = {
  realhitUrl: "https://aicmlab-kslo.github.io/artemis-realhit/",
  phyverseUrl: "https://phyverse-gvdvrhan.manus.space/",
  redactedUrl: "https://kaisha-csku6w35.manus.space",
  email: "aicmlab@apps.hkmakslo.edu.hk",
  instagramHandle: "@KSLO_AICMLAB",
  instagramUrl: "https://www.instagram.com/kslo_aicmlab/",
  schoolUrl: "https://www.hkmakslo.edu.hk/",
} as const;

export const CONTENT: Record<Lang, SiteContent> = {
  zh: {
    nav: {
      home: "首頁",
      about: "學會介紹",
      philosophy: "學會理念",
      projects: "項目展示",
      achievements: "成就與報導",
      contact: "聯絡我們",
      schoolShort: "HKMA K. S. Lo College",
    },
    hero: {
      badge: "香港管理專業協會羅桂祥中學 · 2026 成立",
      clubNamePrimary: "AI CODING MAKERS LAB",
      clubNameSecondary: "AI 編程創科學會 · AICMLAB",
      sloganLine1: "Code your Vibe,",
      sloganLine2Prefix: "Make your ",
      sloganLine2Accent: "Product.",
      intro:
        "以生成式 AI 為核心協同工具降低編程的技術門檻，致力於引導學生由科技「用家」身份變為「創造者」，為學會成員提供貼近真實世界的初創企業沉浸式體驗。",
      ctaPrimary: "瀏覽全部 4 個項目",
      ctaSecondary: "了解學會運作",
      metrics: [
        {
          value: "2026",
          label: "正式轉型成立",
          sub: "前身為 Artemis 運動科技學會",
        },
        {
          value: "1 : 1",
          label: "一人一成品制度",
          sub: "每學年每位成員至少交付一項產品",
        },
        {
          value: "3 Live · 1 Dev",
          label: "首屆核心產品矩陣",
          sub: "3 項已正式上線 · 1 項開發打磨中",
        },
        {
          value: "Shenzhen '26",
          label: "已完成國際展出",
          sub: "Maker Faire Shenzhen 2026 展出學生 AI 作品",
        },
      ],
      featuredTitle: "已上線系統速覽",
      featuredSubtitle: "點擊卡片即可直接進入學會成員打造的線上應用",
      viewAllProjects: "查看全部項目（含開發中）",
      launchShort: "開啟應用",
    },
    about: {
      eyebrow: "01 / ABOUT AICMLAB",
      heading: "以初創團隊節奏運作的校園創科實驗室",
      lead: "我們不只教語法，更在校園內建立一套接近科技初創公司的產品研發制度。每一位成員既是問題觀察者，也是產品負責人。",
      heritageLabel: "學會背景",
      heritageText:
        "AICMLAB 於 2026 年在香港管理專業協會羅桂祥中學成立，前身為 Artemis 運動科技學會。我們把過往跨學科實作基因延伸至生成式 AI 協同開發，讓學生能專注於解決真實問題與打磨產品體驗。",
      schoolLabel: "所屬學校",
      schoolValue: "香港管理專業協會羅桂祥中學（HKMA K. S. Lo College）",
      advisorLabel: "負責老師",
      advisorValue: "李奕潼",
      pillarsTitle: "初創運作機制",
      pillars: [
        {
          index: "01",
          title: "產品構思與方向評審",
          subtitle: "Product Pitch & Direction",
          description:
            "集會以產品構思討論為主軸，成員須在會上清晰陳述目標用戶、解難方向與產品定位，透過團隊回饋反覆收斂方案。",
          tag: "Weekly Sync",
        },
        {
          index: "02",
          title: "導師定期一對一跟進",
          subtitle: "1-on-1 Progress Mentorship",
          description:
            "負責老師定期約見每位同學，檢視開發進度、釐清技術瓶頸與產品優先次序，確保構思真正落地而不流於紙上談兵。",
          tag: "Sprint Check-in",
        },
        {
          index: "03",
          title: "一人一成品交付標準",
          subtitle: "One Member, One Shipped Product",
          description:
            "每個學年每位成員都必須獨立完成並推出至少一項產品，培養從零到一的擁有權與成品意識。",
          tag: "Ship Standard",
        },
        {
          index: "04",
          title: "大型展示跨組協作",
          subtitle: "Cross-Functional Launch Squads",
          description:
            "於對外展示與發布會中，程式開發由 Project Leader 專責主導，其餘成員編配至不同組別協助製作宣傳品與現場推廣，重現真實初創發布分工。",
          tag: "Go-to-Market",
        },
      ],
      milestonesTitle: "發展里程碑",
      milestones: [
        {
          period: "2026",
          title: "2026 小學參觀科技展示",
          detail: "向到訪小學生展示學生原創 AI 產品與互動體驗，推廣創客精神。",
          status: "completed",
          statusLabel: "已完成",
        },
        {
          period: "2026",
          title: "2026 Info Day 產品發布會",
          detail:
            "學會主題「GenAI Makers: AI-Powered Product Showcase 2026（創作者世代：AI 協同程式發布會 2026）」，對公眾正式發表成員成品。",
          status: "completed",
          statusLabel: "已完成",
        },
        {
          period: "2026",
          title: "Maker Faire Shenzhen 2026",
          detail:
            "首度以 AICMLAB 名義進軍大灣區國際創客峰會，於 F01 展位展出 RealHit、PhyVerse、Redacted 與 FamNook，以即場射箭互動吸引大批公眾。",
          status: "completed",
          statusLabel: "已完成",
        },
      ],
      rosterEyebrow: "TEAM & ALUMNI // 2024 — 2027",
      rosterTitle: "學會成員名單",
      rosterSubtitle:
        "由前身 Artemis 運動科技學會延續至 AI Coding Makers Lab，記錄每一屆並肩創作的同學（可切換年份查閱）。",
      rosterHeadingInCard: "會員名單",
      rosterCohorts: [
        {
          year: "2026 - 2027",
          clubName: "AI Coding Makers Lab",
          badge: "本屆 · CURRENT",
          countLabel: "共 14 位成員",
          members: [
            { className: "4D", name: "王芊茹", role: "主席", isLeader: true },
            { className: "5A", name: "譚焯桸", role: "副主席", isLeader: true },
            { className: "4A", name: "謝凱晴", role: "副主席", isLeader: true },
            { className: "5B", name: "李梓章" },
            { className: "4A", name: "梁樂晴" },
            { className: "4D", name: "李敬賢" },
            { className: "3B", name: "羅元景" },
            { className: "3C", name: "李嘉媛" },
            { className: "3D", name: "曹子朗" },
            { className: "2A", name: "謝凱琳" },
            { className: "1C", name: "廖家熙" },
            { className: "1D", name: "陳言儁" },
            { className: "1D", name: "林祉誠" },
            { className: "1D", name: "鄧晉韜" },
          ],
        },
        {
          year: "2025 - 2026",
          clubName: "Artemis 運動科技學會",
          badge: "前身學會",
          countLabel: "共 19 位成員",
          members: [
            { className: "5A", name: "周健霖", role: "主席", isLeader: true },
            { className: "5D", name: "劉善彤", role: "副主席", isLeader: true },
            { className: "4A", name: "黃淦峰" },
            { className: "3A", name: "張凱鋒" },
            { className: "3A", name: "徐弘靖" },
            { className: "3B", name: "王家軒" },
            { className: "3C", name: "黃梓朗" },
            { className: "3C", name: "利昶昇" },
            { className: "3C", name: "張巽榮" },
            { className: "3C", name: "文建熹" },
            { className: "3D", name: "梁樂晴" },
            { className: "3D", name: "劉芷蔚" },
            { className: "3D", name: "李敬賢" },
            { className: "3D", name: "吳珈滙" },
            { className: "3D", name: "謝凱晴" },
            { className: "3D", name: "廖梓宏" },
            { className: "2B", name: "何宇軒" },
            { className: "2C", name: "李嘉媛" },
            { className: "1C", name: "梁翰林" },
          ],
        },
        {
          year: "2024 - 2025",
          clubName: "Artemis 運動科技學會",
          badge: "創會屆別",
          countLabel: "共 12 位成員",
          members: [
            { className: "5A", name: "陳美冰" },
            { className: "5A", name: "王雨桐" },
            { className: "5A", name: "樊泳雯" },
            { className: "5A", name: "羅勁山" },
            { className: "5B", name: "曾梓軒" },
            { className: "5D", name: "林靜蕾" },
            { className: "5D", name: "李亦鐮" },
            { className: "4A", name: "周健霖" },
            { className: "4A", name: "黃燃亮" },
            { className: "4D", name: "劉善彤" },
            { className: "3D", name: "吳善欣" },
            { className: "3D", name: "陳昊均" },
          ],
        },
      ],
      heritageAwardsEyebrow: "04 / ACHIEVEMENTS & EVENTS",
      heritageAwardsTitle: "學會成就與活動紀錄",
      heritageAwardsSubtitle:
        "由 Artemis 運動科技學會延續至今，團隊於學界賽事、海內外創客展與教育博覽屢獲肯定。",
      heritageAwards: [
        {
          year: "2026",
          badge: "國際展出 · EXHIBITOR",
          title: "大灣區國際創客峰會 Maker Faire Shenzhen 2026",
          caption:
            "AICMLAB 首度以學會名義進軍國際創客舞台，於 F01 展位展出 RealHit、PhyVerse、Redacted 及 FamNook，並以即場射箭互動體驗吸引大批公眾與創客駐足。",
          image: "/images/maker-faire-sz-2026-booth.webp",
          imageAlt: "AICMLAB 團隊於 Maker Faire Shenzhen 2026 F01 展位向公眾示範射箭互動系統",
          kind: "exhibition",
          gallery: [
            {
              src: "/images/maker-faire-sz-2026-group.webp",
              alt: "AICMLAB 全體成員於 Maker Faire Shenzhen 2026 F01 展位前合照",
              position: "object-[center_32%]",
            },
            {
              src: "/images/maker-faire-sz-2026-booth.webp",
              alt: "AICMLAB 團隊於 Maker Faire Shenzhen 2026 F01 展位向公眾示範射箭互動系統",
              position: "object-[46%_center]",
            },
            {
              src: "/images/maker-faire-sz-2026-gate.webp",
              alt: "AICMLAB 團隊於大灣區國際創客峰會 Maker Faire Shenzhen 2026 會場入口合照",
              position: "object-[72%_center]",
            },
          ],
        },
        {
          year: "2026",
          badge: "產品發布會 · SHOWCASE",
          title: "2026 Info Day 產品發布會 — 創作者世代：AI 協同程式發布會 2026",
          caption:
            "以「GenAI Makers: AI-Powered Product Showcase 2026」為題，四位同學輪流登台發表原創 AI 作品（RealHit、PhyVerse、Redacted 及 FamNook），即場示範系統互動與實戰體驗。",
          image: "/images/info-day-2026.webp",
          imageAlt: "2026 Info Day 創作者世代 AI 協同程式發布會四位同學登台發表合圖",
          kind: "seminar",
        },
        {
          year: "2026",
          badge: "STEAM 參展 · JC GoAI",
          title: "學與教博覽 2026 — JC GoAI：STEAM 項目參展",
          caption:
            "於 Learning & Teaching Expo 2026 賽馬會人工智能教育（JC GoAI）展區展出學生 AI 創科成果，以互動體驗呈現校園人工智能應用。",
          image: "/images/lte-2026-jc-goai.webp",
          imageAlt: "學生團隊於學與教博覽 2026 JC GoAI 展區參展合照",
          kind: "exhibition",
        },
        {
          year: "2025",
          badge: "STEAM 參展 · CoE",
          title: "學與教博覽 2025 — 數字教育卓越中心：STEAM 項目參展",
          caption:
            "代表本校於教育局資訊科技教育卓越中心計劃（CoE）展區展出 ARTEMIS 系統，向到場教育界人士與公眾即場示範 AI 姿態偵測。",
          image: "/images/lte-2025-coe-booth.webp",
          imageAlt: "羅桂祥中學於學與教博覽 2025 數字教育卓越中心展區參展合照",
          kind: "exhibition",
          imagePosition: "object-[center_42%]",
        },
        {
          year: "2025",
          badge: "專題講座 · SEMINAR",
          title: "學與教博覽 2025 —「ARTEMIS：人工智能射箭姿勢檢測系統」專題講座",
          caption:
            "師生團隊獲邀登上 Learning & Teaching Expo 2025 講台發表專題講座，向學界分享人工智能結合射箭校隊訓練的開發與教學實踐。",
          image: "/images/lte-2025-seminar.webp",
          imageAlt: "師生團隊於學與教博覽 2025 發表 ARTEMIS 專題講座合照",
          kind: "seminar",
        },
        {
          year: "2024",
          badge: "國際參展 · EXHIBITOR",
          title: "Maker Faire Taipei 2024",
          caption:
            "團隊遠赴台北參加 Maker Faire Taipei 2024（展位 B06），向各地創客與公眾展示本校 ARTEMIS 射箭姿態分析系統，交流跨地創科實作經驗。",
          image: "/images/maker-faire-taipei-2024.webp",
          imageAlt: "羅桂祥中學師生團隊於 Maker Faire Taipei 2024 展位合照",
          kind: "exhibition",
        },
        {
          year: "2024",
          badge: "最佳展商 · BEST EXHIBITOR",
          title: "Maker Faire Shenzhen 2024 最佳展商",
          caption:
            "團隊攜原創「ARTEMIS AI Archery Pose Tracker」出展大灣區國際創客峰會（Maker Faire Shenzhen 2024），憑專業互動展示獲頒最佳展商殊榮。",
          image: "/images/maker-faire-sz-2024.webp",
          imageAlt: "羅桂祥中學團隊於 Maker Faire Shenzhen 2024 展位合照",
          kind: "award",
        },
        {
          year: "2024",
          badge: "冠軍 · CHAMPION",
          title: "EdUHK STEAMlympics 2024 中學組別 — 冠軍",
          caption:
            "香港管理專業協會羅桂祥中學 KSLO STEAM Team 憑藉 AI 運動科技實作成果，於香港教育大學健康與體育學系舉辦的 EdUHK STEAMlympics 2024 勇奪中學組別冠軍。",
          image: "/images/steamlympics-2024.webp",
          imageAlt: "KSLO STEAM Team 奪得 EdUHK STEAMlympics 2024 中學組別冠軍合照",
          kind: "trophy",
        },
      ],
      mediaTitle: "媒體訪問與報導",
      mediaSubtitle: "官方與主流媒體對本校運動科技及「AI + X」數字教育成果的專題報導",
      mediaCoverage: [
        {
          outlet: "文匯報 Wen Wei Po",
          date: "2026.01.28",
          type: "article",
          title: "【數教新知】「AI + X」發揮科技力量 賦能體育美術教學",
          summary:
            "深入介紹本校「AI + X」跨學科教學模式，重點報導箭藝隊與運動科技學會合作的 ARTEMIS 姿態分析項目。",
          url: "https://www.wenweipo.com/a/202601/28/AP69791e83e4b04d7d56d092b8.html",
          cta: "閱讀報導",
        },
        {
          outlet: "香港電台電視 RTHK TV",
          date: "2025.10",
          type: "video",
          title: "《凝聚香港》第 832 集專訪節錄",
          summary:
            "香港電台電視節目《凝聚香港》第 832 集電視專訪節錄，呈現前身學會師生將 AI 結合射箭訓練的開發歷程與實戰展示。",
          url: "https://www.youtube.com/watch?v=GINjaLexxec",
          cta: "觀看節目節錄",
        },
        {
          outlet: "香港政府新聞網 news.gov.hk",
          date: "2025.08.03",
          type: "article",
          title: "數字教育 驅動創新",
          summary:
            "專題訪問羅桂祥中學師生團隊，介紹學生開發的人工智能射箭姿勢檢測系統 ARTEMIS 如何結合校隊訓練與數字教育實踐。",
          url: "https://www.news.gov.hk/chi/2025/08/20250801/20250801_172525_531.html",
          cta: "閱讀報導",
        },
      ],
    },
    philosophy: {
      eyebrow: "02 / PHILOSOPHY",
      heading: "先問價值，再寫程式",
      subheading:
        "工具會不斷迭代，但發現真實需要、創造社會與市場價值的能力永遠不過時。",
      litmusLabel: "AICMLAB 核心試金石 · THE FOUNDER TEST",
      litmusQuestion:
        "「做任何事之前，都先問自己：我做出來有沒有幫到這個社會，或者自己願不願意花錢買？」",
      litmusNote:
        "這條問題是每個項目立項的起點——拒絕為寫程式而寫程式，所有作品都必須回應真實處境。",
      pillars: [
        {
          index: "01",
          title: "切身處地，從生活痛點出發",
          description:
            "啟發同學留心身邊的日常難題與社會議題，走進真實使用者的處境，找出尚未被好好解決的需要。",
        },
        {
          index: "02",
          title: "兼具人文關懷或商業價值",
          description:
            "我們追求的不是一次性作業，而是真正能幫到人、具溫度與人文關懷，或具備清晰商業價值的可用程式。",
        },
        {
          index: "03",
          title: "完整經歷產品生命週期",
          description:
            "由零開始走過真實初創的每一個環節——從靈感發想、編寫與 Debug，到品牌包裝、推廣策略與公眾演說。",
        },
      ],
      lifecycleTitle: "端到端初創實戰流程",
      lifecycleSubtitle: "每位成員都會親身走過的六個產品階段",
      lifecycleStages: [
        {
          step: "01",
          label: "構思發想",
          shortDesc: "發掘生活痛點與社會議題，驗證需求是否真實存在。",
        },
        {
          step: "02",
          label: "AI 協同開發",
          shortDesc: "善用生成式 AI 降低技術門檻，快速打造核心功能原型。",
        },
        {
          step: "03",
          label: "測試與 Debug",
          shortDesc: "回到真實場景反覆實測、修正細節，打磨穩定度。",
        },
        {
          step: "04",
          label: "品牌宣傳",
          shortDesc: "團隊跨組協作製作海報、短片與展示物料，說好產品故事。",
        },
        {
          step: "05",
          label: "介紹與推廣",
          shortDesc: "設計體驗流程，引導訪客與目標用家實際上手試用。",
        },
        {
          step: "06",
          label: "公眾演說",
          shortDesc: "站上發布會與展覽舞台，以創辦人姿態自信發表作品。",
        },
      ],
    },
    projects: {
      eyebrow: "03 / PROJECTS",
      heading: "學會產品與進行中項目",
      subheading:
        "涵蓋運動科技、物理教育、互動敘事與親子溝通四大領域。已上線系統可直接點擊體驗，開發中項目將隨迭代進度持續更新。",
      summaryPill: "3 個已上線 · 1 個開發中",
      filterAll: "全部項目",
      filterLive: "已上線",
      filterBuilding: "開發中",
      developerLabel: "項目負責人 / 開發者",
      highlightsLabel: "核心亮點",
      buildingNotice: "目前仍在開發打磨中，完成測試後將開放線上體驗連結。",
      expandDetails: "展開詳情",
      collapseDetails: "收起詳情",
      expandAll: "全部展開",
      collapseAll: "全部收起",
      launchShort: "開啟應用",
      items: [
        {
          id: "artemis-realhit",
          code: "PROJECT // 01",
          name: "Artemis: RealHit 有效練習記錄",
          subtitle: "射箭動作即時視覺回饋與有效箭數記錄工具",
          category: "Sports Tech · AI Vision",
          status: "live",
          statusLabel: "已上線 · LIVE",
          tagline: "「致力令每一支箭都算數，令每一位運動員的努力，都不白費。」",
          summary:
            "射箭的實際動作與體感並不一致，練習多不等於練對了動作。透過即時鏡頭回看與關節範圍檢核，協助運動員即時確認動作達標並記錄每一支有效練習箭。",
          highlights: [
            "即時鏡頭回看與本機錄影",
            "有效箭數自動記錄",
            "提供 16 個關節角度可選，最多支援 12 組關節角度範圍即時檢核",
          ],
          stats: [
            { value: "最多 12 組", label: "同步關節角度範圍即時檢核" },
            { value: "16 關節角度", label: "自由選配 · 即時鏡頭回看判定" },
          ],
          developerName: "王芊茹 Cherry Wang",
          developerRoles: [
            "AI Coding Makers LAB 主席",
            "學校射箭隊隊長",
            "香港青少年射箭集訓隊成員",
          ],
          url: SITE_LINKS.realhitUrl,
          urlDisplay: "aicmlab-kslo.github.io/artemis-realhit",
          ctaLabel: "開啟 RealHit 線上應用",
          accent: "blue",
        },
        {
          id: "phyverse",
          code: "PROJECT // 02",
          name: "PhyVerse",
          subtitle: "HKDSE 物理 3D 互動學習平台",
          category: "EdTech · 3D Simulation",
          status: "live",
          statusLabel: "已上線 · LIVE",
          tagline: "「盡在指尖，超越課本。」",
          summary:
            "針對微觀物理難以想像與實體實驗室器材受限的痛點，在瀏覽器重現即時 3D 物理實驗與動態題庫，免安裝免註冊即可無限次更改變數、動手驗證原理。",
          highlights: [
            "15 個 3D 互動實驗（涵蓋力學、熱學、波與光、電學、氣體）",
            "31 個 HKDSE 動態出題與逐步驟即時批改（答錯兩次自動標記弱點）",
            "純本地手寫算式 OCR 辨識，私隱零上傳",
          ],
          stats: [
            { value: "15", label: "3D 互動實驗" },
            { value: "31", label: "DSE 動態題型模板" },
          ],
          developerName: "譚焯桸 Angus Tam",
          developerRoles: [
            "AI Coding Makers LAB 副主席",
            "選修物理及 ICT",
          ],
          partner: {
            badge: "× Science Club 聯動",
            label: "跨學會聯動",
            name: "HKMA K. S. Lo College Science Club（科學學會）",
            logo: "/images/science-club-logo.webp",
            note: "與本校科學學會（Science Club）跨學會聯動合作，結合物理學科知識與互動 3D 模擬技術，推動校園科學學習與推廣。",
          },
          url: SITE_LINKS.phyverseUrl,
          urlDisplay: "phyverse-gvdvrhan.manus.space",
          ctaLabel: "開啟 PhyVerse 平台",
          accent: "teal",
        },
        {
          id: "redacted",
          code: "PROJECT // 03",
          name: "Redacted 絕密檔案",
          subtitle: "單人劇本殺互動推理體驗",
          category: "Interactive Narrative · GenAI",
          status: "live",
          statusLabel: "已上線 · LIVE",
          tagline: "「一鍵點擊，揭開專屬真相。」",
          summary:
            "解決傳統劇本殺劇本稀缺、約不到人與沒有主持人的門檻。免費、免註冊、免安裝，開一個網址即可自訂 4–10 人角色規模與 5 分鐘至 4 小時時長展開專屬推理。",
          highlights: [
            "一鍵生成專屬劇本（4–10 人規模 · 5 分鐘至 4 小時）",
            "案發現場蒐證、出示線索質問角色與關鍵抉擇",
            "四重推理結局（鐵證、推論、誤判、沉默）",
          ],
          stats: [
            { value: "4–10 人", label: "彈性角色劇本規模" },
            { value: "4 結局", label: "視證據與推理分支" },
          ],
          developerName: "謝凱晴 Sofia Tse",
          developerRoles: ["AI Coding Makers LAB 副主席"],
          url: SITE_LINKS.redactedUrl,
          urlDisplay: "kaisha-csku6w35.manus.space",
          ctaLabel: "開啟 Redacted 絕密檔案",
          accent: "violet",
        },
        {
          id: "famnook",
          code: "PROJECT // 04",
          name: "FamNook 親子溝通小幫手",
          subtitle: "把說不出口的情緒，變成看得見的訊號",
          category: "Family & Wellbeing",
          status: "building",
          statusLabel: "開發中 · IN PROGRESS",
          tagline: "「看懂對方的世界，用對的方式擁抱。」",
          summary:
            "針對親子間不懂表達需求而產生的溝通落差，以輕鬆日常互動取代嚴肅說教，把說不出口的情緒變成看得見的訊號，陪伴家人學會理解、傾聽與表達愛。",
          highlights: [
            "看得見的心情天氣氣泡（透過虛擬角色無聲傳遞今日需求）",
            "雙方作答才解鎖的「破冰盲盒」（隨機問題＋自由發問）",
            "雙方互相派發並拍照留念的親子任務系統",
          ],
          developerName: "梁樂晴 Chloe Leung",
          developerRoles: ["AI Coding Makers LAB 成員"],
          ctaLabel: "開發打磨中 · 即將上線",
          accent: "rose",
        },
      ],
      reservedTitle: "更多 2026「一人一成品」項目持續孵化中",
      reservedDescription:
        "學會成員正透過產品構思評審與導師一對一進度跟進推進新作品，並為 Maker Faire Shenzhen 2026 做準備。新成品通過測試後將陸續上架於此。",
      reservedBadge: "COHORT 2026 · PIPELINE",
      inquireText: "想交流合作、邀請展示或了解最新學生項目進度？",
      inquireCta: "電郵聯絡 AICMLAB",
    },
    footer: {
      schoolFull: "香港管理專業協會羅桂祥中學",
      description:
        "以生成式 AI 為核心協同工具，培育學生從科技用家成為具實戰經驗的產品創造者。",
      contactHeading: "官方聯絡",
      linksHeading: "快速導覽與已上線系統",
      emailLabel: "學會電郵",
      copyEmail: "複製電郵",
      copiedEmail: "已複製",
      instagramLabel: "Instagram",
      schoolLinkLabel: "學校官方網站",
      copyright: "© 2026 AI Coding Makers Lab (AICMLAB). HKMA K. S. Lo College.",
      backToTop: "返回頂部",
    },
  },
  en: {
    nav: {
      home: "Home",
      about: "About",
      philosophy: "Philosophy",
      projects: "Projects",
      achievements: "Achievements",
      contact: "Contact",
      schoolShort: "HKMA K. S. Lo College",
    },
    hero: {
      badge: "HKMA K. S. Lo College · Founded 2026",
      clubNamePrimary: "AI CODING MAKERS LAB",
      clubNameSecondary: "AI 編程創科學會 · AICMLAB",
      sloganLine1: "Code your Vibe,",
      sloganLine2Prefix: "Make your ",
      sloganLine2Accent: "Product.",
      intro:
        "Lowering the technical barrier to software creation through generative AI co-building—guiding students from passive tech consumers to active creators inside an immersive startup studio experience.",
      ctaPrimary: "Explore All 4 Projects",
      ctaSecondary: "How We Operate",
      metrics: [
        {
          value: "2026",
          label: "Year Founded",
          sub: "Evolved from Artemis Sports Tech Club",
        },
        {
          value: "1 : 1",
          label: "One Member, One Product",
          sub: "Every member ships at least one product per year",
        },
        {
          value: "3 Live · 1 Dev",
          label: "Core Product Portfolio",
          sub: "3 live web apps shipped · 1 actively building",
        },
        {
          value: "Shenzhen '26",
          label: "International Showcase",
          sub: "Student AI products exhibited at Maker Faire Shenzhen 2026",
        },
      ],
      featuredTitle: "Live Systems Snapshot",
      featuredSubtitle:
        "Click any live product below to launch the web app directly",
      viewAllProjects: "View All Projects (incl. In Progress)",
      launchShort: "Launch",
    },
    about: {
      eyebrow: "01 / ABOUT AICMLAB",
      heading: "A Student Tech Lab Run Like a Real Startup Studio",
      lead: "We go beyond syntax exercises by operating on a real product cadence—turning every student member into a problem finder, builder, and product owner.",
      heritageLabel: "Club Background",
      heritageText:
        "Founded in 2026 at HKMA K. S. Lo College as the successor to the Artemis Sports Tech Club, AICMLAB channels hands-on engineering heritage into generative AI co-development so students focus on real problems and shipping polished products.",
      schoolLabel: "Host Institution",
      schoolValue: "HKMA K. S. Lo College",
      advisorLabel: "Teacher-in-Charge",
      advisorValue: "LEE YIK TUNG",
      pillarsTitle: "Startup Operating Cadence",
      pillars: [
        {
          index: "01",
          title: "Product Pitch & Direction Reviews",
          subtitle: "Structured Ideation Meetings",
          description:
            "Club meetings center on product strategy. Members articulate their problem statement, target users, and product roadmap clearly to the room for peer critique.",
          tag: "Weekly Sync",
        },
        {
          index: "02",
          title: "1-on-1 Mentorship Check-ins",
          subtitle: "Dedicated Progress Tracking",
          description:
            "Supervising teachers meet individually with students on a regular cadence to review development milestones, unblock hurdles, and keep builds shipping.",
          tag: "Sprint Check-in",
        },
        {
          index: "03",
          title: "One Member, One Shipped Product",
          subtitle: "Annual Shipping Standard",
          description:
            "Every member is committed to designing, building, and delivering at least one working product each academic year—cultivating true zero-to-one ownership.",
          tag: "Ship Standard",
        },
        {
          index: "04",
          title: "Cross-Functional Launch Squads",
          subtitle: "Engineering + Creative Ops",
          description:
            "During major showcases, the Project Leader owns software engineering while fellow members form dedicated teams to produce promotional assets and launch collateral—mirroring a real startup release.",
          tag: "Go-to-Market",
        },
      ],
      milestonesTitle: "Track Record & Milestones",
      milestones: [
        {
          period: "2026",
          title: "2026 Primary School Visit Showcase",
          detail:
            "Demonstrated original student-built AI applications to visiting primary school students through hands-on interactive booths.",
          status: "completed",
          statusLabel: "Completed",
        },
        {
          period: "2026",
          title: "2026 Info Day — GenAI Makers",
          detail:
            "Hosted our flagship campus launch under the theme 'GenAI Makers: AI-Powered Product Showcase 2026', presenting live student software to the public.",
          status: "completed",
          statusLabel: "Completed",
        },
        {
          period: "2026",
          title: "Maker Faire Shenzhen 2026",
          detail:
            "Debuted on the international maker stage at Booth F01, presenting RealHit, PhyVerse, Redacted, and FamNook with a live archery demo for the public.",
          status: "completed",
          statusLabel: "Completed",
        },
      ],
      rosterEyebrow: "TEAM & ALUMNI // 2024 — 2027",
      rosterTitle: "Club Member Roster",
      rosterSubtitle:
        "From Artemis Sports Tech Club to AI Coding Makers Lab—honoring every cohort of student makers (switch academic years to browse).",
      rosterHeadingInCard: "Members",
      rosterCohorts: [
        {
          year: "2026 - 2027",
          clubName: "AI Coding Makers Lab",
          badge: "CURRENT COHORT",
          countLabel: "14 Members",
          members: [
            {
              className: "4D",
              name: "Wang Chin Yu",
              role: "Chair",
              isLeader: true,
            },
            {
              className: "5A",
              name: "Tam Cheuk Hei",
              role: "Vice-Chair",
              isLeader: true,
            },
            {
              className: "4A",
              name: "Tse Hoi Ching",
              role: "Vice-Chair",
              isLeader: true,
            },
            { className: "5B", name: "Li Zi Zhang" },
            { className: "4A", name: "Leung Lok Ching" },
            { className: "4D", name: "Lei King Yin Karin" },
            { className: "3B", name: "Luo Yuen King" },
            { className: "3C", name: "Li Ka Wun" },
            { className: "3D", name: "Cho Tsz Long" },
            { className: "2A", name: "Tse Hoi Lam" },
            { className: "1C", name: "Liu Ka Hei" },
            { className: "1D", name: "Chan Yin Chun" },
            { className: "1D", name: "Lin Tsz Shing" },
            { className: "1D", name: "Tang Chun To" },
          ],
        },
        {
          year: "2025 - 2026",
          clubName: "Artemis Sports Tech Club",
          badge: "PREDECESSOR CLUB",
          countLabel: "19 Members",
          members: [
            {
              className: "5A",
              name: "Chow Kin Lam",
              role: "Chair",
              isLeader: true,
            },
            {
              className: "5D",
              name: "Lau Sin Tung",
              role: "Vice-Chair",
              isLeader: true,
            },
            { className: "4A", name: "Wong Kam Fung Ryan" },
            { className: "3A", name: "Zhang Hoi Fung" },
            { className: "3A", name: "Chui Wang Ching" },
            { className: "3B", name: "Wong Ka Hin" },
            { className: "3C", name: "Wong Tsz Long Matthew" },
            { className: "3C", name: "Tansley Alfred" },
            { className: "3C", name: "Cheung Shun Wing" },
            { className: "3C", name: "Man Kin Hei" },
            { className: "3D", name: "Leung Lok Ching" },
            { className: "3D", name: "Lau Tsz Wai" },
            { className: "3D", name: "Lei King Yin Karin" },
            { className: "3D", name: "Ng Ka Wui" },
            { className: "3D", name: "Tse Hoi Ching" },
            { className: "3D", name: "Liu Tsz Wang" },
            { className: "2B", name: "Ho Yu Hin" },
            { className: "2C", name: "Li Ka Wun" },
            { className: "1C", name: "Leung Hon Lam" },
          ],
        },
        {
          year: "2024 - 2025",
          clubName: "Artemis Sports Tech Club",
          badge: "FOUNDING COHORT",
          countLabel: "12 Members",
          members: [
            { className: "5A", name: "Chen Mei Ping" },
            { className: "5A", name: "Wang Yu Tong" },
            { className: "5A", name: "Fan Wing Man" },
            { className: "5A", name: "Lo King Shan" },
            { className: "5B", name: "Zeng Zi Xuan" },
            { className: "5D", name: "Lin Ching Lui" },
            { className: "5D", name: "Lee Yik Lim" },
            { className: "4A", name: "Chow Kin Lam" },
            { className: "4A", name: "Wong Yin Leong" },
            { className: "4D", name: "Lau Sin Tung" },
            { className: "3D", name: "Ng Sin Yan Virgilia" },
            { className: "3D", name: "Chan Ho Kwan" },
          ],
        },
      ],
      heritageAwardsEyebrow: "04 / ACHIEVEMENTS & EVENTS",
      heritageAwardsTitle: "Achievements & Events",
      heritageAwardsSubtitle:
        "From Artemis Sports Tech Club to AICMLAB, our team has earned recognition across competitions, maker fairs, and education expos.",
      heritageAwards: [
        {
          year: "2026",
          badge: "INTERNATIONAL EXHIBITOR",
          title: "Maker Faire Shenzhen 2026 — Greater Bay Area International Maker Summit",
          caption:
            "AICMLAB made its international maker-stage debut at Booth F01, showcasing RealHit, PhyVerse, Redacted, and FamNook—with a live archery demo that drew a steady crowd of makers and families.",
          image: "/images/maker-faire-sz-2026-booth.webp",
          imageAlt: "AICMLAB team demoing the live archery experience at Maker Faire Shenzhen 2026 Booth F01",
          kind: "exhibition",
          gallery: [
            {
              src: "/images/maker-faire-sz-2026-group.webp",
              alt: "AICMLAB members posing in front of Booth F01 at Maker Faire Shenzhen 2026",
              position: "object-[center_32%]",
            },
            {
              src: "/images/maker-faire-sz-2026-booth.webp",
              alt: "AICMLAB team demoing the live archery experience at Maker Faire Shenzhen 2026 Booth F01",
              position: "object-[46%_center]",
            },
            {
              src: "/images/maker-faire-sz-2026-gate.webp",
              alt: "AICMLAB team at the Maker Faire Shenzhen 2026 entrance",
              position: "object-[72%_center]",
            },
          ],
        },
        {
          year: "2026",
          badge: "PRODUCT SHOWCASE",
          title: "2026 Info Day — GenAI Makers: AI-Powered Product Showcase 2026",
          caption:
            "Four student creators took the stage to pitch and live-demo their original AI-powered apps—RealHit, PhyVerse, Redacted, and FamNook—before visiting families and guests.",
          image: "/images/info-day-2026.webp",
          imageAlt: "Four AICMLAB student creators presenting at 2026 Info Day Product Showcase",
          kind: "seminar",
        },
        {
          year: "2026",
          badge: "STEAM EXHIBITION · JC GoAI",
          title: "Learning & Teaching Expo 2026 — JC GoAI STEAM Showcase",
          caption:
            "Featured at the Jockey Club AI Education (JC GoAI) zone during Learning & Teaching Expo 2026, showcasing student-built AI sports-tech applications.",
          image: "/images/lte-2026-jc-goai.webp",
          imageAlt: "Students showcasing at Learning & Teaching Expo 2026 JC GoAI Pavilion",
          kind: "exhibition",
        },
        {
          year: "2025",
          badge: "STEAM EXHIBITION · CoE",
          title: "Learning & Teaching Expo 2025 — Digital Education CoE STEAM Showcase",
          caption:
            "Exhibited ARTEMIS at the EDB Centre of Excellence (CoE) pavilion, giving live hands-on AI pose detection demos to educators and visitors.",
          image: "/images/lte-2025-coe-booth.webp",
          imageAlt: "HKMA K. S. Lo College booth at Learning & Teaching Expo 2025 CoE Pavilion",
          kind: "exhibition",
          imagePosition: "object-[center_42%]",
        },
        {
          year: "2025",
          badge: "KEYNOTE SEMINAR",
          title: "Learning & Teaching Expo 2025 — ARTEMIS AI Archery Pose System Seminar",
          caption:
            "Invited to deliver a featured seminar at Learning & Teaching Expo 2025, sharing how teachers and students built ARTEMIS to empower archery training.",
          image: "/images/lte-2025-seminar.webp",
          imageAlt: "Teachers and students delivering the ARTEMIS seminar at Learning & Teaching Expo 2025",
          kind: "seminar",
        },
        {
          year: "2024",
          badge: "EXHIBITOR",
          title: "Maker Faire Taipei 2024",
          caption:
            "Exhibited our ARTEMIS archery pose tracking project at Maker Faire Taipei 2024 (Booth B06), engaging makers and visitors across regions.",
          image: "/images/maker-faire-taipei-2024.webp",
          imageAlt: "HKMA K. S. Lo College team at Maker Faire Taipei 2024",
          kind: "exhibition",
        },
        {
          year: "2024",
          badge: "BEST EXHIBITOR",
          title: "Maker Faire Shenzhen 2024 — Best Exhibitor",
          caption:
            "Showcasing our student-built ARTEMIS AI Archery Pose Tracker at Maker Faire Shenzhen 2024, the team received the Best Exhibitor award for hands-on innovation.",
          image: "/images/maker-faire-sz-2024.webp",
          imageAlt: "HKMA K. S. Lo College booth at Maker Faire Shenzhen 2024",
          kind: "award",
        },
        {
          year: "2024",
          badge: "CHAMPION",
          title: "EdUHK STEAMlympics 2024 — Secondary Division Champion",
          caption:
            "HKMA K. S. Lo College's KSLO STEAM Team won First Place in the Secondary Division at EdUHK STEAMlympics 2024, organized by the Department of Health and Physical Education.",
          image: "/images/steamlympics-2024.webp",
          imageAlt: "KSLO STEAM Team winning Champion at EdUHK STEAMlympics 2024",
          kind: "trophy",
        },
      ],
      mediaTitle: "Press & Media Coverage",
      mediaSubtitle:
        "Government and mainstream media features highlighting our AI sports-tech and cross-disciplinary digital education work",
      mediaCoverage: [
        {
          outlet: "Wen Wei Po (文匯報)",
          date: "2026.01.28",
          type: "article",
          title: "“AI + X”: Empowering Sports & Arts Education Through Technology",
          summary:
            "In-depth education column spotlighting the school's cross-disciplinary 'AI + X' model and the ARTEMIS archery analysis project.",
          url: "https://www.wenweipo.com/a/202601/28/AP69791e83e4b04d7d56d092b8.html",
          cta: "Read Article",
        },
        {
          outlet: "RTHK TV (香港電台電視)",
          date: "2025.10",
          type: "video",
          title: "Hong Kong United (Ep. 832) — Interview Excerpt",
          summary:
            "Television interview excerpt from RTHK TV's 'Hong Kong United' (Ep. 832), highlighting our predecessor club's hands-on journey bringing AI pose analysis to archery practice.",
          url: "https://www.youtube.com/watch?v=GINjaLexxec",
          cta: "Watch Excerpt",
        },
        {
          outlet: "news.gov.hk (HKSAR Gov)",
          date: "2025.08.03",
          type: "article",
          title: "Digital Education Driving Innovation (數字教育 驅動創新)",
          summary:
            "Official HKSAR government feature profiling how HKMA K. S. Lo College students and teachers built the ARTEMIS AI archery pose detection system.",
          url: "https://www.news.gov.hk/chi/2025/08/20250801/20250801_172525_531.html",
          cta: "Read Feature",
        },
      ],
    },
    philosophy: {
      eyebrow: "02 / PHILOSOPHY",
      heading: "Validate the Value Before Writing Code",
      subheading:
        "Tools evolve rapidly, but the discipline to spot real needs and build meaningful solutions endures.",
      litmusLabel: "AICMLAB CORE LITMUS TEST · THE FOUNDER QUESTION",
      litmusQuestion:
        "“Before building anything, always ask: Does this genuinely help society—or would I be willing to pay for it myself?”",
      litmusNote:
        "This single question anchors every pitch at AICMLAB. We do not build throwaway exercises—every app must earn its place in the real world.",
      pillars: [
        {
          index: "01",
          title: "Empathy-First Problem Discovery",
          description:
            "We encourage students to observe everyday friction and social issues closely, stepping into users' shoes to uncover unmet needs.",
        },
        {
          index: "02",
          title: "Human Care & Commercial Viability",
          description:
            "Great products either uplift people with genuine human care or deliver clear commercial value—ideally uniting both in thoughtful execution.",
        },
        {
          index: "03",
          title: "End-to-End Founder Experience",
          description:
            "Members experience the complete startup journey firsthand: ideation, coding, debugging, branding, promotion, live demos, and public speaking.",
        },
      ],
      lifecycleTitle: "The End-to-End Product Lifecycle",
      lifecycleSubtitle:
        "Six real-world stages every AICMLAB member experiences firsthand",
      lifecycleStages: [
        {
          step: "01",
          label: "Ideation",
          shortDesc:
            "Identify real-life pain points or social needs and validate the problem.",
        },
        {
          step: "02",
          label: "AI Co-Building",
          shortDesc:
            "Use generative AI to lower technical barriers and ship functional prototypes fast.",
        },
        {
          step: "03",
          label: "Debug & Refine",
          shortDesc:
            "Test in real environments, fix edge cases, and polish reliability.",
        },
        {
          step: "04",
          label: "Marketing",
          shortDesc:
            "Collaborate across teams to craft posters, media, and product storytelling.",
        },
        {
          step: "05",
          label: "Launch & Outreach",
          shortDesc:
            "Guide real users through live demos and gather actionable feedback.",
        },
        {
          step: "06",
          label: "Public Speaking",
          shortDesc:
            "Take the stage at showcases and conferences to pitch like a founder.",
        },
      ],
    },
    projects: {
      eyebrow: "03 / PROJECTS",
      heading: "Shipped Products & Active Builds",
      subheading:
        "Spanning sports tech, physics education, interactive mystery, and family wellbeing. Click any live product to launch immediately; upcoming builds are updated as they ship.",
      summaryPill: "3 Live · 1 In Progress",
      filterAll: "All Projects",
      filterLive: "Live",
      filterBuilding: "In Progress",
      developerLabel: "Project Leader / Developer",
      highlightsLabel: "Key Highlights",
      buildingNotice:
        "Currently in active development. A public launch link will be added once testing completes.",
      expandDetails: "View Details",
      collapseDetails: "Hide Details",
      expandAll: "Expand All",
      collapseAll: "Collapse All",
      launchShort: "Launch",
      items: [
        {
          id: "artemis-realhit",
          code: "PROJECT // 01",
          name: "Artemis: RealHit — Effective Practice Tracker",
          subtitle: "Real-time archery form verification and effective arrow logger",
          category: "Sports Tech · AI Vision",
          status: "live",
          statusLabel: "LIVE",
          tagline:
            "“Making every arrow count—so no athlete's dedication ever goes to waste.”",
          summary:
            "In archery, physical sensation rarely matches exact biomechanical form. RealHit pairs instant camera replay with joint-range checks so athletes confirm proper form and log every genuinely effective shot.",
          highlights: [
            "Real-time camera replay & local recording",
            "Automated effective arrow count logging",
            "16 selectable joint angles, with up to 12 simultaneous real-time range checks",
          ],
          stats: [
            { value: "Up to 12", label: "Live joint-angle range checks" },
            { value: "16 Angles", label: "Selectable joints & instant replay" },
          ],
          developerName: "Cherry Wang (王芊茹)",
          developerRoles: [
            "Chair, AI Coding Makers LAB",
            "Captain, School Archery Team",
            "Hong Kong Junior Archery Squad Member",
          ],
          url: SITE_LINKS.realhitUrl,
          urlDisplay: "aicmlab-kslo.github.io/artemis-realhit",
          ctaLabel: "Launch RealHit Live App",
          accent: "blue",
        },
        {
          id: "phyverse",
          code: "PROJECT // 02",
          name: "PhyVerse",
          subtitle: "HKDSE Physics 3D Interactive Learning Platform",
          category: "EdTech · 3D Simulation",
          status: "live",
          statusLabel: "LIVE",
          tagline: "“At Your Fingertips, Beyond the Textbook.”",
          summary:
            "Solving the invisibility of microscopic physics and limited lab apparatus by recreating real-time 3D experiments and dynamic DSE practice right in the browser—zero installation, zero sign-up.",
          highlights: [
            "15 interactive 3D experiments across 5 core HKDSE topics",
            "31 dynamic question templates with step-by-step marking & 2x weak-topic flagging",
            "100% on-device handwriting OCR—zero cloud upload for full privacy",
          ],
          stats: [
            { value: "15", label: "Interactive 3D Labs" },
            { value: "31", label: "HKDSE Question Templates" },
          ],
          developerName: "Angus Tam (譚焯桸)",
          developerRoles: [
            "Vice-Chair, AI Coding Makers LAB",
            "Physics & ICT Elective Student",
          ],
          partner: {
            badge: "× Science Club Collab",
            label: "Joint Club Collaboration",
            name: "HKMA K. S. Lo College Science Club",
            logo: "/images/science-club-logo.webp",
            note: "Joint collaboration with the HKMA K. S. Lo College Science Club, uniting physics pedagogy with interactive 3D simulation for campus science outreach.",
          },
          url: SITE_LINKS.phyverseUrl,
          urlDisplay: "phyverse-gvdvrhan.manus.space",
          ctaLabel: "Launch PhyVerse Platform",
          accent: "teal",
        },
        {
          id: "redacted",
          code: "PROJECT // 03",
          name: "Redacted (絕密檔案)",
          subtitle: "Single-Player Murder Mystery Experience",
          category: "Interactive Narrative · GenAI",
          status: "live",
          statusLabel: "LIVE",
          tagline: "“One click, a truth that is yours alone.”",
          summary:
            "Removing the barriers of scarce scripts, missing hosts, and hard-to-gather groups. Free, no sign-up, no install—open a link to play a tailored 4–10 player mystery scaled from 5 minutes to 4 hours.",
          highlights: [
            "One-tap custom case generation (4–10 roles · 5 min to 4 hr)",
            "Crime-scene investigation, clue presentation & pivotal plot choices",
            "4 distinct endings (Proof, Inference, Misread, Silence)",
          ],
          stats: [
            { value: "4–10 Roles", label: "Custom case scale" },
            { value: "4 Endings", label: "Driven by your reasoning" },
          ],
          developerName: "Sofia Tse (謝凱晴)",
          developerRoles: ["Vice-Chair, AI Coding Makers LAB"],
          url: SITE_LINKS.redactedUrl,
          urlDisplay: "kaisha-csku6w35.manus.space",
          ctaLabel: "Launch Redacted",
          accent: "violet",
        },
        {
          id: "famnook",
          code: "PROJECT // 04",
          name: "FamNook — Family Communication Helper",
          subtitle: "Turning unspoken feelings into visible signals",
          category: "Family & Wellbeing",
          status: "building",
          statusLabel: "IN PROGRESS",
          tagline: "“Know their world, embrace them right.”",
          summary:
            "Bridging everyday communication gaps between parents and children without heavy lecturing—helping families quietly signal their needs, listen to each other's stories, and rebuild closeness.",
          highlights: [
            "Visible Mood Weather Bubble (avatar signals how you want to be met today)",
            "Two-Way Icebreaker Box (daily prompts unlocked only when both reply)",
            "Family Quest System (send warm everyday quests & save shared photo memories)",
          ],
          developerName: "Chloe Leung (梁樂晴)",
          developerRoles: ["Member, AI Coding Makers LAB"],
          ctaLabel: "In Development · Coming Soon",
          accent: "rose",
        },
      ],
      reservedTitle: "More 2026 One-Member-One-Product Builds Underway",
      reservedDescription:
        "Fellow club members are progressing through product reviews and 1-on-1 teacher mentorship toward Maker Faire Shenzhen 2026. New live links will be added here as they ship.",
      reservedBadge: "COHORT 2026 · PIPELINE",
      inquireText:
        "Interested in collaborating, inviting our team to showcase, or following upcoming student launches?",
      inquireCta: "Email AICMLAB",
    },
    footer: {
      schoolFull: "HKMA K. S. Lo College",
      description:
        "Empowering students with generative AI to evolve from everyday tech users into hands-on product creators.",
      contactHeading: "Contact",
      linksHeading: "Navigation & Live Apps",
      emailLabel: "Official Email",
      copyEmail: "Copy",
      copiedEmail: "Copied",
      instagramLabel: "Instagram",
      schoolLinkLabel: "School Website",
      copyright: "© 2026 AI Coding Makers Lab (AICMLAB). HKMA K. S. Lo College.",
      backToTop: "Back to top",
    },
  },
};
