export type Lang = "zh" | "en";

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

export interface LiveProject {
  id: string;
  code: string;
  name: string;
  subtitle: string;
  category: string;
  statusLabel: string;
  summary: string;
  quote: string;
  features: string[];
  developerName: string;
  developerRoles: string[];
  url: string;
  urlDisplay: string;
  ctaLabel: string;
  preview: {
    headerLabel: string;
    liveTag: string;
    metricLabel: string;
    metricUnit: string;
    jointsLabel: string;
    jointsStatus: string;
    joints: { name: string; angle: string; ok: boolean }[];
    ruleCaption: string;
  };
}

export interface UpcomingSlot {
  code: string;
  batch: string;
  title: string;
  description: string;
  statusLabel: string;
  target: string;
}

export interface SiteContent {
  nav: {
    about: string;
    philosophy: string;
    projects: string;
    contact: string;
    schoolShort: string;
    launchProjects: string;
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
  };
  about: {
    eyebrow: string;
    heading: string;
    lead: string;
    heritageLabel: string;
    heritageText: string;
    schoolLabel: string;
    schoolValue: string;
    pillarsTitle: string;
    pillars: OperatingPillar[];
    milestonesTitle: string;
    milestones: MilestoneItem[];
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
    liveCountLabel: string;
    flagshipBadge: string;
    developerLabel: string;
    featuresLabel: string;
    liveProjects: LiveProject[];
    pipelineTitle: string;
    pipelineSubtitle: string;
    upcomingSlots: UpcomingSlot[];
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
  email: "aicmlab@apps.hkmakslo.edu.hk",
  instagramHandle: "@KSLO_AICMLAB",
  instagramUrl: "https://www.instagram.com/kslo_aicmlab/",
  schoolUrl: "https://www.hkmakslo.edu.hk/",
} as const;

export const CONTENT: Record<Lang, SiteContent> = {
  zh: {
    nav: {
      about: "學會介紹",
      philosophy: "學會理念",
      projects: "進行中項目",
      contact: "聯絡我們",
      schoolShort: "HKMA K. S. Lo College",
      launchProjects: "查看項目",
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
      ctaPrimary: "探索進行中項目",
      ctaSecondary: "了解初創運作模式",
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
          value: "Info Day '26",
          label: "AI 協同程式發布會",
          sub: "GenAI Makers 產品展示圓滿完成",
        },
        {
          value: "Shenzhen '26",
          label: "下一站國際舞台",
          sub: "正籌備參與 Maker Faire Shenzhen 2026",
        },
      ],
    },
    about: {
      eyebrow: "01 / ABOUT AICMLAB",
      heading: "以初創團隊節奏運作的校園創科實驗室",
      lead: "我們不只教語法，更在校園內建立一套接近科技初創公司的產品研發制度。每一位成員既是問題觀察者，也是產品負責人。",
      heritageLabel: "學會沿革",
      heritageText:
        "AICMLAB 於 2026 年在香港管理專業協會羅桂祥中學成立，前身為 Artemis 運動科技學會。我們把過往跨學科實作基因延伸至生成式 AI 協同開發，讓學生能專注於解決真實問題與打磨產品體驗。",
      schoolLabel: "所屬學校",
      schoolValue: "香港管理專業協會羅桂祥中學（HKMA K. S. Lo College）",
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
          period: "2026 籌備中",
          title: "Maker Faire Shenzhen 2026",
          detail: "集結新一輪「一人一成品」成員項目，準備走出校園參與大型國際創客盛會。",
          status: "upcoming",
          statusLabel: "籌備中",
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
      eyebrow: "03 / ACTIVE PROJECTS",
      heading: "進行中的項目與已上線成品",
      subheading:
        "點擊項目即可直接進入線上應用體驗。其餘 2026 年度「一人一成品」成員項目正陸續打磨中，即將開放。",
      liveCountLabel: "1 個已上線 · 2026 梯隊開發中",
      flagshipBadge: "重點上線項目 · FLAGSHIP LIVE",
      developerLabel: "項目負責人 / 開發者",
      featuresLabel: "核心功能",
      liveProjects: [
        {
          id: "artemis-realhit",
          code: "PROJECT // 01",
          name: "Artemis: RealHit 有效練習記錄",
          subtitle: "射箭動作即時視覺回饋與有效箭數記錄工具",
          category: "Sports Tech · AI Vision",
          statusLabel: "已上線 · LIVE",
          summary:
            "射箭的實際動作與體感並不一致，練習多不等於練對了動作。透過即時鏡頭回看與關節範圍檢核，協助運動員即時確認動作達標並記錄每一支有效練習箭。",
          quote:
            "「RealHit 致力令每一支箭都算數，令每一位運動員的努力，都不白費。」",
          features: ["即時鏡頭回看", "有效箭數記錄", "關節角度範圍檢核"],
          developerName: "王芊茹 Cherry Wang",
          developerRoles: [
            "AI Coding Makers LAB 主席",
            "學校射箭隊隊長",
            "香港青少年射箭集訓隊成員",
          ],
          url: SITE_LINKS.realhitUrl,
          urlDisplay: "aicmlab-kslo.github.io/artemis-realhit",
          ctaLabel: "點擊進入 RealHit 線上應用",
          preview: {
            headerLabel: "RealHit · 即時練習模式",
            liveTag: "LIVE WEB APP",
            metricLabel: "有效箭數記錄",
            metricUnit: "支有效箭",
            jointsLabel: "關節範圍監測（3 個關節）",
            jointsStatus: "全部達標 · 計為有效箭",
            joints: [
              { name: "前手肩關節", angle: "92°", ok: true },
              { name: "拉弦肘關節", angle: "168°", ok: true },
              { name: "軀幹穩定軸", angle: "176°", ok: true },
            ],
            ruleCaption: "所有設定關節均符合範圍，才計為有效箭。",
          },
        },
      ],
      pipelineTitle: "籌備中的 2026 成員項目",
      pipelineSubtitle:
        "在「一人一成品」制度下，學會成員正進行構思評審與導師一對一開發跟進，成品完成測試後將陸續於此區上架。",
      upcomingSlots: [
        {
          code: "PROJECT // 02",
          batch: "Cohort 2026",
          title: "校園與生活痛點解難項目",
          description:
            "由學會成員主導開發，針對日常學習與校園場景的真實需要進行原型迭代與實測。",
          statusLabel: "開發跟進中",
          target: "目標展示：Maker Faire Shenzhen 2026",
        },
        {
          code: "PROJECT // 03",
          batch: "Cohort 2026",
          title: "人文關懷與社會議題應用",
          description:
            "結合生成式 AI 能力回應社區實際需要，現正進行產品方針確認與核心功能建置。",
          statusLabel: "原型測試中",
          target: "目標展示：Maker Faire Shenzhen 2026",
        },
        {
          code: "PROJECT // NEXT",
          batch: "One Member, One Product",
          title: "更多成員成品即將發布",
          description:
            "此展示位已為本學年其餘成員作品預留。每項成品通過測試與發布審核後，將附線上連結公開展示。",
          statusLabel: "預留展示位",
          target: "持續更新 · 敬請期待",
        },
      ],
      inquireText: "想交流合作、邀請展示或了解最新學生項目進度？",
      inquireCta: "電郵聯絡 AICMLAB",
    },
    footer: {
      schoolFull: "香港管理專業協會羅桂祥中學",
      description:
        "以生成式 AI 為核心協同工具，培育學生從科技用家成為具實戰經驗的產品創造者。",
      contactHeading: "官方聯絡",
      linksHeading: "快速導覽與連結",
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
      about: "About",
      philosophy: "Philosophy",
      projects: "Projects",
      contact: "Contact",
      schoolShort: "HKMA K. S. Lo College",
      launchProjects: "View Projects",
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
      ctaPrimary: "Explore Active Projects",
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
          value: "Info Day '26",
          label: "Product Showcase",
          sub: "GenAI Makers 2026 live launch completed",
        },
        {
          value: "Shenzhen '26",
          label: "Next Stage",
          sub: "Preparing for Maker Faire Shenzhen 2026",
        },
      ],
    },
    about: {
      eyebrow: "01 / ABOUT AICMLAB",
      heading: "A Student Tech Lab Run Like a Real Startup Studio",
      lead: "We go beyond syntax exercises by operating on a real product cadence—turning every student member into a problem finder, builder, and product owner.",
      heritageLabel: "Origin & Evolution",
      heritageText:
        "Founded in 2026 at HKMA K. S. Lo College as the successor to the Artemis Sports Tech Club, AICMLAB channels hands-on engineering heritage into generative AI co-development so students focus on real problems and shipping polished products.",
      schoolLabel: "Host Institution",
      schoolValue: "HKMA K. S. Lo College (香港管理專業協會羅桂祥中學)",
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
          period: "2026 Upcoming",
          title: "Maker Faire Shenzhen 2026",
          detail:
            "Preparing our 2026 cohort of student products to take our creations beyond campus onto an international maker stage.",
          status: "upcoming",
          statusLabel: "Preparing",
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
      eyebrow: "03 / ACTIVE PROJECTS",
      heading: "Shipped Products & Active Pipeline",
      subheading:
        "Click into any live project to try the real application directly. Additional 2026 cohort builds under our One-Member-One-Product program are actively in progress.",
      liveCountLabel: "1 Live · 2026 Cohort Building",
      flagshipBadge: "FLAGSHIP LAUNCH · LIVE NOW",
      developerLabel: "Project Leader / Developer",
      featuresLabel: "Key Capabilities",
      liveProjects: [
        {
          id: "artemis-realhit",
          code: "PROJECT // 01",
          name: "Artemis: RealHit — Effective Practice Tracker",
          subtitle: "Real-time archery form verification and effective arrow logger",
          category: "Sports Tech · AI Vision",
          statusLabel: "LIVE",
          summary:
            "In archery, what your body feels rarely matches your exact biomechanical form—high volume alone does not guarantee correct repetition. RealHit pairs instant camera replay with joint-range checks so athletes track every truly effective shot.",
          quote:
            "“RealHit strives to make every arrow count—ensuring no athlete's dedication ever goes to waste.”",
          features: [
            "Real-Time Camera Replay",
            "Effective Arrow Logging",
            "Joint-Angle Range Verification",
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
          preview: {
            headerLabel: "RealHit · Practice Session",
            liveTag: "LIVE WEB APP",
            metricLabel: "Effective Shots",
            metricUnit: "valid arrows",
            jointsLabel: "Joint Range Check (3 Joints)",
            jointsStatus: "All In Range · Valid Shot",
            joints: [
              { name: "Bow Shoulder", angle: "92°", ok: true },
              { name: "Draw Elbow", angle: "168°", ok: true },
              { name: "Torso Alignment", angle: "176°", ok: true },
            ],
            ruleCaption:
              "An arrow counts as effective only when all configured joints stay within target range.",
          },
        },
      ],
      pipelineTitle: "2026 Cohort Pipeline",
      pipelineSubtitle:
        "Under our One-Member-One-Product commitment, fellow members are actively iterating through mentorship reviews. New clickable launches will publish here upon completion.",
      upcomingSlots: [
        {
          code: "PROJECT // 02",
          batch: "Cohort 2026",
          title: "Campus & Everyday Utility Build",
          description:
            "Student-led application addressing practical school and daily workflow friction—currently in iterative build and teacher review.",
          statusLabel: "In Development",
          target: "Target: Maker Faire Shenzhen 2026",
        },
        {
          code: "PROJECT // 03",
          batch: "Cohort 2026",
          title: "Social Impact & Community Solution",
          description:
            "AI-assisted software designed with human-centered care for community needs—currently in prototyping and validation.",
          statusLabel: "Prototyping",
          target: "Target: Maker Faire Shenzhen 2026",
        },
        {
          code: "PROJECT // NEXT",
          batch: "One Member, One Product",
          title: "Upcoming Member Releases",
          description:
            "Reserved showcase slot for upcoming 2026 cohort projects. Each release will appear here with direct live links once shipped.",
          statusLabel: "Reserved Slot",
          target: "Shipping Throughout 2026",
        },
      ],
      inquireText:
        "Interested in collaborating, inviting our team to showcase, or following upcoming student launches?",
      inquireCta: "Email AICMLAB",
    },
    footer: {
      schoolFull: "HKMA K. S. Lo College",
      description:
        "Empowering students with generative AI to evolve from everyday tech users into hands-on product creators.",
      contactHeading: "Contact",
      linksHeading: "Navigation & Links",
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
