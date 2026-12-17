(() => {
  "use strict";

  /* ------------------------------------------------------------------ */
  /* constants                                                           */
  /* ------------------------------------------------------------------ */

  const STORAGE_KEY = "famnook-html-v1";
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
  const clamp = (value, min = 0, max = 100) => Math.min(max, Math.max(min, value));
  const pad = (value) => String(value).padStart(2, "0");
  const esc = (value) =>
    String(value).replace(/[&<>"']/g, (char) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    }[char]));

  const todayKey = (date = new Date()) =>
    `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;

  const yesterdayKey = () => {
    const date = new Date();
    date.setDate(date.getDate() - 1);
    return todayKey(date);
  };

  const hoursSince = (timestamp) => Math.max(0, (Date.now() - Number(timestamp || Date.now())) / 3600000);

  const PALETTES = {
    peach: { name: "蜜桃", body: "#f3b6a5", dark: "#df917d", light: "#ffe4d9", blush: "#ec9b8c" },
    mint: { name: "薄荷", body: "#a8d8c8", dark: "#79b8a3", light: "#e1f5ed", blush: "#83c9b2" },
    lavender: { name: "薰衣草", body: "#c9b8e8", dark: "#a58fcb", light: "#efe8fb", blush: "#b49bdd" },
    butter: { name: "奶油", body: "#f5d98a", dark: "#d6b85e", light: "#fff3cc", blush: "#e7c36b" },
    sky: { name: "天空", body: "#b8d8f0", dark: "#8fb8d6", light: "#e5f3fc", blush: "#9cc8e2" },
    clay: { name: "陶土", body: "#d8b8a0", dark: "#b89278", light: "#f4e4d8", blush: "#c99d82" },
  };

  const ANIMALS = {
    pig: { name: "小豬", emoji: "🐷" },
    cat: { name: "小貓", emoji: "🐱" },
    rabbit: { name: "小兔", emoji: "🐰" },
    bear: { name: "小熊", emoji: "🐻" },
    frog: { name: "小蛙", emoji: "🐸" },
    dino: { name: "小龍", emoji: "🦕" },
  };

  const PARTNER_ANIMAL = {
    pig: "bear",
    cat: "rabbit",
    rabbit: "cat",
    bear: "pig",
    frog: "dino",
    dino: "frog",
  };

  const PARTNER_COLOR = {
    peach: "mint",
    mint: "peach",
    lavender: "butter",
    butter: "lavender",
    sky: "clay",
    clay: "sky",
  };

  const WEATHERS = {
    sun: { emoji: "☀️", label: "晴天", line: "今天有光，慢慢來。" },
    cloud: { emoji: "⛅", label: "陰天", line: "灰灰地，也可以。" },
    rain: { emoji: "🌧️", label: "落雨", line: "想被安靜地陪住。" },
    storm: { emoji: "🌋", label: "火山", line: "今日唔好惹我，好嗎？" },
  };

  const TAGS = [
    { id: "battery", emoji: "🪫", label: "得返 1% 電" },
    { id: "overtime", emoji: "🔥", label: "爆肝中" },
    { id: "slump", emoji: "🫠", label: "頹 / 撻皮" },
    { id: "angry", emoji: "💢", label: "極度躁底" },
    { id: "grumpy", emoji: "😤", label: "忟忟憎憎" },
    { id: "space", emoji: "🤫", label: "咪搞我 / 靜靜地" },
    { id: "bubbletea", emoji: "🧋", label: "急需廢水" },
    { id: "hungry", emoji: "🍜", label: "餓到會咬人" },
    { id: "best", emoji: "🌟", label: "今日世一" },
    { id: "chill", emoji: "🍃", label: "佛系 / Chill" },
  ];

  const QUESTIONS = [
    {
      q: "十幾歲嘅時候，你最想父母明白你啲咩？",
      options: ["我想有自己的空間", "我想被信任", "我想被讚，而不是被比較"],
      partner: "我那時最想有人明白，我唔係唔乖，只係有時真係好累。",
    },
    {
      q: "大壓力的時候，你身體會點反應？",
      options: ["頭痛、肩頸硬", "想睡但睡不著", "胃痛或食唔落"],
      partner: "我會靜靜坐喺度，唔想講嘢。其實唔係嬲，只係個腦轉唔停。",
    },
    {
      q: "你收過最暖心嘅一句說話，係邊一句？",
      options: ["「你唔使咁叻，我都愛你」", "「辛苦晒，早啲休息」", "「我信你」"],
      partner: "有人同我講：「你唔使解釋，我知你盡力咗。」我到現在都記得。",
    },
    {
      q: "如果今晚可以食一餐飯，你最想同邊個食？",
      options: ["屋企人", "好久不見的朋友", "自己一個都可以"],
      partner: "想同屋企人食，但唔想一邊食一邊被問成績。",
    },
    {
      q: "你細個最鍾意嘅小食係咩？",
      options: ["雞蛋仔", "魚蛋", "砵仔糕"],
      partner: "我細個最鍾意放學買一串魚蛋，站在街邊食完才回家。",
    },
    {
      q: "你覺得屋企最舒服嘅角落係邊？",
      options: ["自己張床", "客廳梳化", "廚房 / 飯桌"],
      partner: "我鍾意廚房。煲緊湯嘅時候，好像甚麼都可以慢慢來。",
    },
    {
      q: "你最近有咩小事想分享，但未講出口？",
      options: ["工作上嘅小事", "學校 / 功課嘅事", "一個好普通但開心嘅瞬間"],
      partner: "今日見到日落好靚，想講，但返到屋企又覺得好似冇乜特別。",
    },
    {
      q: "你希望對方點樣關心你？",
      options: ["陪我坐一陣", "問我發生咩事", "唔問，只係遞杯水"],
      partner: "有時我只想有人坐喺旁邊，唔急住幫我解決。",
    },
    {
      q: "有冇一句說話，你一直想同家人講但講唔出口？",
      options: ["多謝你", "對唔住", "其實我好想你陪我"],
      partner: "我想講：「我知道你哋緊張我，但有時你哋嘅緊張，會令我更驚。」",
    },
    {
      q: "如果可以有一個「家庭小規定」，你會想係咩？",
      options: ["食飯唔講成績", "嬲緊都可以講「我需要靜一靜」", "每日講一件小事"],
      partner: "我想試下食飯時唔講成績，只講今日遇到嘅一件小事。",
    },
    {
      q: "你覺得「被理解」係咩感覺？",
      options: ["唔使解釋都明", "講錯咗都有人接住", "有人記得我講過嘅小事"],
      partner: "被理解，係我講到一半，對方已經點頭，唔急住話「你都係咁」。",
    },
    {
      q: "如果今日可以重來一次，你想改邊一樣？",
      options: ["早啲休息", "講少一句嬲嘅說話", "主動攬一下對方"],
      partner: "我想少講一句「你唔明㗎」，因為講完之後，大家都不敢再講。",
    },
  ];

  const TASKS = [
    { id: "thanks", icon: "💬", title: "同家人講句「辛苦晒」", desc: "唔用長篇大論，一句就好。", reward: 50 },
    { id: "bowl", icon: "🍽️", title: "幫手洗一隻碗", desc: "洗完碗，順便講聲「我洗咗」。", reward: 80 },
    { id: "slang", icon: "🗣️", title: "一齊答 3 條潮語", desc: "去「更多 → 潮語測驗」，答完一齊笑。", reward: 100 },
    { id: "water", icon: "🥛", title: "為對方倒一杯水", desc: "放低杯，唔使講道理。", reward: 40 },
  ];

  const SHOP_ITEMS = [
    { id: "food", section: "食物", name: "小飼料", desc: "餵飽寵物，讓牠開心一點。", price: 20, icon: "🥣", type: "food", minLevel: 1 },
    { id: "candy", section: "食物", name: "一粒糖", desc: "送給家人，甜一甜。", price: 15, icon: "🍬", type: "candy", minLevel: 1 },
    { id: "rug", section: "屋企", name: "小毛毯", desc: "客廳多一點柔軟。", price: 80, icon: "🧶", type: "decor", once: true, minLevel: 2 },
    { id: "plant", section: "屋企", name: "小盆栽", desc: "角落多一點呼吸。", price: 60, icon: "🪴", type: "decor", once: true, minLevel: 2 },
    { id: "glasses", section: "造型", name: "像素眼鏡", desc: "給寵物戴一副呆呆眼鏡。", price: 100, icon: "👓", type: "accessory", once: true, minLevel: 3 },
    { id: "ticket", section: "造型", name: "改造券", desc: "重新選擇你的小動物或顏色。", price: 200, icon: "🎟️", type: "ticket", minLevel: 4 },
  ];

  const DICTIONARY = [
    { word: "世一", tag: "讚美", meaning: "「世界第一」的縮寫，通常是誇張地讚美對方。" },
    { word: "好 Kam", tag: "感覺", meaning: "形容有點尷尬、奇怪，但未必是惡意。" },
    { word: "MM7", tag: "潮語", meaning: "「唔知」的諧音，廣東話打字時常用。" },
    { word: "廢水", tag: "日常", meaning: "珍珠奶茶、甜飲之類的「快樂水」。" },
    { word: "爆肝", tag: "狀態", meaning: "熬夜、太忙、太累，像肝臟要爆開。" },
    { word: "撻皮", tag: "狀態", meaning: "整個人軟下來，甚麼都不想做。" },
    { word: "佛系", tag: "態度", meaning: "不強求、順其自然，有時是保護自己。" },
    { word: "上頭", tag: "感覺", meaning: "突然很投入、很激動，通常指喜歡某人或某事。" },
    { word: "破防", tag: "情緒", meaning: "被一句話或一件事觸動，防備心突然塌下。" },
    { word: "笑死", tag: "反應", meaning: "不是真的死亡，而是覺得很好笑。" },
  ];

  const QUIZ = [
    {
      q: "「世一」係咩意思？",
      options: ["世界第一，常用嚟讚人", "世界末日", "一代宗師"],
      answer: 0,
      explain: "「世一」= 世界第一，通常是誇張地讚美。",
    },
    {
      q: "「MM7」點解？",
      options: ["好開心", "唔知", "慢慢嚟"],
      answer: 1,
      explain: "MM7 是「唔知」的諧音，打字時很常用。",
    },
    {
      q: "「廢水」通常指咩？",
      options: ["珍珠奶茶之類的甜飲", "洗菜水", "海水"],
      answer: 0,
      explain: "廢水是「快樂水」的可愛講法，通常指珍珠奶茶。",
    },
    {
      q: "「破防」係咩狀態？",
      options: ["防守成功", "被觸動，防備心塌下", "遊戲輸了"],
      answer: 1,
      explain: "破防指被一句話或一件事觸動，情緒突然湧上來。",
    },
    {
      q: "「佛系」通常係咩態度？",
      options: ["不強求，順其自然", "很生氣", "很積極"],
      answer: 0,
      explain: "佛系是不強求、順其自然，有時也是一種自我保護。",
    },
  ];

  const PARTNER_REPLIES = [
    "多謝你粒糖。今日有啲累，但收到會開心。",
    "糖我收下啦。你都要記得食飯。",
    "有心。其實我唔係想嬲你，只係唔知點講。",
    "收到。等我慢慢消化下，好嗎？",
  ];

  const CONFETTI_COLORS = ["#f3b6a5", "#a8d8c8", "#c9b8e8", "#f5d98a", "#b8d8f0"];

  /* ------------------------------------------------------------------ */
  /* tiny svg helpers                                                    */
  /* ------------------------------------------------------------------ */

  function logoSVG() {
    return `
      <svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="7" y="24" width="50" height="33" rx="13" fill="#f3b6a5"/>
        <path d="M13 27 L32 10 L51 27" fill="none" stroke="#4b4038" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="24" cy="40" r="3" fill="#4b4038"/>
        <circle cx="40" cy="40" r="3" fill="#4b4038"/>
        <path d="M26 48 Q32 53 38 48" fill="none" stroke="#4b4038" stroke-width="2.6" stroke-linecap="round"/>
        <path d="M32 31 C32 27 38 27 38 31 C38 35 32 38 32 38 C32 38 26 35 26 31 C26 27 32 27 32 31Z" fill="#fffdf8" opacity=".9"/>
      </svg>`;
  }

  function animalSVG(animal, colorKey = "peach", options = {}) {
    const p = PALETTES[colorKey] || PALETTES.peach;
    const eye = "#4b4038";
    const white = "#fffdf8";
    const blush = p.blush;
    const accessory =
      options.accessory === "glasses"
        ? `<g fill="none" stroke="${eye}" stroke-width="2.1" opacity=".9">
             <circle cx="39" cy="40" r="7.4"/><circle cx="61" cy="40" r="7.4"/><path d="M46.4 40h7.2"/>
           </g>`
        : "";

    const eyes = `
      <circle cx="39" cy="40" r="3.2" fill="${eye}"/>
      <circle cx="61" cy="40" r="3.2" fill="${eye}"/>
      <circle cx="40" cy="39" r="1.1" fill="${white}"/>
      <circle cx="62" cy="39" r="1.1" fill="${white}"/>
      <ellipse cx="30" cy="47" rx="4.5" ry="2.6" fill="${blush}" opacity=".65"/>
      <ellipse cx="70" cy="47" rx="4.5" ry="2.6" fill="${blush}" opacity=".65"/>`;

    const body = `
      <ellipse cx="50" cy="70" rx="24" ry="20" fill="${p.body}"/>
      <ellipse cx="50" cy="78" rx="17" ry="11" fill="${p.light}" opacity=".72"/>
      <ellipse cx="36" cy="88" rx="8.5" ry="5" fill="${p.dark}"/>
      <ellipse cx="64" cy="88" rx="8.5" ry="5" fill="${p.dark}"/>
      <ellipse cx="26" cy="68" rx="6.5" ry="9.5" fill="${p.body}" transform="rotate(-18 26 68)"/>
      <ellipse cx="74" cy="68" rx="6.5" ry="9.5" fill="${p.body}" transform="rotate(18 74 68)"/>`;

    const mouth = `<path d="M45 51 Q50 55 55 51" fill="none" stroke="${eye}" stroke-width="2" stroke-linecap="round"/>`;

    let ears = "";
    let head = `<ellipse cx="50" cy="41" rx="27" ry="24" fill="${p.body}"/>
      <ellipse cx="50" cy="47" rx="18" ry="14" fill="${p.light}" opacity=".62"/>`;
    let extra = "";

    if (animal === "pig") {
      ears = `
        <ellipse cx="27" cy="23" rx="10" ry="12" fill="${p.body}" transform="rotate(-28 27 23)"/>
        <ellipse cx="27" cy="24" rx="5" ry="7" fill="${p.dark}" opacity=".45" transform="rotate(-28 27 24)"/>
        <ellipse cx="73" cy="23" rx="10" ry="12" fill="${p.body}" transform="rotate(28 73 23)"/>
        <ellipse cx="73" cy="24" rx="5" ry="7" fill="${p.dark}" opacity=".45" transform="rotate(28 73 24)"/>`;
      extra = `
        <ellipse cx="50" cy="50" rx="10" ry="7" fill="${p.dark}"/>
        <circle cx="46" cy="50" r="1.6" fill="${p.light}"/>
        <circle cx="54" cy="50" r="1.6" fill="${p.light}"/>
        <path d="M74 72 Q86 69 83 57" fill="none" stroke="${p.dark}" stroke-width="3" stroke-linecap="round"/>`;
    } else if (animal === "cat") {
      ears = `
        <path d="M29 25 L24 8 L42 18 Z" fill="${p.body}" stroke="${p.dark}" stroke-width="1.6" stroke-linejoin="round"/>
        <path d="M30 23 L27 13 L38 19 Z" fill="${p.light}" opacity=".7"/>
        <path d="M71 25 L76 8 L58 18 Z" fill="${p.body}" stroke="${p.dark}" stroke-width="1.6" stroke-linejoin="round"/>
        <path d="M70 23 L73 13 L62 19 Z" fill="${p.light}" opacity=".7"/>`;
      extra = `
        <path d="M50 47 l4 3 -4 3 -4 -3 Z" fill="${p.dark}"/>
        <path d="M37 49 L27 46 M37 53 L26 54 M63 49 L73 46 M63 53 L74 54" stroke="${eye}" stroke-width="1.2" stroke-linecap="round" opacity=".55"/>
        <path d="M77 72 Q92 70 86 54" fill="none" stroke="${p.body}" stroke-width="8" stroke-linecap="round"/>`;
    } else if (animal === "rabbit") {
      ears = `
        <ellipse cx="35" cy="14" rx="7" ry="18" fill="${p.body}" transform="rotate(-8 35 14)"/>
        <ellipse cx="35" cy="14" rx="3.2" ry="13" fill="${p.light}" transform="rotate(-8 35 14)"/>
        <ellipse cx="65" cy="14" rx="7" ry="18" fill="${p.body}" transform="rotate(8 65 14)"/>
        <ellipse cx="65" cy="14" rx="3.2" ry="13" fill="${p.light}" transform="rotate(8 65 14)"/>`;
      extra = `
        <path d="M50 47 l3 2 -3 2 -3 -2 Z" fill="${p.dark}"/>
        <path d="M46 53 Q50 56 54 53" fill="none" stroke="${eye}" stroke-width="1.8" stroke-linecap="round"/>
        <rect x="47" y="55" width="6" height="5" rx="1.5" fill="${white}" stroke="${eye}" stroke-width=".8"/>`;
    } else if (animal === "bear") {
      ears = `
        <circle cx="28" cy="23" r="10" fill="${p.body}"/>
        <circle cx="28" cy="23" r="5.5" fill="${p.light}" opacity=".75"/>
        <circle cx="72" cy="23" r="10" fill="${p.body}"/>
        <circle cx="72" cy="23" r="5.5" fill="${p.light}" opacity=".75"/>`;
      extra = `
        <ellipse cx="50" cy="50" rx="12" ry="9" fill="${p.light}" opacity=".85"/>
        <ellipse cx="50" cy="47" rx="5" ry="3.8" fill="${p.dark}"/>
        <path d="M50 51 v3 M46 55 Q50 57 54 55" fill="none" stroke="${eye}" stroke-width="1.6" stroke-linecap="round"/>`;
    } else if (animal === "frog") {
      head = `
        <ellipse cx="50" cy="42" rx="29" ry="21" fill="${p.body}"/>
        <ellipse cx="50" cy="49" rx="19" ry="11" fill="${p.light}" opacity=".7"/>`;
      ears = `
        <circle cx="33" cy="26" r="9" fill="${p.body}"/>
        <circle cx="67" cy="26" r="9" fill="${p.body}"/>`;
      extra = `
        <circle cx="33" cy="26" r="6" fill="${white}"/>
        <circle cx="67" cy="26" r="6" fill="${white}"/>
        <circle cx="34" cy="27" r="3" fill="${eye}"/>
        <circle cx="66" cy="27" r="3" fill="${eye}"/>
        <circle cx="35" cy="26" r="1" fill="${white}"/>
        <circle cx="67" cy="26" r="1" fill="${white}"/>
        <path d="M38 50 Q50 59 62 50" fill="none" stroke="${eye}" stroke-width="2.2" stroke-linecap="round"/>
        <ellipse cx="50" cy="75" rx="16" ry="10" fill="${p.light}" opacity=".75"/>`;
    } else if (animal === "dino") {
      ears = `
        <path d="M30 25 l-4 -9 9 4 Z" fill="${p.dark}"/>
        <path d="M42 18 l-1 -10 7 7 Z" fill="${p.dark}"/>
        <path d="M56 18 l2 -10 5 8 Z" fill="${p.dark}"/>
        <path d="M68 25 l8 -5 -3 9 Z" fill="${p.dark}"/>`;
      extra = `
        <path d="M77 73 Q94 69 88 54" fill="none" stroke="${p.body}" stroke-width="9" stroke-linecap="round"/>
        <path d="M84 66 l7 -3 -1 8 Z" fill="${p.dark}"/>
        <ellipse cx="50" cy="76" rx="15" ry="10" fill="${p.light}" opacity=".8"/>
        <circle cx="45" cy="50" r="1.4" fill="${p.dark}"/>
        <circle cx="55" cy="50" r="1.4" fill="${p.dark}"/>`;
    }

    return `
      <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        ${ears}
        ${body}
        ${head}
        ${eyes}
        ${extra}
        ${animal === "frog" || animal === "dino" ? "" : mouth}
        ${accessory}
      </svg>`;
  }

  /* ------------------------------------------------------------------ */
  /* state                                                               */
  /* ------------------------------------------------------------------ */

  function defaultState() {
    const now = Date.now();
    return {
      version: 1,
      createdAt: now,
      onboarded: false,
      user: { name: "", role: "child", animal: "rabbit", color: "peach" },
      partner: { name: "家人", animal: "bear", color: "mint", mood: null, moodTag: null },
      coins: 120,
      intimacy: 0,
      streak: 0,
      lastLogin: null,
      mood: null,
      pet: {
        name: "Mochi",
        animal: "cat",
        color: "butter",
        hunger: 100,
        clean: 100,
        lastFed: now,
        lastClean: now,
        alive: true,
        deathAt: null,
        coffinGone: false,
        accessory: null,
      },
      inventory: { food: 3, candy: 1, tickets: 0, items: [] },
      blindbox: { history: [], current: null },
      tasks: { date: null, done: [], photos: {}, wishes: [] },
      memories: [],
      quiz: { lastDate: null, best: 0 },
      settings: { sound: true },
    };
  }

  function mergeState(saved) {
    const base = defaultState();
    if (!saved || typeof saved !== "object") return base;
    return {
      ...base,
      ...saved,
      user: { ...base.user, ...(saved.user || {}) },
      partner: { ...base.partner, ...(saved.partner || {}) },
      pet: { ...base.pet, ...(saved.pet || {}) },
      inventory: { ...base.inventory, ...(saved.inventory || {}) },
      blindbox: { ...base.blindbox, ...(saved.blindbox || {}) },
      tasks: { ...base.tasks, ...(saved.tasks || {}) },
      quiz: { ...base.quiz, ...(saved.quiz || {}) },
      settings: { ...base.settings, ...(saved.settings || {}) },
    };
  }

  let state = defaultState();
  let moodDraft = { weather: null, tag: null };
  let onboarding = { animal: "rabbit", color: "peach", role: "child" };
  let editDraft = null;
  let quizIndex = 0;
  let quizAnswered = false;
  let toastTimer = null;
  let audioContext = null;
  let activeScreen = "home";

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      state = mergeState(raw ? JSON.parse(raw) : null);
    } catch (error) {
      state = defaultState();
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (error) {
      showToast("儲存空間滿了，請刪除一些舊相片。");
    }
  }

  function level() {
    return Math.floor(state.intimacy / 100) + 1;
  }

  function levelProgress() {
    return state.intimacy % 100;
  }

  function hasItem(id) {
    return state.inventory.items.includes(id);
  }

  function moodOf(id) {
    return TAGS.find((tag) => tag.id === id) || TAGS[0];
  }

  /* ------------------------------------------------------------------ */
  /* sound / feedback                                                    */
  /* ------------------------------------------------------------------ */

  function tone(frequency = 440, duration = 0.08, type = "sine", volume = 0.025) {
    if (!state.settings.sound) return;
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      if (!audioContext) audioContext = new AudioCtx();
      if (audioContext.state === "suspended") audioContext.resume();
      const oscillator = audioContext.createOscillator();
      const gain = audioContext.createGain();
      oscillator.type = type;
      oscillator.frequency.value = frequency;
      gain.gain.setValueAtTime(volume, audioContext.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + duration);
      oscillator.connect(gain);
      gain.connect(audioContext.destination);
      oscillator.start();
      oscillator.stop(audioContext.currentTime + duration);
    } catch (error) {
      /* sound is optional */
    }
  }

  function chirp() {
    tone(520, 0.07, "sine");
    setTimeout(() => tone(680, 0.07, "sine"), 70);
  }

  function coinSound() {
    tone(780, 0.07, "triangle");
    setTimeout(() => tone(1040, 0.09, "triangle"), 65);
  }

  function showToast(message) {
    const toast = $("#toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2400);
  }

  function confetti(count = 18) {
    const layer = $("#confettiLayer");
    if (!layer) return;
    for (let index = 0; index < count; index += 1) {
      const piece = document.createElement("span");
      piece.className = "confetti";
      piece.style.left = `${12 + Math.random() * 76}%`;
      piece.style.top = `${30 + Math.random() * 20}%`;
      piece.style.background = CONFETTI_COLORS[index % CONFETTI_COLORS.length];
      piece.style.animationDelay = `${Math.random() * 0.16}s`;
      piece.style.transform = `rotate(${Math.random() * 180}deg)`;
      layer.appendChild(piece);
      setTimeout(() => piece.remove(), 1100);
    }
  }

  function floatText(text, x, y) {
    const node = document.createElement("div");
    node.className = "float-text";
    node.textContent = text;
    node.style.left = `${x}px`;
    node.style.top = `${y}px`;
    document.body.appendChild(node);
    setTimeout(() => node.remove(), 1200);
  }

  function floatFromPet(text) {
    const pet = $("#petWrap");
    if (!pet) return;
    const rect = pet.getBoundingClientRect();
    floatText(text, rect.left + rect.width / 2, rect.top + 8);
  }

  function floatingNote(text) {
    const node = document.createElement("div");
    node.className = "floating-note";
    node.textContent = text;
    document.body.appendChild(node);
    setTimeout(() => node.remove(), 3400);
  }

  /* ------------------------------------------------------------------ */
  /* onboarding                                                          */
  /* ------------------------------------------------------------------ */

  function renderOnboarding() {
    $("#onboardLogo").innerHTML = logoSVG();

    const animalGrid = $("#animalGrid");
    animalGrid.innerHTML = Object.entries(ANIMALS)
      .map(
        ([id, animal]) => `
          <button type="button" class="animal-btn ${onboarding.animal === id ? "selected" : ""}"
            data-action="select-animal" data-value="${id}" aria-label="${animal.name}">
            ${animalSVG(id, onboarding.color)}
            <span>${animal.name}</span>
          </button>`,
      )
      .join("");

    const paletteRow = $("#paletteRow");
    paletteRow.innerHTML = Object.entries(PALETTES)
      .map(
        ([id, palette]) => `
          <button type="button" class="swatch ${onboarding.color === id ? "selected" : ""}"
            data-action="select-color" data-value="${id}" aria-label="${palette.name}"
            style="background:${palette.body}"></button>`,
      )
      .join("");

    $$("#roleRow .choice-chip").forEach((button) => {
      button.classList.toggle("active", button.dataset.role === onboarding.role);
    });
  }

  function showOnboarding() {
    const overlay = $("#onboarding");
    overlay.classList.add("show");
    overlay.setAttribute("aria-hidden", "false");
    renderOnboarding();
  }

  function hideOnboarding() {
    const overlay = $("#onboarding");
    overlay.classList.remove("show");
    overlay.setAttribute("aria-hidden", "true");
  }

  function startGame() {
    const name = $("#onboardName").value.trim();
    const partnerName = $("#onboardPartner").value.trim();
    if (!name) {
      showToast("先寫低你嘅名字，好嗎？");
      $("#onboardName").focus();
      return;
    }

    state.user.name = name.slice(0, 12);
    state.user.role = onboarding.role;
    state.user.animal = onboarding.animal;
    state.user.color = onboarding.color;
    state.partner.name = (partnerName || "家人").slice(0, 12);
    state.partner.animal = PARTNER_ANIMAL[onboarding.animal] || "bear";
    state.partner.color = PARTNER_COLOR[onboarding.color] || "mint";
    state.pet.animal = state.user.animal === "cat" ? "rabbit" : "cat";
    state.pet.color = state.user.color === "butter" ? "mint" : "butter";
    state.onboarded = true;
    state.lastLogin = null;
    saveState();
    hideOnboarding();
    applyDaily(true);
    renderAll();
    showToast(`歡迎返屋企，${state.user.name}。`);
    chirp();
  }

  /* ------------------------------------------------------------------ */
  /* daily / time                                                        */
  /* ------------------------------------------------------------------ */

  function applyDaily(showStreakModal = false) {
    const today = todayKey();
    if (!state.onboarded) return false;
    if (state.lastLogin === today) {
      ensureBlindbox();
      return false;
    }

    const wasYesterday = state.lastLogin === yesterdayKey();
    state.streak = wasYesterday ? Math.max(1, state.streak + 1) : 1;
    state.lastLogin = today;
    const reward = 20 + Math.min(state.streak, 7) * 5;
    state.coins += reward;
    state.mood = null;
    state.partner.mood = null;
    state.partner.moodTag = null;
    moodDraft = { weather: null, tag: null };
    state.blindbox.current = null;
    if (state.tasks.date !== today) {
      state.tasks = {
        date: today,
        done: [],
        photos: {},
        wishes: state.tasks.wishes || [],
      };
    }
    if (state.streak >= 7 && !hasItem("glasses")) {
      state.inventory.items.push("glasses");
      showToast("連續 7 天，解鎖「像素眼鏡」。");
    }
    saveState();
    ensureBlindbox();
    if (showStreakModal) {
      setTimeout(() => showStreak(), 420);
    }
    return true;
  }

  function ensureBlindbox() {
    if (!state.blindbox.current) {
      const date = new Date();
      const start = new Date(date.getFullYear(), 0, 0);
      const day = Math.floor((date - start) / 86400000);
      const index = day % QUESTIONS.length;
      state.blindbox.current = {
        id: index,
        date: todayKey(),
        myAnswer: null,
        partnerAnswer: null,
        revealed: false,
      };
    }
    saveState();
  }

  function applyTime() {
    const pet = state.pet;
    if (!pet.alive) return;
    const fedHours = hoursSince(pet.lastFed);
    const cleanHours = hoursSince(pet.lastClean);
    pet.hunger = clamp(Math.round(100 - fedHours * 3.8));
    pet.clean = clamp(Math.round(100 - cleanHours * 4.6));
    pet.poop = pet.clean < 58;
    if (fedHours >= 24 && cleanHours >= 24) {
      pet.alive = false;
      pet.deathAt = Date.now();
      pet.hunger = 0;
      pet.clean = 0;
      pet.poop = false;
      saveState();
      showToast(`${pet.name} 已經安靜咁離開咗。點一下棺材，寫低一句。`);
    }
  }

  function showStreak() {
    if (!state.onboarded) return;
    $("#toast").classList.remove("show");
    const reward = 20 + Math.min(state.streak, 7) * 5;
    const days = Array.from({ length: 7 }, (_, index) => {
      const day = index + 1;
      const filled = day <= Math.min(state.streak, 7);
      return `<div class="streak-day ${filled ? "filled" : ""}">
        <span>${filled ? "✓" : day}</span>
        <small>Day ${day}</small>
      </div>`;
    }).join("");

    openSheet(
      "每日蓋章",
      `<div class="streak-card">
        <p class="streak-lead">連續登入，讓這個小角落慢慢長大。</p>
        <div class="streak-grid">${days}</div>
        <div class="streak-reward"><span class="coin-dot">●</span> 今日 +${reward} 金幣</div>
        <p class="tiny-note">第 7 天會解鎖「像素眼鏡」。明天再見。</p>
        <button class="primary-btn full-btn" type="button" data-action="close-sheet">收下</button>
      </div>`,
    );
    coinSound();
  }

  /* ------------------------------------------------------------------ */
  /* rendering: hud / home                                               */
  /* ------------------------------------------------------------------ */

  function renderAll() {
    renderHUD();
    renderHome();
    renderBlindbox();
    renderTasks();
    renderShop();
  }

  function renderHUD() {
    const userAvatar = animalSVG(state.user.animal, state.user.color);
    const partnerAvatar = animalSVG(state.partner.animal, state.partner.color);
    $("#hudPeople").innerHTML = `
      <div class="hud-avatar-stack">
        <span class="hud-avatar" title="${esc(state.user.name || "你")}">${userAvatar}</span>
        <span class="hud-avatar" title="${esc(state.partner.name || "家人")}">${partnerAvatar}</span>
      </div>
      <div class="hud-level">
        <div class="hud-level-top"><span>Lv.${level()}</span><small>親密度</small></div>
        <div class="level-track"><i style="width:${levelProgress()}%"></i></div>
      </div>`;

    const mood = state.mood ? WEATHERS[state.mood.weather] : null;
    $("#hudMood").innerHTML = mood
      ? `<span class="mood-emoji">${mood.emoji}</span><span>${mood.label}</span>`
      : `<span class="mood-emoji">🌤️</span><span>未填心情</span>`;

    $("#hudCoins").textContent = state.coins;
    $("#shopCoins").textContent = state.coins;
  }

  function renderHome() {
    renderHUD();
    $("#roomUser").innerHTML = animalSVG(state.user.animal, state.user.color);
    $("#roomPartner").innerHTML = animalSVG(state.partner.animal, state.partner.color);

    const pet = state.pet;
    $("#petSvg").innerHTML = animalSVG(pet.animal, pet.color, { accessory: pet.accessory });
    $("#petWrap").classList.toggle("dead", !pet.alive);
    $("#foodCount").textContent = state.inventory.food;
    $("#foodChip").classList.toggle("empty", state.inventory.food <= 0 || !pet.alive);

    $("#poop").classList.toggle("show", pet.alive && pet.poop);
    $("#coffin").classList.toggle("show", !pet.alive && !pet.coffinGone);

    if (!pet.alive) {
      $("#petBubble").innerHTML = `<span class="bubble-title">${esc(pet.name)}</span>去咗一個安靜嘅地方。`;
      $("#petBubble").classList.remove("locked");
    } else if (pet.hunger < 30) {
      $("#petBubble").innerHTML = `<span class="bubble-title">${esc(pet.name)}</span>肚餓… 想食少少嘢。`;
      $("#petBubble").classList.remove("locked");
    } else if (pet.clean < 50) {
      $("#petBubble").innerHTML = `<span class="bubble-title">${esc(pet.name)}</span>地板有啲亂，想乾淨。`;
      $("#petBubble").classList.remove("locked");
    } else {
      $("#petBubble").innerHTML = `<span class="bubble-title">${esc(pet.name)}</span>今日都想同你玩。`;
      $("#petBubble").classList.remove("locked");
    }

    if (!state.mood) {
      $("#partnerBubble").innerHTML = `<span class="bubble-title">${esc(state.partner.name)}</span>先填你嘅心情，才看到我。`;
      $("#partnerBubble").classList.add("locked");
    } else {
      if (!state.partner.mood) {
        state.partner.mood = randomWeather();
        state.partner.moodTag = randomTag();
        saveState();
      }
      const weather = WEATHERS[state.partner.mood];
      const tag = moodOf(state.partner.moodTag);
      $("#partnerBubble").innerHTML = `<span class="bubble-title">${esc(state.partner.name)}</span>${weather.emoji} ${tag.emoji} ${tag.label}`;
      $("#partnerBubble").classList.remove("locked");
    }

    $("#roomPlant").style.display = hasItem("plant") ? "block" : "none";
    $("#roomRug").style.background = hasItem("rug")
      ? "rgba(201, 184, 232, 0.62)"
      : "rgba(201, 184, 232, 0.38)";

    renderMoodCard();
    renderMiniStats();
  }

  function randomWeather() {
    const keys = Object.keys(WEATHERS);
    return keys[Math.floor(Math.random() * keys.length)];
  }

  function randomTag() {
    return TAGS[Math.floor(Math.random() * TAGS.length)].id;
  }

  function renderMoodCard() {
    const card = $("#moodCard");
    if (!state.mood) {
      const weatherButtons = Object.entries(WEATHERS)
        .map(
          ([id, weather]) => `
            <button type="button" class="weather-btn ${moodDraft.weather === id ? "selected" : ""}"
              data-action="pick-weather" data-value="${id}">
              <span class="weather-emoji">${weather.emoji}</span>
              <span>${weather.label}</span>
            </button>`,
        )
        .join("");
      const tagButtons = TAGS.map(
        (tag) => `
          <button type="button" class="tag-btn ${moodDraft.tag === tag.id ? "selected" : ""}"
            data-action="pick-tag" data-value="${tag.id}">${tag.emoji} ${tag.label}</button>`,
      ).join("");

      card.innerHTML = `
        <div class="card mood-card">
          <div class="card-head">
            <div class="card-title"><span class="dot"></span>今日心情</div>
            <span class="card-sub">先照顧自己</span>
          </div>
          <div class="mood-empty">
            <p>揀一個今日的天氣，再揀一句最像你的狀態。對方要等你填完，才看到你的泡泡。</p>
            <div class="weather-row">${weatherButtons}</div>
            <div class="tag-grid">${tagButtons}</div>
            <div class="mood-actions">
              <button class="primary-btn" type="button" data-action="save-mood">記錄今日心情</button>
            </div>
          </div>
        </div>`;
      return;
    }

    const weather = WEATHERS[state.mood.weather];
    const tag = moodOf(state.mood.tag);
    const partnerWeather = state.partner.mood ? WEATHERS[state.partner.mood] : null;
    const partnerTag = state.partner.moodTag ? moodOf(state.partner.moodTag) : null;
    card.innerHTML = `
      <div class="card mood-card">
        <div class="card-head">
          <div class="card-title"><span class="dot"></span>今日心情</div>
          <span class="card-sub">已解鎖對方</span>
        </div>
        <div class="mood-result">
          <div class="mood-person">
            <div class="mood-face">${weather.emoji}</div>
            <div class="mood-copy"><b>你 · ${weather.label}</b><span>${tag.emoji} ${tag.label}</span></div>
          </div>
          <div class="mood-person">
            <div class="mood-face">${partnerWeather ? partnerWeather.emoji : "🌫️"}</div>
            <div class="mood-copy"><b>${esc(state.partner.name)} · ${partnerWeather ? partnerWeather.label : "未知"}</b><span>${partnerTag ? `${partnerTag.emoji} ${partnerTag.label}` : "等對方填"}</span></div>
            <button class="mini-action" type="button" data-action="send-candy" ${state.inventory.candy <= 0 ? "disabled" : ""}>俾粒糖</button>
          </div>
        </div>
      </div>`;
  }

  function renderMiniStats() {
    const pet = state.pet;
    $("#miniStats").innerHTML = `
      <div class="mini-card">
        <div class="mini-head"><span>${esc(pet.name)}</span><span>${pet.alive ? "陪住你" : "已離開"}</span></div>
        <div class="stat-line"><label>飽足</label><div class="stat-bar hunger"><i style="width:${pet.hunger}%"></i></div></div>
        <div class="stat-line"><label>清潔</label><div class="stat-bar clean"><i style="width:${pet.clean}%"></i></div></div>
        <div class="streak-pill">🔥 連續 ${state.streak} 天</div>
      </div>
      <div class="mini-card">
        <div class="mini-head"><span>我哋</span><span>Lv.${level()}</span></div>
        <div class="stat-line"><label>親密度</label><div class="stat-bar hunger"><i style="width:${levelProgress()}%"></i></div></div>
        <div class="stat-line"><label>今日任務</label><div class="stat-bar clean"><i style="width:${Math.min(100, (state.tasks.done.length / TASKS.length) * 100)}%"></i></div></div>
        <div class="streak-pill">🪙 ${state.coins}</div>
      </div>`;
  }

  /* ------------------------------------------------------------------ */
  /* pet actions                                                         */
  /* ------------------------------------------------------------------ */

  function feedPet() {
    const pet = state.pet;
    if (!pet.alive) {
      showToast("牠已經離開了，去回憶牆看看牠吧。");
      return;
    }
    if (state.inventory.food <= 0) {
      showToast("飼料用完了，去商城買一包吧。");
      return;
    }
    state.inventory.food -= 1;
    pet.hunger = 100;
    pet.lastFed = Date.now();
    pet.poop = pet.clean < 58;
    state.intimacy += 3;
    saveState();
    renderHome();
    floatFromPet("+ 飽足");
    chirp();
    showToast(`${pet.name} 食得好開心。`);
  }

  function cleanPoop() {
    const pet = state.pet;
    if (!pet.alive || !pet.poop) return;
    pet.clean = 100;
    pet.lastClean = Date.now();
    pet.poop = false;
    state.coins += 5;
    state.intimacy += 1;
    saveState();
    renderHome();
    floatFromPet("+5 金幣");
    coinSound();
    showToast("地板乾淨了，+5 金幣。");
  }

  function openPetSheet() {
    const pet = state.pet;
    const status = !pet.alive
      ? "牠已經安靜咁離開咗。"
      : pet.hunger < 30
        ? "肚餓，想食少少嘢。"
        : pet.clean < 50
          ? "想要一個乾淨的角落。"
          : "今日心情不錯，想同你玩。";

    openSheet(
      pet.name,
      `<div class="pet-sheet">
        <div class="pet-sheet-art">${animalSVG(pet.animal, pet.color, { accessory: pet.accessory })}</div>
        <p class="pet-sheet-status">${status}</p>
        <div class="stat-line"><label>飽足</label><div class="stat-bar hunger"><i style="width:${pet.hunger}%"></i></div></div>
        <div class="stat-line"><label>清潔</label><div class="stat-bar clean"><i style="width:${pet.clean}%"></i></div></div>
        <div class="pet-sheet-actions">
          <button class="primary-btn" type="button" data-action="feed" ${!pet.alive || state.inventory.food <= 0 ? "disabled" : ""}>餵飼料（${state.inventory.food}）</button>
          <button class="soft-btn" type="button" data-action="clean" ${!pet.alive || !pet.poop ? "disabled" : ""}>清理地板</button>
        </div>
        <p class="tiny-note">至少 24 小時沒有餵食，又沒有清理，牠才會離開。牠需要你，但不用時時刻刻。</p>
      </div>`,
    );
  }

  /* ------------------------------------------------------------------ */
  /* blind box                                                           */
  /* ------------------------------------------------------------------ */

  function renderBlindbox() {
    ensureBlindbox();
    const current = state.blindbox.current;
    const question = QUESTIONS[current.id];
    const body = $("#blindboxBody");
    if (!body) return;

    let main = "";
    if (current.myAnswer === null) {
      main = `
        <div class="question-card">
          <div class="question-top">
            <span class="question-number">TODAY · ${String(current.id + 1).padStart(2, "0")}</span>
            <span class="question-number">先答自己</span>
          </div>
          <h2>${question.q}</h2>
          <div class="option-list">
            ${question.options
              .map(
                (option, index) => `<button class="option-btn" type="button" data-action="blind-answer" data-value="${index}">${option}</button>`,
              )
              .join("")}
          </div>
        </div>
        <p class="soft-note" style="margin:10px 3px 0">你答完之後，盲盒才會打開。對方的答案會在你回答後出現。</p>`;
    } else if (!current.revealed) {
      main = `
        <div class="question-card">
          <div class="question-top">
            <span class="question-number">已封好</span>
            <span class="question-number">等對方</span>
          </div>
          <h2>${question.q}</h2>
          <div class="answer-card my-answer">
            <div class="answer-label"><span class="who-dot"></span>你的答案</div>
            <div class="answer-text">${question.options[current.myAnswer]}</div>
          </div>
        </div>
        <div class="gacha-stage">
          <div>
            <div class="gacha-box" id="gachaBox">🎁</div>
            <p class="gacha-copy">對方已經答好。<br>準備好就打開吧。</p>
            <button class="primary-btn" type="button" data-action="open-gacha" style="margin-top:10px">打開盲盒</button>
          </div>
        </div>`;
    } else {
      main = `
        <div class="question-card">
          <div class="question-top">
            <span class="question-number">已打開</span>
            <span class="question-number">互相看見</span>
          </div>
          <h2>${question.q}</h2>
        </div>
        <div class="answer-card my-answer">
          <div class="answer-label"><span class="who-dot"></span>你的答案</div>
          <div class="answer-text">${question.options[current.myAnswer]}</div>
        </div>
        <div class="answer-card partner">
          <div class="answer-label"><span class="who-dot"></span>${esc(state.partner.name)}的答案</div>
          <div class="answer-text">${question.partner}</div>
          <p class="answer-note">沒有標準答案，只有多一點了解。</p>
        </div>
        <button class="primary-btn full-btn" type="button" data-action="next-question" style="margin-top:12px">再抽一題</button>`;
    }

    const history = state.blindbox.history;
    body.innerHTML = `${main}
      <div class="history-block">
        <div class="section-label"><b>之前的盲盒</b><span>${history.length} 個紀錄</span></div>
        ${
          history.length
            ? history
                .slice()
                .reverse()
                .slice(0, 8)
                .map(
                  (entry) => `
                    <div class="history-item">
                      <div class="history-q">${entry.q}</div>
                      <div class="history-a">
                        <span><b>你：</b>${entry.my}</span>
                        <span><b>${esc(state.partner.name)}：</b>${entry.partner}</span>
                      </div>
                    </div>`,
                )
                .join("")
            : `<div class="empty-state">還沒有一個盲盒。<br>今日就由一條問題開始。</div>`
        }
      </div>`;
  }

  function answerBlindbox(index) {
    const current = state.blindbox.current;
    if (!current || current.myAnswer !== null) return;
    current.myAnswer = Number(index);
    saveState();
    renderBlindbox();
    chirp();
  }

  function openGacha() {
    const current = state.blindbox.current;
    if (!current || current.myAnswer === null || current.revealed || current.opening) return;
    current.opening = true;
    const box = $("#gachaBox");
    if (box) box.classList.add("shaking");
    tone(320, 0.08, "square");
    setTimeout(() => {
      const question = QUESTIONS[current.id];
      current.revealed = true;
      current.partnerAnswer = question.partner;
      state.blindbox.history.push({
        q: question.q,
        my: question.options[current.myAnswer],
        partner: question.partner,
        date: todayKey(),
      });
      state.coins += 15;
      state.intimacy += 8;
      saveState();
      renderBlindbox();
      renderHUD();
      confetti(22);
      coinSound();
      showToast("盲盒打開了，+15 金幣。");
    }, 720);
  }

  function nextQuestion() {
    const current = state.blindbox.current;
    const next = ((current ? current.id : 0) + 1) % QUESTIONS.length;
    state.blindbox.current = {
      id: next,
      date: todayKey(),
      myAnswer: null,
      partnerAnswer: null,
      revealed: false,
    };
    saveState();
    renderBlindbox();
  }

  /* ------------------------------------------------------------------ */
  /* tasks                                                               */
  /* ------------------------------------------------------------------ */

  function ensureTasks() {
    const today = todayKey();
    if (state.tasks.date !== today) {
      state.tasks = { date: today, done: [], photos: {}, wishes: state.tasks.wishes || [] };
      saveState();
    }
  }

  function renderTasks() {
    ensureTasks();
    const done = state.tasks.done;
    const progress = Math.round((done.length / TASKS.length) * 100);
    $("#taskProgress").innerHTML = `
      <div class="task-progress-card">
        <div class="task-progress-top"><span>今日小任務</span><span>${done.length} / ${TASKS.length}</span></div>
        <div class="task-track"><i style="width:${progress}%"></i></div>
      </div>`;

    $("#taskList").innerHTML = TASKS.map((task) => {
      const isDone = done.includes(task.id);
      const photo = state.tasks.photos[task.id];
      return `
        <div class="task-card ${isDone ? "done" : ""}">
          ${isDone ? '<span class="task-done-stamp">✓</span>' : ""}
          <div class="task-main">
            <div class="task-icon">${task.icon}</div>
            <div class="task-copy">
              <h3>${task.title}</h3>
              <p>${task.desc}</p>
              <span class="task-reward">🪙 +${task.reward}</span>
            </div>
          </div>
          ${photo ? `<img class="task-photo" src="${photo}" alt="任務相片證明">` : ""}
          ${
            isDone
              ? ""
              : `<div class="task-actions">
                  <label class="photo-label">📷 相片
                    <input type="file" accept="image/*" data-photo="${task.id}">
                  </label>
                  <button class="primary-btn" type="button" data-action="complete-task" data-id="${task.id}">完成了</button>
                </div>`
          }
        </div>`;
    }).join("");

    const wishes = state.tasks.wishes || [];
    $("#taskList").insertAdjacentHTML(
      "beforeend",
      `<div class="wish-box">
        <h3>許願任務</h3>
        <p>寫一件想一齊做的小事，不用今天完成。</p>
        <div class="wish-row">
          <input id="wishInput" maxlength="30" placeholder="例如：一齊去海旁散步">
          <button type="button" data-action="add-wish">加入</button>
        </div>
        <div class="wish-list">${wishes.map((wish) => `<div class="wish-item">${esc(wish)}</div>`).join("")}</div>
      </div>`,
    );
  }

  function completeTask(id) {
    ensureTasks();
    const task = TASKS.find((item) => item.id === id);
    if (!task || state.tasks.done.includes(id)) return;
    state.tasks.done.push(id);
    state.coins += task.reward;
    state.intimacy += 12;
    saveState();
    renderTasks();
    renderHUD();
    renderHome();
    confetti(16);
    coinSound();
    showToast(`完成「${task.title}」，+${task.reward} 金幣。`);
  }

  function addWish() {
    const input = $("#wishInput");
    if (!input) return;
    const text = input.value.trim();
    if (!text) {
      showToast("寫一件小事先。");
      return;
    }
    state.tasks.wishes = state.tasks.wishes || [];
    state.tasks.wishes.push(text.slice(0, 30));
    saveState();
    renderTasks();
    chirp();
    showToast("已經放入許願盒。");
  }

  async function handlePhoto(input) {
    const taskId = input.dataset.photo;
    const file = input.files && input.files[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      showToast("揀一張相片先。");
      return;
    }
    try {
      const dataUrl = await compressImage(file);
      state.tasks.photos[taskId] = dataUrl;
      saveState();
      renderTasks();
      showToast("相片已加，存在這部裝置。");
    } catch (error) {
      showToast("相片太大，換一張細啲嘅。");
    }
  }

  function compressImage(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = reject;
      reader.onload = () => {
        const image = new Image();
        image.onerror = reject;
        image.onload = () => {
          const max = 520;
          const scale = Math.min(1, max / Math.max(image.width, image.height));
          const canvas = document.createElement("canvas");
          canvas.width = Math.max(1, Math.round(image.width * scale));
          canvas.height = Math.max(1, Math.round(image.height * scale));
          const context = canvas.getContext("2d");
          context.drawImage(image, 0, 0, canvas.width, canvas.height);
          resolve(canvas.toDataURL("image/jpeg", 0.62));
        };
        image.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
  }

  /* ------------------------------------------------------------------ */
  /* shop                                                                */
  /* ------------------------------------------------------------------ */

  function renderShop() {
    const sections = ["食物", "屋企", "造型"];
    $("#shopList").innerHTML = sections
      .map((section) => {
        const items = SHOP_ITEMS.filter((item) => item.section === section);
        return `<div class="shop-section">
          <div class="shop-section-title"><b>${section}</b><span>${section === "食物" ? "照顧日常" : "慢慢佈置"}</span></div>
          <div class="shop-grid">${items.map(renderShopItem).join("")}</div>
        </div>`;
      })
      .join("");
    $("#shopCoins").textContent = state.coins;
  }

  function renderShopItem(item) {
    const locked = level() < item.minLevel;
    const owned = item.once && hasItem(item.id);
    const stock =
      item.type === "food" ? `庫存 ${state.inventory.food}` : item.type === "candy" ? `庫存 ${state.inventory.candy}` : "";
    let action = `<button class="buy-btn" type="button" data-action="buy-item" data-id="${item.id}" ${locked || owned ? "disabled" : ""}>${owned ? "已擁有" : locked ? `Lv.${item.minLevel}` : "買"}</button>`;
    if (item.type === "accessory" && hasItem(item.id)) {
      const wearing = state.pet.accessory === "glasses";
      action = `<button class="buy-btn" type="button" data-action="toggle-glasses">${wearing ? "除下" : "戴上"}</button>`;
    }
    if (item.type === "ticket" && state.inventory.tickets > 0) {
      action = `<button class="buy-btn" type="button" data-action="open-avatar-editor">使用</button>`;
    }
    return `<div class="shop-item ${locked ? "locked" : ""}">
      ${owned ? '<span class="owned-tag">已擁有</span>' : ""}
      <div class="item-art">${item.icon}</div>
      <h3>${item.name}</h3>
      <p>${item.desc}${stock ? ` · ${stock}` : ""}</p>
      <div class="item-bottom">
        <span class="price"><span class="coin-dot">●</span>${item.price}</span>
        ${action}
      </div>
    </div>`;
  }

  function buyItem(id) {
    const item = SHOP_ITEMS.find((entry) => entry.id === id);
    if (!item) return;
    if (level() < item.minLevel) {
      showToast(`Lv.${item.minLevel} 才解鎖，先做任務提升親密度。`);
      return;
    }
    if (item.once && hasItem(id)) {
      showToast("已經擁有這件小物。");
      return;
    }
    if (state.coins < item.price) {
      showToast("金幣不夠，去做任務或打開盲盒吧。");
      return;
    }
    state.coins -= item.price;
    if (item.type === "food") state.inventory.food += 1;
    else if (item.type === "candy") state.inventory.candy += 1;
    else if (item.type === "ticket") state.inventory.tickets += 1;
    else if (item.type === "decor" || item.type === "accessory") state.inventory.items.push(id);

    saveState();
    renderShop();
    renderHUD();
    renderHome();
    if (activeScreen === "shop") renderShop();
    confetti(10);
    coinSound();
    showToast(`買了「${item.name}」。`);
  }

  function toggleGlasses() {
    if (!hasItem("glasses")) return;
    state.pet.accessory = state.pet.accessory === "glasses" ? null : "glasses";
    saveState();
    renderShop();
    renderHome();
    chirp();
    showToast(state.pet.accessory ? "Mochi 戴上了眼鏡。" : "Mochi 除下了眼鏡。");
  }

  /* ------------------------------------------------------------------ */
  /* sheet / more                                                        */
  /* ------------------------------------------------------------------ */

  function openSheet(title, html) {
    $("#sheetTitle").textContent = title;
    $("#sheetBody").innerHTML = html;
    $("#sheetBody").scrollTop = 0;
    $("#sheetBackdrop").classList.add("show");
    $("#sheet").classList.add("open");
    document.body.classList.add("sheet-open");
  }

  function closeSheet() {
    $("#sheetBackdrop").classList.remove("show");
    $("#sheet").classList.remove("open");
    document.body.classList.remove("sheet-open");
  }

  function openMore() {
    openSheet(
      "更多",
      `<div class="menu-list">
        <button class="menu-btn" type="button" data-action="open-dictionary"><span class="menu-icon">📖</span><span class="menu-copy"><b>跨世代辭典</b><span>有些字，不是用來吵架的。</span></span><span class="chev">›</span></button>
        <button class="menu-btn" type="button" data-action="open-quiz"><span class="menu-icon">🧠</span><span class="menu-copy"><b>潮語測驗</b><span>答對有金幣，答錯也可以笑。</span></span><span class="chev">›</span></button>
        <button class="menu-btn" type="button" data-action="open-memories"><span class="menu-icon">🕯️</span><span class="menu-copy"><b>回憶牆</b><span>有些小事，值得留低。</span></span><span class="chev">›</span></button>
        <button class="menu-btn" type="button" data-action="open-avatar-editor"><span class="menu-icon">🎟️</span><span class="menu-copy"><b>改造角色</b><span>用改造券換一個新造型。</span></span><span class="chev">›</span></button>
        <button class="menu-btn" type="button" data-action="open-settings"><span class="menu-icon">⚙️</span><span class="menu-copy"><b>設定</b><span>聲音、重設、關於 FamNook。</span></span><span class="chev">›</span></button>
      </div>`,
    );
  }

  function openDictionary(query = "") {
    const filtered = DICTIONARY.filter(
      (entry) =>
        !query ||
        entry.word.toLowerCase().includes(query.toLowerCase()) ||
        entry.meaning.toLowerCase().includes(query.toLowerCase()),
    );
    openSheet(
      "跨世代辭典",
      `<input class="dictionary-search" id="dictSearch" placeholder="搜尋一個詞…" value="${esc(query)}">
       <div id="dictList">${
         filtered.length
           ? filtered
               .map(
                 (entry) => `<div class="dictionary-item"><div class="dict-word">${entry.word}<span>${entry.tag}</span></div><p>${entry.meaning}</p></div>`,
               )
               .join("")
           : `<div class="empty-state">找不到這個詞，試下另一個。</div>`
       }</div>`,
    );
  }

  function openQuiz() {
    if (state.quiz.lastDate === todayKey()) {
      openSheet(
        "潮語測驗",
        `<div class="empty-state">今日已經玩過了。<br>聽日再嚟，好嗎？</div>
         <button class="primary-btn full-btn" type="button" data-action="close-sheet" style="margin-top:12px">好</button>`,
      );
      return;
    }
    quizIndex = 0;
    quizAnswered = false;
    renderQuiz();
  }

  function renderQuiz() {
    const question = QUIZ[quizIndex];
    const progress = ((quizIndex + (quizAnswered ? 1 : 0)) / QUIZ.length) * 100;
    openSheet(
      "潮語測驗",
      `<div class="quiz-progress"><i style="width:${progress}%"></i></div>
       <p class="eyebrow">QUESTION ${quizIndex + 1} / ${QUIZ.length}</p>
       <div class="quiz-question">${question.q}</div>
       <div class="quiz-options">
         ${question.options
           .map(
             (option, index) =>
               `<button class="quiz-option" type="button" data-action="quiz-answer" data-value="${index}" ${quizAnswered ? "disabled" : ""}>${option}</button>`,
           )
           .join("")}
       </div>
       <div id="quizFeedback"></div>`,
    );
  }

  function answerQuiz(index) {
    if (quizAnswered) return;
    const question = QUIZ[quizIndex];
    quizAnswered = true;
    const buttons = $$(".quiz-option");
    buttons.forEach((button, buttonIndex) => {
      button.disabled = true;
      if (buttonIndex === question.answer) button.classList.add("correct");
      if (buttonIndex === Number(index) && Number(index) !== question.answer) button.classList.add("wrong");
    });
    const feedback = $("#quizFeedback");
    const correct = Number(index) === question.answer;
    feedback.innerHTML = `<div class="quiz-explain">${correct ? "答對了。" : "差少少。"} ${question.explain}</div>
      <button class="primary-btn full-btn" type="button" data-action="quiz-next" style="margin-top:10px">${quizIndex === QUIZ.length - 1 ? "完成" : "下一題"}</button>`;
    if (correct) {
      state.coins += 10;
      state.intimacy += 4;
      coinSound();
      confetti(8);
      renderHUD();
    } else {
      tone(220, 0.1, "sine");
    }
    saveState();
  }

  function nextQuiz() {
    if (quizIndex >= QUIZ.length - 1) {
      state.quiz.lastDate = todayKey();
      state.quiz.best = Math.max(state.quiz.best || 0, QUIZ.length);
      state.coins += 20;
      state.intimacy += 10;
      saveState();
      renderHUD();
      renderHome();
      coinSound();
      confetti(18);
      openSheet(
        "潮語測驗",
        `<div class="empty-state">今日測驗完成。<br>你拿到 +20 金幣。</div>
         <button class="primary-btn full-btn" type="button" data-action="close-sheet" style="margin-top:12px">收下</button>`,
      );
      return;
    }
    quizIndex += 1;
    quizAnswered = false;
    renderQuiz();
  }

  function openMemories() {
    const pet = state.pet;
    if (!pet.alive) {
      pet.coffinGone = true;
      saveState();
      renderHome();
    }
    const memories = state.memories || [];
    openSheet(
      "回憶牆",
      `<div class="memory-intro">
        <p class="soft-note">${pet.alive ? `${esc(pet.name)} 還在。這裡先留白，等有一天再寫。` : `${esc(pet.name)} 已經離開，但一起生活過的小事，可以留在這裡。`}</p>
      </div>
      ${
        pet.alive
          ? ""
          : `<div class="memory-form">
              <textarea id="memoryInput" maxlength="90" placeholder="寫低一句想同牠講嘅說話…"></textarea>
              <button class="primary-btn" type="button" data-action="add-memory">貼上回憶牆</button>
            </div>`
      }
      <div class="section-label"><b>留低嘅說話</b><span>${memories.length} 張</span></div>
      ${
        memories.length
          ? memories
              .slice()
              .reverse()
              .map(
                (memory) => `<div class="memory-note">${esc(memory.text)}<small>${memory.date}</small></div>`,
              )
              .join("")
          : `<div class="empty-state">還沒有一張紙條。<br>有些回憶，不用急住寫。</div>`
      }`,
    );
  }

  function addMemory() {
    const input = $("#memoryInput");
    if (!input) return;
    const text = input.value.trim();
    if (!text) {
      showToast("寫一句先。");
      return;
    }
    state.memories.push({ text: text.slice(0, 90), date: todayKey() });
    saveState();
    floatingNote(text.slice(0, 90));
    openMemories();
    chirp();
    showToast("紙條已經貼上，慢慢會飄走，但紀錄仍在。");
  }

  function openAvatarEditor(reset = true) {
    if (state.inventory.tickets <= 0) {
      openSheet(
        "改造角色",
        `<div class="empty-state">你還沒有改造券。<br>去商城買一張，就可以換造型。</div>
         <button class="primary-btn full-btn" type="button" data-action="go-shop" style="margin-top:12px">去商城</button>`,
      );
      return;
    }
    if (reset || !editDraft) {
      editDraft = { animal: state.user.animal, color: state.user.color };
    }
    openSheet(
      "改造角色",
      `<p class="soft-note" style="margin-bottom:10px">用一張改造券，重新選擇你的小動物和顏色。</p>
       <div class="animal-grid" id="editAnimalGrid">
         ${Object.entries(ANIMALS)
           .map(
             ([id, animal]) => `<button class="animal-btn ${editDraft.animal === id ? "selected" : ""}" type="button" data-action="edit-animal" data-value="${id}">${animalSVG(id, editDraft.color)}<span>${animal.name}</span></button>`,
           )
           .join("")}
       </div>
       <div class="palette-row" id="editPalette" style="margin-top:10px">
         ${Object.entries(PALETTES)
           .map(
             ([id, palette]) => `<button class="swatch ${editDraft.color === id ? "selected" : ""}" type="button" data-action="edit-color" data-value="${id}" style="background:${palette.body}" aria-label="${palette.name}"></button>`,
           )
           .join("")}
       </div>
       <button class="primary-btn full-btn" type="button" data-action="confirm-edit" style="margin-top:14px">用一張改造券</button>`,
    );
  }

  function openSettings() {
    openSheet(
      "設定",
      `<div class="settings-row"><span>遊戲音效</span><button class="switch ${state.settings.sound ? "on" : ""}" type="button" data-action="toggle-sound" aria-label="切換音效"></button></div>
       <div class="settings-row"><span>資料保存</span><span class="soft-note">只存在這部裝置</span></div>
       <div style="margin-top:14px"><button class="danger-btn" type="button" data-action="reset-game">重設所有紀錄</button></div>
       <div class="about-card" style="margin-top:14px"><b>FamNook</b><br>一個給家人慢慢靠近的小遊戲。不用說得很完美，只要願意多看一眼。</div>`,
    );
  }

  /* ------------------------------------------------------------------ */
  /* navigation / events                                                 */
  /* ------------------------------------------------------------------ */

  function showScreen(name) {
    activeScreen = name;
    $$(".screen").forEach((screen) => screen.classList.toggle("active", screen.dataset.screen === name));
    $$(".tab").forEach((tab) => tab.classList.toggle("active", tab.dataset.screen === name));
    const screen = $(`#screen-${name}`);
    if (screen) screen.scrollTop = 0;
    if (name === "home") renderHome();
    if (name === "blindbox") renderBlindbox();
    if (name === "tasks") renderTasks();
    if (name === "shop") renderShop();
    closeSheet();
  }

  function handleAction(event) {
    const target = event.target.closest("[data-action]");
    if (!target) return;
    const action = target.dataset.action;
    const value = target.dataset.value;

    switch (action) {
      case "go-shop":
        showScreen("shop");
        break;
      case "open-more":
        openMore();
        break;
      case "close-sheet":
        closeSheet();
        break;
      case "feed":
        closeSheet();
        feedPet();
        break;
      case "clean":
        closeSheet();
        cleanPoop();
        break;
      case "open-pet":
        openPetSheet();
        break;
      case "open-memories":
        openMemories();
        break;
      case "pick-weather":
        moodDraft.weather = value;
        renderMoodCard();
        tone(420, 0.05, "sine");
        break;
      case "pick-tag":
        moodDraft.tag = value;
        renderMoodCard();
        tone(470, 0.05, "sine");
        break;
      case "save-mood":
        saveMood();
        break;
      case "send-candy":
        sendCandy();
        break;
      case "blind-answer":
        answerBlindbox(value);
        break;
      case "open-gacha":
        openGacha();
        break;
      case "next-question":
        nextQuestion();
        break;
      case "complete-task":
        completeTask(target.dataset.id);
        break;
      case "add-wish":
        addWish();
        break;
      case "buy-item":
        buyItem(target.dataset.id);
        break;
      case "toggle-glasses":
        toggleGlasses();
        break;
      case "open-dictionary":
        openDictionary();
        break;
      case "open-quiz":
        openQuiz();
        break;
      case "open-settings":
        openSettings();
        break;
      case "open-avatar-editor":
        openAvatarEditor();
        break;
      case "quiz-answer":
        answerQuiz(value);
        break;
      case "quiz-next":
        nextQuiz();
        break;
      case "add-memory":
        addMemory();
        break;
      case "toggle-sound":
        state.settings.sound = !state.settings.sound;
        saveState();
        openSettings();
        if (state.settings.sound) chirp();
        break;
      case "reset-game":
        if (window.confirm("確定要刪除所有紀錄，重新開始嗎？")) {
          localStorage.removeItem(STORAGE_KEY);
          window.location.reload();
        }
        break;
      case "select-animal":
        onboarding.animal = value;
        renderOnboarding();
        chirp();
        break;
      case "select-color":
        onboarding.color = value;
        renderOnboarding();
        chirp();
        break;
      case "edit-animal":
        if (!editDraft) editDraft = { animal: state.user.animal, color: state.user.color };
        editDraft.animal = value;
        openAvatarEditor(false);
        chirp();
        break;
      case "edit-color":
        if (!editDraft) editDraft = { animal: state.user.animal, color: state.user.color };
        editDraft.color = value;
        openAvatarEditor(false);
        chirp();
        break;
      case "confirm-edit":
        if (state.inventory.tickets <= 0 || !editDraft) return;
        state.user.animal = editDraft.animal;
        state.user.color = editDraft.color;
        state.partner.animal = PARTNER_ANIMAL[editDraft.animal] || "bear";
        state.partner.color = PARTNER_COLOR[editDraft.color] || "mint";
        state.inventory.tickets -= 1;
        editDraft = null;
        saveState();
        closeSheet();
        renderAll();
        chirp();
        showToast("新造型完成了。");
        break;
      default:
        break;
    }
  }

  function saveMood() {
    if (!moodDraft.weather || !moodDraft.tag) {
      showToast("揀一個天氣和一句狀態先。");
      return;
    }
    state.mood = { weather: moodDraft.weather, tag: moodDraft.tag };
    state.coins += 10;
    state.intimacy += 8;
    if (!state.partner.mood) {
      state.partner.mood = randomWeather();
      state.partner.moodTag = randomTag();
    }
    saveState();
    renderHome();
    renderHUD();
    confetti(12);
    coinSound();
    showToast("今日心情已記錄，+10 金幣。對方的泡泡解鎖了。");
  }

  function sendCandy() {
    if (state.inventory.candy <= 0) {
      showToast("糖果用完了，去商城買一粒吧。");
      return;
    }
    state.inventory.candy -= 1;
    state.intimacy += 5;
    saveState();
    renderHome();
    renderHUD();
    chirp();
    const reply = PARTNER_REPLIES[Math.floor(Math.random() * PARTNER_REPLIES.length)];
    showToast(`${state.partner.name}：${reply}`);
  }

  function bindEvents() {
    $("#tabbar").addEventListener("click", (event) => {
      const tab = event.target.closest(".tab");
      if (!tab) return;
      showScreen(tab.dataset.screen);
    });

    document.addEventListener("click", handleAction);

    $("#sheetBackdrop").addEventListener("click", closeSheet);
    $("#sheetClose").addEventListener("click", closeSheet);
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeSheet();
    });

    $("#startBtn").addEventListener("click", startGame);
    $("#roleRow").addEventListener("click", (event) => {
      const button = event.target.closest("[data-role]");
      if (!button) return;
      onboarding.role = button.dataset.role;
      renderOnboarding();
    });

    $("#foodChip").addEventListener("dragstart", (event) => {
      event.dataTransfer.setData("text/plain", "food");
    });
    $("#petWrap").addEventListener("dragover", (event) => {
      event.preventDefault();
      $("#petWrap").classList.add("drag-over");
    });
    $("#petWrap").addEventListener("dragleave", () => {
      $("#petWrap").classList.remove("drag-over");
    });
    $("#petWrap").addEventListener("drop", (event) => {
      event.preventDefault();
      $("#petWrap").classList.remove("drag-over");
      feedPet();
    });
    $("#petWrap").addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openPetSheet();
      }
    });

    document.addEventListener("change", (event) => {
      if (event.target.matches("[data-photo]")) handlePhoto(event.target);
    });

    document.addEventListener("input", (event) => {
      if (event.target.id === "dictSearch") {
        const query = event.target.value;
        const list = $("#dictList");
        if (!list) return;
        const results = DICTIONARY.filter(
          (entry) =>
            !query ||
            entry.word.toLowerCase().includes(query.toLowerCase()) ||
            entry.meaning.toLowerCase().includes(query.toLowerCase()),
        );
        list.innerHTML = results.length
          ? results
              .map(
                (entry) => `<div class="dictionary-item"><div class="dict-word">${entry.word}<span>${entry.tag}</span></div><p>${entry.meaning}</p></div>`,
              )
              .join("")
          : `<div class="empty-state">找不到這個詞，試下另一個。</div>`;
      }
    });
  }

  /* ------------------------------------------------------------------ */
  /* boot                                                                */
  /* ------------------------------------------------------------------ */

  function init() {
    loadState();
    bindEvents();
    $("#onboardLogo").innerHTML = logoSVG();
    if (state.onboarded) {
      hideOnboarding();
      applyTime();
      applyDaily(true);
      renderAll();
      showScreen("home");
    } else {
      showOnboarding();
      renderAll();
    }

    window.setInterval(() => {
      if (!state.onboarded) return;
      applyTime();
      renderHome();
    }, 60000);

    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "visible" && state.onboarded) {
        applyTime();
        applyDaily(false);
        renderHome();
      }
    });
  }

  init();
})();
