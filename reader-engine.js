// 奶龙小说工坊 · 原版 NovelAGY 1:1 复刻全屏独立阅读器（零依赖 ES Module，零 emoji）

const HOST_ID = "novel-studio-reader-host";

const DEFAULT_PREFS = {
  theme: "dark",
  themePair: "parchment",
  fontSize: 19,
  lineSpacing: 10,
  paragraphSpacing: 12,
  horizontalPadding: 22,
  firstLineIndent: false,
  paperTexture: false,
  pageTransition: "curl", // "curl" | "slide" | "scroll"
  autoPageTurnEnabled: false,
  autoPageTurnInterval: 8,
  autoOpenLastRead: false,
  autoBindProjectOnImport: true,
  autoSplitTxtOnImport: true,
  shelfSort: "lastRead",
  shelfDensity: "standard",
  shelfShowMeta: true,
  tapZoneMode: "classic",
  confirmDeleteSelection: false,
  swipeDownBookmark: true,
  crossDeviceSync: true,
};

const THEME_PAIRS = {
  parchment: "羊皮纸",
  ink: "极简石墨",
  sage: "竹韵护眼",
  slate: "晴蓝雾夜",
  rose: "绯樱暮色",
};

const DEFAULT_TTS_CONFIG = {
  mode: "system", // "system" | "fish" | "custom"
  rate: 1.0,
  volumeDb: 0,
  systemVoice: "",
  fishApiUrl: "https://api.fish.audio",
  fishApiKey: "",
  fishModel: "s3-pro-free",
  fishReferenceId: "",
  fishPresets: [],
  customBaseUrl: "",
  customApiKey: "",
  customVoice: "",
};

const ICONS = {
  bookOpen: '<svg class="ns-ico" viewBox="0 0 24 24"><path d="M2 5.5A2.5 2.5 0 0 1 4.5 3H9a3 3 0 0 1 3 3v14a2.5 2.5 0 0 0-2.5-2.5H4.5A2.5 2.5 0 0 0 2 20V5.5z"/><path d="M22 5.5A2.5 2.5 0 0 0 19.5 3H15a3 3 0 0 0-3 3v14a2.5 2.5 0 0 1 2.5-2.5h5A2.5 2.5 0 0 1 22 20V5.5z"/></svg>',
  bookClosed: '<svg class="ns-ico ns-ico-lg" viewBox="0 0 24 24"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>',
  chevronLeft: '<svg class="ns-ico" viewBox="0 0 24 24"><path d="M15 18l-6-6 6-6"/></svg>',
  chevronRight: '<svg class="ns-ico" viewBox="0 0 24 24"><path d="M9 18l6-6-6-6"/></svg>',
  chevronDown: '<svg class="ns-ico ns-ico-sm" viewBox="0 0 24 24"><path d="M6 9l6 6 6-6"/></svg>',
  chevronUp: '<svg class="ns-ico ns-ico-sm" viewBox="0 0 24 24"><path d="M18 15l-6-6-6 6"/></svg>',
  sun: '<svg class="ns-ico" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg>',
  moon: '<svg class="ns-ico" viewBox="0 0 24 24"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>',
  search: '<svg class="ns-ico" viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>',
  list: '<svg class="ns-ico" viewBox="0 0 24 24"><path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/></svg>',
  shelf: '<svg class="ns-ico" viewBox="0 0 24 24"><path d="M4 19V5a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v14"/><path d="M10 19V7a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v12"/><path d="M16 19l2.4-12.5a1 1 0 0 1 1.2-.8l2 .4a1 1 0 0 1 .8 1.2L20 19"/><path d="M2 19h20"/></svg>',
  type: '<svg class="ns-ico" viewBox="0 0 24 24"><path d="M4 7V4h16v3M9 20h6M12 4v16"/></svg>',
  sliders: '<svg class="ns-ico" viewBox="0 0 24 24"><path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M2 14h4M10 8h4M18 16h4"/></svg>',
  settings: '<svg class="ns-ico ns-ico-sm" viewBox="0 0 24 24"><path d="M10 2h4l.6 2.7 2.5 1.4 2.6-.8 2 3.4-2 2v2.6l2 2-2 3.4-2.6-.8-2.5 1.4L14 22h-4l-.6-2.7-2.5-1.4-2.6.8-2-3.4 2-2v-2.6l-2-2 2-3.4 2.6.8 2.5-1.4z"/><circle cx="12" cy="12" r="3.2"/></svg>',
  bookmarkFill: '<svg class="ns-ico ns-ico-sm ns-ico-fill" viewBox="0 0 24 24"><path d="M6 3h12a1 1 0 0 1 1 1v17l-7-4.5L5 21V4a1 1 0 0 1 1-1z"/></svg>',
  close: '<svg class="ns-ico ns-ico-sm" viewBox="0 0 24 24"><path d="M18 6L6 18M6 6l12 12"/></svg>',
  trash: '<svg class="ns-ico ns-ico-sm" viewBox="0 0 24 24"><path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6"/></svg>',
  plus: '<svg class="ns-ico ns-ico-sm" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>',
  upload: '<svg class="ns-ico ns-ico-sm" viewBox="0 0 24 24"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="M17 8l-5-5-5 5M12 3v12"/></svg>',
  check: '<svg class="ns-ico ns-ico-sm" viewBox="0 0 24 24"><path d="M20 6L9 17l-5-5"/></svg>',
  edit: '<svg class="ns-ico ns-ico-sm" viewBox="0 0 24 24"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>',
  volume: '<svg class="ns-ico ns-ico-sm" viewBox="0 0 24 24"><path d="M11 5L6 9H2v6h4l5 4V5z"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>',
  play: '<svg class="ns-ico ns-ico-sm" viewBox="0 0 24 24"><polygon points="6,4 20,12 6,20"/></svg>',
  pause: '<svg class="ns-ico ns-ico-sm" viewBox="0 0 24 24"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>',
  stop: '<svg class="ns-ico ns-ico-sm" viewBox="0 0 24 24"><rect x="5" y="5" width="14" height="14" rx="2"/></svg>',
  skipPrev: '<svg class="ns-ico ns-ico-sm" viewBox="0 0 24 24"><polygon points="19,20 9,12 19,4"/><line x1="5" y1="19" x2="5" y2="5"/></svg>',
  skipNext: '<svg class="ns-ico ns-ico-sm" viewBox="0 0 24 24"><polygon points="5,4 15,12 5,20"/><line x1="19" y1="5" x2="19" y2="19"/></svg>',
  menu: '<svg class="ns-ico ns-ico-sm" viewBox="0 0 24 24"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>',
  autoPage: '<svg class="ns-ico ns-ico-sm" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
  folder: '<svg class="ns-ico ns-ico-sm" viewBox="0 0 24 24"><path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>',
  more: '<svg class="ns-ico" viewBox="0 0 24 24"><circle cx="5" cy="12" r="1.6" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.6" fill="currentColor" stroke="none"/><circle cx="19" cy="12" r="1.6" fill="currentColor" stroke="none"/></svg>',
  pinTop: '<svg class="ns-ico ns-ico-sm" viewBox="0 0 24 24"><path d="M5 5h14M12 19V9M7.5 13.5L12 9l4.5 4.5"/></svg>',
  checklist: '<svg class="ns-ico ns-ico-sm" viewBox="0 0 24 24"><rect x="3.5" y="4.5" width="6" height="6" rx="1.2"/><path d="M5 7.5l1.2 1.2L8.5 6.3"/><path d="M13 7.5h7.5M13 16.5h7.5"/><rect x="3.5" y="13.5" width="6" height="6" rx="1.2"/></svg>',
};

const COVER_PALETTES = [
  ["#4a5d70", "#25303b"],
  ["#6e4c58", "#352129"],
  ["#4d6658", "#22332a"],
  ["#6d5a47", "#362b20"],
  ["#525075", "#27253d"],
  ["#47646b", "#1e3035"],
];

function coverPaletteFor(title) {
  const s = String(title || "");
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
  return COVER_PALETTES[h % COVER_PALETTES.length];
}

const esc = (s) =>
  String(s ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

const fmtWords = (n) => (n >= 10000 ? `${(n / 10000).toFixed(1)}万字` : `${n || 0}字`);
const clamp = (v, min, max) => Math.max(min, Math.min(max, v));

function normalizeHeadingText(str) {
  return String(str ?? "")
    .replace(/[\u3000\s]+/g, " ")
    .trim()
    .toLowerCase();
}

function isChapterHeadingLine(line, chapterTitle) {
  if (!line || line.trim().length > 50 || /[。；]/.test(line)) return false;
  const normLine = normalizeHeadingText(line);
  if (!normLine) return false;
  // 先校验章号边界，避免“第一部分”通过文件名的模糊匹配。
  const heading = /^(?:第[0-9零〇一二两三四五六七八九十百千万]+[章节回卷集部篇]|chapter\s+\d+|序章|序言|楔子|尾声|番外)(.*)/.exec(normLine);
  if (heading) return !heading[1] || /^[\s：:、.\-—_（(【\[]/.test(heading[1]);
  const normTitle = normalizeHeadingText(chapterTitle);
  return !!normTitle && (normLine.includes(normTitle) || normTitle.includes(normLine));
}

function settingSwitch(key, label) {
  return `<div class="ns-setting-row">
    <label for="${key}">${label}</label>
    <button type="button" class="ns-switch" role="switch" id="${key}" data-pref="${key}"></button>
  </div>`;
}

function settingSegment(key, label, options) {
  return `<div class="ns-setting-row">
    <span>${label}</span>
    <div class="ns-seg" id="${key}" role="group" aria-label="${label}">
      ${Object.entries(options).map(([value, name]) =>
        `<button type="button" class="ns-seg-btn" data-pref="${key}" data-value="${value}">${name}</button>`).join("")}
    </div>
  </div>`;
}

function parseParagraphs(content) {
  const text = String(content ?? "");
  if (!text) return [];
  const list = [];
  let idx = 0;
  let pos = 0;
  const len = text.length;
  while (pos <= len) {
    let nl = text.indexOf("\n", pos);
    if (nl === -1) nl = len;
    const rawEnd = nl > pos && text[nl - 1] === "\r" ? nl - 1 : nl;
    const line = text.slice(pos, rawEnd);
    list.push({
      index: idx++,
      text: line,
      charStart: pos,
      charEnd: rawEnd,
      isBlank: line.trim().length === 0,
    });
    if (nl >= len) break;
    pos = nl + 1;
  }
  return list;
}

function fileToBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = String(reader.result || "");
      const idx = result.indexOf(",");
      resolve(idx >= 0 ? result.slice(idx + 1) : result);
    };
    reader.onerror = () => reject(new Error(`读取文件失败：${file.name}`));
    reader.readAsDataURL(file);
  });
}

function fileToText(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ""));
    reader.onerror = () => reject(new Error(`读取文本失败：${file.name}`));
    reader.readAsText(file, "utf-8");
  });
}

function normalizeCustomTtsUrl(baseUrl) {
  const raw = String(baseUrl || "").trim().replace(/\/+$/, "");
  if (!raw) return "";
  if (/\/v1\/tts$/i.test(raw)) return raw;
  return `${raw}/v1/tts`;
}

function isEditableOrHScrollTarget(target) {
  let node = target;
  while (node && node !== document.body && node !== document.documentElement) {
    if (node.nodeType === 1) {
      const tag = node.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || node.isContentEditable) return true;
      try {
        const cs = window.getComputedStyle(node);
        if ((cs.overflowX === "auto" || cs.overflowX === "scroll") && node.scrollWidth > node.clientWidth + 4) {
          return true;
        }
      } catch {}
    }
    node = node.parentNode || node.host;
  }
  return false;
}

export function mountWorkspace(ctx, options = {}) {
  const pluginId = ctx?.pluginId || "novel-studio";
  const isPanel = options.mode === "panel";
  const mountContainer = options.container || document.body;
  const cssUrl = `/api/plugins/${encodeURIComponent(pluginId)}/asset/reader.css`;
  const reviewUrl = `/api/plugins/${encodeURIComponent(pluginId)}/asset/review-panel.html`;

  const state = {
    open: isPanel,
    view: options.initialView || "shelf", // "shelf" | "reader" | "review" | "chapterReview"
    overlayOpen: false,
    overlayOpenedAt: 0,
    dockPanel: "", // "" | "theme" | "typography" | "features"
    activeModal: "", // "" | "drawer" | "search" | "edit" | "settings"
    subModal: "", // "" | "ttsConfig"
    drawerTab: "chapters", // "chapters" | "bookmarks"
    drawerFilter: "",
    shelfFilter: "",
    shelfSearchOpen: false,
    shelfMoreOpen: false,
    batchMode: false,
    selectedIds: new Set(),
    novelsRoot: "",
    defaultNovelsRoot: "",
    novels: [],
    chapters: [],
    chapterIndex: new Map(),
    chapterPrefixWords: [0],
    totalBookWords: 0,
    currentNovelId: "",
    currentChapterId: "",
    chapter: null,
    paragraphs: [],
    pages: [],
    pageIndex: 0,
    charOffset: 0,
    progressMap: {},
    scrollRatio: 0,
    bookmarks: [],
    prefs: { ...DEFAULT_PREFS },
    ttsConfig: { ...DEFAULT_TTS_CONFIG },
    overviewLoaded: false,

    selection: null, // { chapter, charStart, charEnd, text }，偏移以原文为准

    // 搜全文 & 导航条 & 替换
    searchQuery: "",
    replaceText: "",
    showReplace: false,
    searchMatches: [],
    searchNavIndex: -1,
    searchNavActive: false,
    searchOrigin: null, // { novelId, chapterId, charOffset }
    searching: false,

    // TTS 朗读运行态
    tts: {
      active: false,
      playing: false,
      loading: false,
      collapsed: false,
      paraIndex: 0,
      sleepMode: "off", // "off" | "chapter" | "15" | "30" | "45" | "60"
      sleepEndAt: 0,
      voices: [],
    },

    // 自动翻页运行态
    autoTurn: {
      paused: false,
      remaining: 8,
    },
  };

  let disposed = false;
  let toastTimer = null;
  const clientId = crypto.getRandomValues(new Uint32Array(4)).join("-");
  let seq = 0, lastUpdatedAt = 0, applyingRemoteSync = false, pendingRemote = null;
  let liveTimer = null, lastSentAt = 0, liveQueued = false;
  let livePoller = null, pollInFlight = false, needsLiveBaseline = false;
  let prefsSaveTimer = null;
  let resizeTimer = null;
  let autoTurnTicker = null;
  let sleepTicker = null;
  let swipeCloseTimer = null;
  let closeHideTimer = null;
  let lastTouchEndTapAt = 0;
  let confirmCallback = null;
  let ttsRunToken = 0;
  let ttsAudio = null;
  let ttsAudioUrl = "";

  const chapterCache = new Map(); // `${novelId}::${chapterId}` -> chapter
  const pageCache = new Map(); // `${novelId}::${chapterId}::${layoutKey}` -> pages
  const coverCache = new Map(); // novelId -> dataUrl
  const loadedReviewFrames = new Set();
  const reviewReadyWaiters = new Map();
  const CHAPTER_REVIEW_SESSION_KEY = "ns_chapter_review_session_v1";
  const CHAPTER_REVIEW_DRAFTS_KEY = "ns_chapter_review_drafts_v1";
  let chapterReviewReturn = null;
  let chapterReviewCurrent = null;
  const chapterReviewActive = () => state.view === "chapterReview" && chapterReviewReturn !== null;
  let stageResizeObserver = null;

  function readPersistedChapterReview() {
    try {
      const raw = localStorage.getItem(CHAPTER_REVIEW_SESSION_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (!parsed?.active || !parsed.returnAnchor?.novelId || !parsed.current?.chapterId) return null;
      return parsed;
    } catch {
      return null;
    }
  }

  function savePersistedChapterReview() {
    if (!chapterReviewReturn || !chapterReviewCurrent) return;
    try {
      localStorage.setItem(CHAPTER_REVIEW_SESSION_KEY, JSON.stringify({
        active: true,
        returnAnchor: chapterReviewReturn,
        current: chapterReviewCurrent,
        updatedAt: Date.now(),
      }));
    } catch {}
  }

  function clearPersistedChapterReview(alsoClearDrafts = false) {
    try { localStorage.removeItem(CHAPTER_REVIEW_SESSION_KEY); } catch {}
    if (alsoClearDrafts) {
      try { localStorage.removeItem(CHAPTER_REVIEW_DRAFTS_KEY); } catch {}
    }
  }

  function waitForReviewFrameReady(frame, timeoutMs = 1500) {
    return new Promise((resolve) => {
      let done = false;
      let timer = null;
      const finish = () => {
        if (done) return;
        done = true;
        clearTimeout(timer);
        const set = reviewReadyWaiters.get(frame);
        if (set) {
          set.delete(finish);
          if (!set.size) reviewReadyWaiters.delete(frame);
        }
        resolve();
      };
      let set = reviewReadyWaiters.get(frame);
      if (!set) {
        set = new Set();
        reviewReadyWaiters.set(frame, set);
      }
      set.add(finish);
      timer = setTimeout(finish, timeoutMs);
    });
  }

  function resolveReviewFrameReady(frame) {
    const set = reviewReadyWaiters.get(frame);
    if (!set) return;
    for (const fn of [...set]) fn();
  }

  async function api(action, payload) {
    const res = await ctx.invoke(action, payload || {});
    if (!res?.ok) throw new Error(res?.error || "操作失败");
    return res;
  }

  function syncSystemBars(readerOpen = state.open) {
    if (isPanel) return;
    try {
      const mobileHost = window.nailongMobileHost;
      if (!mobileHost?.setSystemBars) return;
      const isLight = readerOpen
        ? state.prefs.theme === "light"
        : document.documentElement.getAttribute("data-theme") === "light";
      mobileHost.setSystemBars(isLight);
    } catch {}
  }

  // ==================== 1. 宿主 viewport 兜底（仅手机全屏模式） ====================
  if (!isPanel) {
    try {
      let vpMeta = document.querySelector('meta[name="viewport"]');
      if (!vpMeta) {
        vpMeta = document.createElement("meta");
        vpMeta.name = "viewport";
        document.head.appendChild(vpMeta);
      }
      const vpContent = vpMeta.getAttribute("content") || "";
      if (!/user-scalable\s*=\s*no/i.test(vpContent) || !/maximum-scale\s*=\s*1(\.0)?/i.test(vpContent)) {
        vpMeta.setAttribute(
          "content",
          "width=device-width, initial-scale=1.0, maximum-scale=1.0, minimum-scale=1.0, user-scalable=no, viewport-fit=cover"
        );
      }
    } catch {}
  }

  // ==================== 2. Shadow DOM 容器（支持桌面右栏 panel 与手机全屏 fullscreen） ====================
  if (!isPanel) document.getElementById(HOST_ID)?.remove();
  const hostEl = document.createElement("div");
  if (!isPanel) hostEl.id = HOST_ID;
  hostEl.style.cssText = isPanel
    ? "position:relative;width:100%;height:100%;display:block;overflow:hidden;"
    : "position:fixed;inset:0;z-index:99990;display:none;visibility:hidden;opacity:0;pointer-events:none;overflow:hidden;";
  const shadow = hostEl.attachShadow({ mode: "open" });
  mountContainer.appendChild(hostEl);

  const onShadowGesture = (e) => {
    e.preventDefault();
  };
  const onShadowMultiTouch = (e) => {
    if (e.touches && e.touches.length > 1) e.preventDefault();
  };
  shadow.addEventListener("gesturestart", onShadowGesture, { passive: false });
  shadow.addEventListener("gesturechange", onShadowGesture, { passive: false });
  shadow.addEventListener("gestureend", onShadowGesture, { passive: false });
  shadow.addEventListener("touchmove", onShadowMultiTouch, { passive: false });

  shadow.innerHTML = `
    <style>
      .ns-root.is-panel.is-booting,
      .ns-root.is-panel.is-booting .ns-shell {
        opacity: 0 !important;
        visibility: hidden !important;
        pointer-events: none !important;
      }
    </style>
    <link rel="stylesheet" id="nsReaderCss" href="${cssUrl}">
    <div class="ns-root ${isPanel ? "is-panel is-open is-booting" : ""}" id="root" data-theme="dark" data-theme-pair="parchment">
      <div class="ns-backdrop" id="backdrop"></div>
      <div class="ns-shell" id="shell" role="dialog" aria-modal="${isPanel ? "false" : "true"}" aria-label="奶龙小说工坊">
        <div class="ns-toast" id="toast"></div>

        <!-- 一级视图 A：极简书架图墙 -->
        <section class="ns-shelf-page" id="shelfPage">
          <header class="ns-shelf-header">
            <div class="ns-shelf-head-left">
              ${isPanel ? "" : `<button type="button" class="ns-icon-btn" id="btnShelfBackChat" title="返回聊天" aria-label="返回聊天">${ICONS.chevronLeft}</button>`}
              <h1 class="ns-shelf-heading" id="shelfHeading">书架</h1>
            </div>
            <div class="ns-shelf-head-actions" id="shelfHeadActions">
              <button type="button" class="ns-icon-btn" id="btnShelfSearchToggle" title="搜索书架" aria-label="搜索书架">${ICONS.search}</button>
              <button type="button" class="ns-icon-btn" id="btnShelfReview" title="切换为稿件批注" aria-label="切换为稿件批注">${ICONS.edit}</button>
              <div class="ns-more-wrap">
                <button type="button" class="ns-icon-btn" id="btnShelfMore" title="更多" aria-label="更多">${ICONS.more}</button>
                <div class="ns-more-menu" id="shelfMoreMenu" role="menu">
                  <button type="button" class="ns-more-item" id="menuImportBook" role="menuitem">${ICONS.upload}<span>导入</span></button>
                  <button type="button" class="ns-more-item" id="menuBatchMode" role="menuitem">${ICONS.checklist}<span>批量管理</span></button>
                  <button type="button" class="ns-more-item" id="menuThemeToggle" role="menuitem">${ICONS.sun}<span>日夜切换</span></button>
                  <button type="button" class="ns-more-item" id="menuShelfSettings" role="menuitem">${ICONS.settings}<span>设置</span></button>
                </div>
              </div>
            </div>
          </header>
          <div class="ns-shelf-search-bar" id="shelfSearchBar">
            <input type="search" class="ns-input" id="shelfSearchInput" placeholder="搜索书名...">
            <button type="button" class="ns-btn ns-btn-sm" id="btnShelfSearchClose">取消</button>
          </div>
          <div class="ns-shelf-import-tip" id="importProgressTip"></div>
          <input type="file" id="importFileInput" accept=".txt,.epub" multiple style="display:none">
          <div class="ns-shelf-grid-wrap" id="shelfGridWrap">
            <div class="ns-shelf-grid" id="shelfGrid"></div>
          </div>
          <footer class="ns-batch-bar" id="shelfBatchBar">
            <button type="button" class="ns-batch-btn" id="btnBatchSelectAll">全选</button>
            <button type="button" class="ns-batch-btn" id="btnBatchPin" disabled>置顶</button>
            <button type="button" class="ns-batch-btn is-danger" id="btnBatchDelete" disabled>删除</button>
            <button type="button" class="ns-batch-btn" id="btnBatchDone">完成</button>
          </footer>
        </section>

        <!-- 一级视图 C：内嵌稿件批注 -->
        <section class="ns-review-page" id="reviewPage">
          <iframe class="ns-review-frame" id="reviewFrame" title="稿件批注"></iframe>
        </section>
        <section class="ns-review-page" id="chapterReviewPage">
          <iframe class="ns-review-frame" id="chapterReviewFrame" title="本章批注"></iframe>
        </section>

        <!-- 主阅读舞台 -->
        <main class="ns-stage" id="stage" data-mode="curl">
          <div class="ns-paged-stage" id="pagedStage">
            <div class="ns-page-layer is-under" id="pageUnder">
              <div class="ns-page-header">
                <span class="ns-page-header-title" id="underHeaderTitle"></span>
                <span class="ns-page-bookmark-flag" id="underBookmarkFlag"></span>
              </div>
              <div class="ns-page-content" id="underContent"></div>
              <div class="ns-page-footer" id="underFooter"></div>
            </div>
            <div class="ns-page-layer is-current" id="pageCurrent">
              <div class="ns-page-header">
                <span class="ns-page-header-title" id="curHeaderTitle"></span>
                <span class="ns-page-bookmark-flag" id="curBookmarkFlag"></span>
              </div>
              <div class="ns-page-content" id="curContent"></div>
              <div class="ns-page-footer" id="curFooter"></div>
            </div>
            <div class="ns-curl-back" id="curlBack">
              <div class="ns-curl-back-face" id="curlBackFace">
                <div class="ns-curl-back-mirror" id="curlBackMirror"></div>
                <div class="ns-curl-fold-highlight"></div>
              </div>
              <div class="ns-curl-fold-shadow" id="curlFoldShadow"></div>
            </div>
          </div>

          <div class="ns-scroll-stage" id="scrollStage">
            <div class="ns-scroll-inner" id="scrollInner"></div>
          </div>
          <div class="ns-page-footer ns-scroll-footer" id="scrollFooter"></div>

          <div class="ns-empty-state" id="emptyState">
            <div class="ns-empty-ico">${ICONS.bookClosed}</div>
            <div class="ns-empty-title">当前小说暂无章节</div>
            <div class="ns-empty-sub">你可以导入本地 TXT / EPUB 书籍，或返回对话让 AI 写第一章</div>
            <div class="ns-empty-actions">
              <button type="button" class="ns-btn ns-btn-accent" id="btnEmptyShelf">${ICONS.shelf}<span>书架与导入</span></button>
              <button type="button" class="ns-btn" id="btnEmptyWrite">${ICONS.edit}<span>去写第一章</span></button>
            </div>
          </div>

          <div class="ns-measure-box" id="measureBox" aria-hidden="true"></div>
        </main>

        <!-- 正文选区：触屏高亮独立于段落排版 -->
        <div class="ns-sel-overlay" id="selOverlay" aria-hidden="true" hidden></div>
        <div class="ns-sel-handle" id="selHandleStart" hidden></div>
        <div class="ns-sel-handle" id="selHandleEnd" hidden></div>
        <div class="ns-sel-bubble" id="selBubble" role="toolbar" aria-label="选中正文" hidden>
          <button type="button" id="btnSelCopy">复制</button>
          <button type="button" id="btnSelEdit">修改</button>
          <button type="button" id="btnSelDelete">删除</button>
        </div>

        <!-- 底部互斥悬浮条 -->
        <div class="ns-float-dock" id="floatDock">
          <!-- 搜全文导航条 -->
          <div class="ns-float-card ns-search-nav" id="searchNavBar">
            <div class="ns-search-nav-row">
              <button type="button" class="ns-btn ns-btn-sm" id="btnSearchPrev">上一个</button>
              <span class="ns-search-nav-count" id="searchNavCount">0 / 0</span>
              <button type="button" class="ns-btn ns-btn-sm" id="btnSearchNext">下一个</button>
              <button type="button" class="ns-btn ns-btn-sm ns-btn-accent" id="btnSearchReturn">返回原进度</button>
              <button type="button" class="ns-icon-btn" id="btnSearchNavClose" style="width:30px;height:30px" aria-label="关闭搜索导航">${ICONS.close}</button>
            </div>
          </div>

          <!-- 朗读悬浮条（展开态） -->
          <div class="ns-float-card ns-tts-bar" id="ttsBar">
            <div class="ns-tts-meta">
              <span class="ns-tts-mode-badge" id="ttsBarMode">${ICONS.volume}<span id="ttsBarModeText">系统语音</span></span>
              <span id="ttsBarProgress">0 / 0</span>
            </div>
            <div class="ns-tts-track"><div id="ttsBarFill"></div></div>
            <div class="ns-tts-controls">
              <button type="button" class="ns-icon-btn" id="btnTtsOverlay" title="呼出菜单" aria-label="呼出菜单">${ICONS.menu}</button>
              <div class="ns-tts-core">
                <button type="button" class="ns-icon-btn" id="btnTtsPrev" title="上一句" aria-label="上一句">${ICONS.skipPrev}</button>
                <button type="button" class="ns-icon-btn ns-tts-play" id="btnTtsToggle" title="播放或暂停" aria-label="播放或暂停">${ICONS.pause}</button>
                <button type="button" class="ns-icon-btn" id="btnTtsNext" title="下一句" aria-label="下一句">${ICONS.skipNext}</button>
              </div>
              <div class="ns-tts-end">
                <button type="button" class="ns-icon-btn" id="btnTtsCollapse" title="折叠贴底" aria-label="折叠贴底">${ICONS.chevronDown}</button>
                <button type="button" class="ns-icon-btn" id="btnTtsStop" title="停止朗读" aria-label="停止朗读">${ICONS.stop}</button>
              </div>
            </div>
          </div>

          <!-- 朗读悬浮条（28px 贴底折叠胶囊态） -->
          <div class="ns-tts-pill" id="ttsPill">
            <span id="ttsPillText" style="color:var(--accent);font-weight:500">系统</span>
            <span id="ttsPillProg" style="color:var(--text-secondary);font-variant-numeric:tabular-nums">0/0</span>
            <button type="button" class="ns-tts-pill-btn" id="btnTtsPillToggle" aria-label="播放或暂停">${ICONS.pause}</button>
            <button type="button" class="ns-tts-pill-btn" id="btnTtsPillExpand" aria-label="展开朗读条">${ICONS.chevronUp}</button>
          </div>

          <!-- 自动翻页胶囊 -->
          <div class="ns-auto-pill" id="autoTurnPill">
            <span style="display:inline-flex;align-items:center;gap:5px">${ICONS.autoPage}<span class="ns-auto-pill-text" id="autoTurnText">自动翻页 · 8s</span></span>
            <button type="button" class="ns-btn ns-btn-sm" id="btnAutoTurnPause">暂停</button>
            <button type="button" class="ns-icon-btn" id="btnAutoTurnClose" style="width:26px;height:26px" aria-label="关闭自动翻页">${ICONS.close}</button>
          </div>
        </div>

        <!-- 悬浮顶栏 + 中部透明区（仅此处支持右滑返回聊天页）+ 悬浮底栏 -->
        <div class="ns-overlay" id="overlay">
          <header class="ns-top-bar" id="topBar">
            <button type="button" class="ns-icon-btn" id="btnTopBack" title="返回书架" aria-label="返回书架">${ICONS.chevronLeft}</button>
            <div class="ns-top-title-wrap">
              <div class="ns-top-book-row">
                <span class="ns-top-book" id="topBookTitle">奶龙小说工坊</span>
              </div>
              <div class="ns-top-chapter" id="topChapterTitle">暂无章节</div>
            </div>
            <div class="ns-top-actions">
              <button type="button" class="ns-icon-btn" id="btnTopAnnotate" title="本章批注" aria-label="本章批注">${ICONS.edit}</button>
              <button type="button" class="ns-icon-btn" id="btnTopSearch" title="搜全文" aria-label="搜全文">${ICONS.search}</button>
            </div>
          </header>

          <div class="ns-overlay-middle" id="overlayMiddle"></div>

          <footer class="ns-bottom-bar" id="bottomBar">
            <div class="ns-progress-row">
              <button type="button" class="ns-chap-step-btn" id="btnPrevChapter">上一章</button>
              <div class="ns-slider-wrap">
                <div class="ns-slider-preview" id="sliderPreview"></div>
                <input type="range" class="ns-range" id="pageSlider" aria-label="全书进度" min="0" max="1000" value="0">
              </div>
              <button type="button" class="ns-chap-step-btn" id="btnNextChapter">下一章</button>
            </div>
            <section class="ns-dock-panel" id="themeSheet" data-panel="theme" aria-label="主题套组">
              <div class="ns-theme-options">
                ${Object.entries(THEME_PAIRS).map(([id, name]) => `
                  <button type="button" class="ns-theme-option" data-pair="${id}">
                    <span class="ns-theme-swatch"><i data-theme-pair="${id}" data-theme="light"></i><i data-theme-pair="${id}" data-theme="dark"></i>${ICONS.check}</span>
                    ${name}
                  </button>`).join("")}
              </div>
            </section>
            <section class="ns-dock-panel" id="typographySheet" data-panel="typography">
              <div class="ns-dock-inner">
                <div class="ns-sheet-head">
                  <span class="ns-sheet-title">排版设置</span>
                  <button type="button" class="ns-icon-btn" id="btnCloseTypo" aria-label="关闭">${ICONS.close}</button>
                </div>
                <div class="ns-sheet-body">
                  <div class="ns-card">
                    <div class="ns-setting-row">
                      <span class="ns-setting-label">字号</span>
                      <input type="range" class="ns-range" id="rangeFontSize" min="14" max="28" step="1">
                      <span class="ns-setting-val" id="valFontSize">19px</span>
                    </div>
                    <div class="ns-setting-row">
                      <span class="ns-setting-label">行距</span>
                      <input type="range" class="ns-range" id="rangeLineSpacing" min="2" max="24" step="1">
                      <span class="ns-setting-val" id="valLineSpacing">10px</span>
                    </div>
                    <div class="ns-setting-row">
                      <span class="ns-setting-label">段距</span>
                      <input type="range" class="ns-range" id="rangeParaSpacing" min="0" max="36" step="2">
                      <span class="ns-setting-val" id="valParaSpacing">12px</span>
                    </div>
                    <div class="ns-setting-row">
                      <span class="ns-setting-label">边距</span>
                      <input type="range" class="ns-range" id="rangePadX" min="12" max="36" step="2">
                      <span class="ns-setting-val" id="valPadX">22px</span>
                    </div>
                    <div class="ns-setting-row">
                      <span class="ns-setting-label">首行缩进</span>
                      <button type="button" class="ns-switch" id="switchIndent" role="switch" aria-checked="false"></button>
                    </div>
                    <div class="ns-setting-row">
                      <span class="ns-setting-label">纸质质感</span>
                      <button type="button" class="ns-switch" id="switchPaperTexture" aria-label="纸质质感" role="switch" aria-checked="false"></button>
                    </div>
                  </div>
                  <div class="ns-card">
                    <div class="ns-field">
                      <span class="ns-field-label">翻页方式</span>
                      <div class="ns-seg" id="transitionSeg">
                        <button type="button" class="ns-seg-btn" data-mode="curl">仿真</button>
                        <button type="button" class="ns-seg-btn" data-mode="slide">平移</button>
                        <button type="button" class="ns-seg-btn" data-mode="scroll">滚动</button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <section class="ns-dock-panel" id="featuresSheet" data-panel="features">
              <div class="ns-dock-inner">
                <div class="ns-sheet-head">
                  <span class="ns-sheet-title">功能设置</span>
                  <button type="button" class="ns-icon-btn" id="btnCloseFeatures" aria-label="关闭">${ICONS.close}</button>
                </div>
                <div class="ns-sheet-body">
                  <!-- 卡片 1：语音朗读 -->
                  <div class="ns-card">
                    <div class="ns-card-head">
                      <span class="ns-card-title">${ICONS.volume}<span>语音朗读</span></span>
                      <span class="ns-card-badge" id="featTtsModeLabel">系统语音</span>
                    </div>
                    <div class="ns-tts-controls">
                      <div class="ns-tts-core">
                        <button type="button" class="ns-icon-btn" id="btnFeatTtsPrev" aria-label="上一句">${ICONS.skipPrev}</button>
                        <button type="button" class="ns-icon-btn ns-tts-play" id="btnFeatTtsStart" aria-label="开始朗读">${ICONS.play}</button>
                        <button type="button" class="ns-icon-btn" id="btnFeatTtsNext" aria-label="下一句">${ICONS.skipNext}</button>
                      </div>
                      <button type="button" class="ns-icon-btn ns-tts-end" id="btnFeatTtsStop" aria-label="停止">${ICONS.stop}</button>
                    </div>
                    <div class="ns-setting-row">
                      <span class="ns-setting-label">语速</span>
                      <input type="range" class="ns-range" id="rangeTtsRate" min="0.6" max="1.8" step="0.05">
                      <span class="ns-setting-val" id="valTtsRate">1.00x</span>
                    </div>
                    <div class="ns-field">
                      <span class="ns-field-label">定时关闭</span>
                      <div class="ns-pill-strip" id="sleepTimerStrip">
                        <button type="button" class="ns-pill-chip is-active" data-sleep="off">关闭</button>
                        <button type="button" class="ns-pill-chip" data-sleep="chapter">播完本章</button>
                        <button type="button" class="ns-pill-chip" data-sleep="15">15分钟</button>
                        <button type="button" class="ns-pill-chip" data-sleep="30">30分钟</button>
                        <button type="button" class="ns-pill-chip" data-sleep="45">45分钟</button>
                        <button type="button" class="ns-pill-chip" data-sleep="60">60分钟</button>
                      </div>
                    </div>
                    <button type="button" class="ns-btn" id="btnOpenTtsConfig" style="width:100%;justify-content:space-between">
                      <span>配置朗读引擎</span>
                ${ICONS.chevronRight}
                    </button>
                  </div>

                  <!-- 卡片 2：自动翻页 -->
                  <div class="ns-card">
                    <div class="ns-card-head">
                      <span class="ns-card-title">${ICONS.autoPage}<span>自动翻页</span></span>
                      <button type="button" class="ns-switch" id="switchAutoTurn" role="switch" aria-checked="false"></button>
                    </div>
                    <div class="ns-setting-row">
                      <span class="ns-setting-label">间隔</span>
                      <input type="range" class="ns-range" id="rangeAutoInterval" min="3" max="30" step="1">
                      <span class="ns-setting-val" id="valAutoInterval">8秒</span>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <div class="ns-dock-row">
              <button type="button" class="ns-dock-btn" id="dockChapters" data-dock="drawer" aria-controls="drawer">${ICONS.list}<span>章节列表</span></button>
              <button type="button" class="ns-dock-btn" id="dockTheme" data-dock="theme" aria-controls="themeSheet">${ICONS.sun}<span>白天</span></button>
              <button type="button" class="ns-dock-btn" id="dockTypography" data-dock="typography" aria-controls="typographySheet">${ICONS.type}<span>排版设置</span></button>
              <button type="button" class="ns-dock-btn" id="dockFeatures" data-dock="features" aria-controls="featuresSheet">${ICONS.sliders}<span>功能设置</span></button>
            </div>
          </footer>
        </div>

        <!-- 弹窗遮罩 -->
        <div class="ns-modal-mask" id="modalMask"></div>

        <section class="ns-sheet ns-sheet-full" id="settingsSheet">
          <div class="ns-sheet-head">
            <span class="ns-sheet-title">设置</span>
            <button type="button" class="ns-icon-btn" id="btnCloseSettings" aria-label="关闭">${ICONS.close}</button>
          </div>
          <div class="ns-sheet-body">
            <div class="ns-card">
              <div class="ns-card-head">
                <span class="ns-card-title">书库与存储</span>
                <span class="ns-card-badge" id="novelsCount"></span>
              </div>
              <div class="ns-row-between">
                <code id="currentNovelsRoot"></code>
                <div class="ns-row-gap ns-root-actions">
                  <button type="button" class="ns-icon-btn ns-root-open-btn" id="btnOpenNovelsRoot" title="打开书库文件夹" aria-label="打开书库文件夹">${ICONS.folder}</button>
                  <button type="button" class="ns-btn ns-btn-sm" id="btnCopyNovelsRoot">复制</button>
                </div>
              </div>
              <label class="ns-field"><span class="ns-field-label">书库路径</span>
                <input type="text" class="ns-input" id="inputNovelsRoot" autocomplete="off" spellcheck="false">
              </label>
              <div class="ns-setting-row">
                <label for="switchMigrate">自动迁移现有书籍</label>
                <button type="button" class="ns-switch is-on" id="switchMigrate" role="switch" aria-checked="true"></button>
              </div>
              <div class="ns-row-gap">
                <button type="button" class="ns-btn ns-btn-accent" id="btnApplyNovelsRoot">应用路径</button>
                <button type="button" class="ns-btn" id="btnResetNovelsRoot">恢复默认</button>
              </div>
              <span class="ns-field-label">开启迁移会自动把现有书籍移到新目录（同名书跳过不覆盖）；若此前已绑定过方舟项目，旧项目工作区仍指原路径。</span>
            </div>
            <div class="ns-card">
              <span class="ns-card-title">启动与导入</span>
              ${settingSwitch("autoOpenLastRead", "自动打开上次阅读文件")}
              ${settingSwitch("autoBindProjectOnImport", "导入时自动绑定方舟项目")}
              ${settingSwitch("autoSplitTxtOnImport", "导入 TXT 自动识别分章")}
            </div>
            <div class="ns-card">
              <span class="ns-card-title">书架外观与排序</span>
              ${settingSegment("shelfSort", "书架排序方式", { lastRead: "最近阅读", updatedAt: "最近更新", title: "书名" })}
              ${settingSegment("shelfDensity", "书架显示密度", { standard: "标准", compact: "紧凑" })}
              ${settingSwitch("shelfShowMeta", "封面显示进度与字数")}
            </div>
            <div class="ns-card">
              <span class="ns-card-title">阅读交互与同步</span>
              ${settingSegment("tapZoneMode", "点击翻页热区", { classic: "左退右进", bothNext: "两侧全进", swipeOnly: "仅滑屏" })}
              ${settingSwitch("confirmDeleteSelection", "选中「删除」前二次确认")}
              ${settingSwitch("swipeDownBookmark", "分页下滑快捷加书签")}
              ${settingSwitch("crossDeviceSync", "跨端实时同步阅读画面")}
            </div>
            <button type="button" class="ns-btn" id="btnResetPrefs">重置阅读与书架偏好</button>
          </div>
        </section>

        <!-- 左侧 295px 章节 / 书签抽屉 -->
        <aside class="ns-drawer" id="drawer">
          <div class="ns-drawer-head">
            <div class="ns-drawer-book" id="drawerBookTitle">当前书目</div>
            <div class="ns-drawer-sub" id="drawerMeta">共 0 章 · 0 个书签</div>
            <div class="ns-seg" id="drawerSeg">
              <button type="button" class="ns-seg-btn is-active" data-tab="chapters">章节</button>
              <button type="button" class="ns-seg-btn" data-tab="bookmarks">书签</button>
            </div>
            <div class="ns-drawer-filter" id="drawerFilterWrap">
              <input type="search" class="ns-input" id="drawerFilterInput" placeholder="快速过滤章节名...">
            </div>
          </div>
          <div class="ns-drawer-list" id="drawerList"></div>
        </aside>

        <!-- 搜全文与全局替换 Sheet -->
        <section class="ns-sheet ns-sheet-full" id="searchSheet">
          <div class="ns-sheet-head">
            <span class="ns-sheet-title">搜全文与全局替换</span>
            <div class="ns-sheet-head-actions">
              <button type="button" class="ns-btn ns-btn-sm" id="btnToggleReplace">全局替换</button>
              <button type="button" class="ns-icon-btn" id="btnCloseSearch" aria-label="关闭">${ICONS.close}</button>
            </div>
          </div>
          <div class="ns-sheet-body">
            <div class="ns-search-row">
              <input type="search" class="ns-input" id="searchQueryInput" placeholder="输入全文检索关键词...">
              <button type="button" class="ns-btn ns-btn-accent" id="btnRunSearch">搜索</button>
            </div>
            <div class="ns-card" id="replaceCard" style="display:none">
              <div class="ns-field">
                <span class="ns-field-label">替换为（将直接写回磁盘 TXT 文件）</span>
                <div class="ns-row-gap">
                  <input type="text" class="ns-input" id="replaceTargetInput" placeholder="输入替换后的文本（留空即删除）">
                  <button type="button" class="ns-btn ns-btn-danger" id="btnRunReplaceAll">全部替换</button>
                </div>
              </div>
            </div>
            <div id="searchStat" style="font-size:12px;color:var(--text-secondary)"></div>
            <div id="searchResultList" style="display:flex;flex-direction:column;gap:8px"></div>
          </div>
        </section>

        <!-- 朗读引擎配置 Sheet（二级弹窗：系统语音 / Fish 官方 / 自建接口） -->
        <section class="ns-sheet ns-sheet-full is-sub" id="ttsConfigSheet">
          <div class="ns-sheet-head">
            <span class="ns-sheet-title">配置朗读引擎</span>
            <button type="button" class="ns-icon-btn" id="btnCloseTtsConfig" aria-label="关闭">${ICONS.close}</button>
          </div>
          <div class="ns-sheet-body">
            <div class="ns-seg" id="ttsModeSeg">
              <button type="button" class="ns-seg-btn" data-tts-mode="system">系统语音</button>
              <button type="button" class="ns-seg-btn" data-tts-mode="fish">Fish 官方</button>
              <button type="button" class="ns-seg-btn" data-tts-mode="custom">自建接口</button>
            </div>

            <!-- 系统语音 -->
            <div id="ttsPaneSystem" class="ns-card">
              <div class="ns-row-between">
                <span class="ns-field-label">选择系统音色（优先中文）</span>
                <button type="button" class="ns-btn ns-btn-sm ns-btn-accent" id="btnTestSystemVoice">试听</button>
              </div>
              <div class="ns-voice-list" id="systemVoiceList"></div>
            </div>

            <!-- Fish 官方 -->
            <div id="ttsPaneFish" class="ns-card" style="display:none">
              <div class="ns-field">
                <span class="ns-field-label">API URL</span>
                <input type="url" class="ns-input" id="inputFishUrl" placeholder="https://api.fish.audio">
              </div>
              <div class="ns-field">
                <span class="ns-field-label">API Key</span>
                <input type="password" class="ns-input" id="inputFishKey" placeholder="输入 Fish Audio API Key">
              </div>
              <div class="ns-field">
                <span class="ns-field-label">模型</span>
                <select class="ns-select" id="selectFishModel" aria-label="Fish 引擎"></select>
                <input class="ns-input" id="customFishModel" placeholder="输入自定义模型 ID" hidden>
              </div>
              <button type="button" class="ns-btn" id="btnFetchFish">拉取最新模型与音色</button>
              <div id="fishResults" hidden>
                <div class="ns-row-gap">
                  <input type="search" class="ns-input" id="fishQuery" placeholder="筛选名称、作者或 ID">
                  <select class="ns-select" id="fishLanguage" aria-label="音色语言"></select>
                </div>
                <div class="ns-voice-list" id="fishVoiceList"></div>
              </div>
              <div class="ns-field">
                <span class="ns-field-label">音色 Reference ID</span>
                <input type="text" class="ns-input" id="inputFishRefId" placeholder="输入 reference_id（可留空用默认）">
              </div>
              <div class="ns-row-gap">
                <button type="button" class="ns-btn ns-btn-accent" id="btnTestFishVoice" style="flex:1">试听当前配置</button>
                <button type="button" class="ns-btn" id="btnSaveFishConfig">保存配置</button>
              </div>
              <div class="ns-field" style="margin-top:4px">
                <span class="ns-field-label">音色预设管理</span>
                <div class="ns-row-gap">
                  <input type="text" class="ns-input" id="inputFishPresetName" placeholder="预设名称">
                  <button type="button" class="ns-btn" id="btnAddFishPreset">存为预设</button>
                </div>
                <div class="ns-voice-list" id="fishPresetList"></div>
              </div>
            </div>

            <!-- 自建接口 -->
            <div id="ttsPaneCustom" class="ns-card" style="display:none">
              <div class="ns-field">
                <span class="ns-field-label">Base URL（自动拼接 /v1/tts）</span>
                <input type="url" class="ns-input" id="inputCustomUrl" placeholder="http://127.0.0.1:8080">
              </div>
              <div class="ns-field">
                <span class="ns-field-label">API Key（可选）</span>
                <input type="password" class="ns-input" id="inputCustomKey" placeholder="可选鉴权密钥">
              </div>
              <div class="ns-field">
                <span class="ns-field-label">音色 / Reference ID（可选）</span>
                <input type="text" class="ns-input" id="inputCustomVoice" placeholder="音色名称或 ID">
              </div>
              <div class="ns-row-gap">
                <button type="button" class="ns-btn ns-btn-accent" id="btnTestCustomVoice" style="flex:1">试听</button>
                <button type="button" class="ns-btn" id="btnSaveCustomConfig">保存配置</button>
              </div>
            </div>
          </div>
        </section>

        <!-- 手动修改正文 Sheet (ManualEditSheet) -->
        <section class="ns-sheet ns-sheet-full" id="editSheet">
          <div class="ns-sheet-head">
            <button type="button" class="ns-btn ns-btn-sm" id="btnEditCancel">取消</button>
            <span class="ns-sheet-title">修改选中正文</span>
            <button type="button" class="ns-btn ns-btn-sm ns-btn-accent" id="btnEditSave">保存回写</button>
          </div>
          <div class="ns-sheet-body">
            <textarea class="ns-textarea" id="editTextarea" style="flex:1;min-height:260px"></textarea>
            <div class="ns-row-between" style="font-size:12px;color:var(--text-secondary)">
              <span id="editOriginalCount">原文 0 字</span>
              <span id="editNewCount">当前 0 字</span>
            </div>
          </div>
        </section>

        <!-- 居中二次确认对话框 -->
        <div class="ns-dialog-wrap" id="confirmDialog">
          <div class="ns-dialog">
            <div class="ns-dialog-title" id="confirmTitle">确认操作</div>
            <div class="ns-dialog-msg" id="confirmMsg"></div>
            <div class="ns-dialog-actions">
              <button type="button" class="ns-btn" id="btnConfirmCancel">取消</button>
              <button type="button" class="ns-btn ns-btn-danger" id="btnConfirmOk">确认</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;

  const $ = (id) => shadow.getElementById(id);

  // 样式加载状态追踪（杜绝 FOUC 闪屏）
  let cssLoaded = false;
  const cssLinkEl = $("nsReaderCss");
  const cssLoadedPromise = new Promise((resolve) => {
    const done = () => {
      cssLoaded = true;
      resolve();
    };
    if (!cssLinkEl) {
      done();
      return;
    }
    if (cssLinkEl.sheet) {
      done();
      return;
    }
    cssLinkEl.addEventListener("load", done, { once: true });
    cssLinkEl.addEventListener("error", done, { once: true });
    setTimeout(done, 600);
  });

  function showHost(interactive = true) {
    clearTimeout(closeHideTimer);
    hostEl.style.display = "block";
    hostEl.style.visibility = "visible";
    hostEl.style.opacity = "1";
    hostEl.style.pointerEvents = interactive ? "auto" : "none";
  }

  function hideHost() {
    clearTimeout(closeHideTimer);
    hostEl.style.display = "none";
    hostEl.style.visibility = "hidden";
    hostEl.style.opacity = "0";
    hostEl.style.pointerEvents = "none";
  }

  const el = {
    root: $("root"),
    backdrop: $("backdrop"),
    shell: $("shell"),
    toast: $("toast"),
    stage: $("stage"),
    pagedStage: $("pagedStage"),
    pageUnder: $("pageUnder"),
    pageCurrent: $("pageCurrent"),
    underHeaderTitle: $("underHeaderTitle"),
    underBookmarkFlag: $("underBookmarkFlag"),
    underContent: $("underContent"),
    underFooter: $("underFooter"),
    curHeaderTitle: $("curHeaderTitle"),
    curBookmarkFlag: $("curBookmarkFlag"),
    curContent: $("curContent"),
    curFooter: $("curFooter"),
    curlBack: $("curlBack"),
    curlBackFace: $("curlBackFace"),
    curlBackMirror: $("curlBackMirror"),
    curlFoldShadow: $("curlFoldShadow"),
    scrollStage: $("scrollStage"),
    scrollInner: $("scrollInner"),
    scrollFooter: $("scrollFooter"),
    emptyState: $("emptyState"),
    measureBox: $("measureBox"),

    selOverlay: $("selOverlay"),
    selHandleStart: $("selHandleStart"),
    selHandleEnd: $("selHandleEnd"),
    selBubble: $("selBubble"),

    // 底部互斥悬浮条
    searchNavBar: $("searchNavBar"),
    searchNavCount: $("searchNavCount"),
    ttsBar: $("ttsBar"),
    ttsBarModeText: $("ttsBarModeText"),
    ttsBarProgress: $("ttsBarProgress"),
    ttsBarFill: $("ttsBarFill"),
    btnTtsToggle: $("btnTtsToggle"),
    ttsPill: $("ttsPill"),
    ttsPillText: $("ttsPillText"),
    ttsPillProg: $("ttsPillProg"),
    btnTtsPillToggle: $("btnTtsPillToggle"),
    autoTurnPill: $("autoTurnPill"),
    autoTurnText: $("autoTurnText"),
    btnAutoTurnPause: $("btnAutoTurnPause"),

    // 悬浮顶底栏
    overlay: $("overlay"),
    topBar: $("topBar"),
    overlayMiddle: $("overlayMiddle"),
    bottomBar: $("bottomBar"),
    topBookTitle: $("topBookTitle"),
    topChapterTitle: $("topChapterTitle"),
    dockTheme: $("dockTheme"),
    pageSlider: $("pageSlider"),
    sliderPreview: $("sliderPreview"),
    btnPrevChapter: $("btnPrevChapter"),
    btnNextChapter: $("btnNextChapter"),

    // 弹窗与抽屉
    modalMask: $("modalMask"),
    drawer: $("drawer"),
    drawerBookTitle: $("drawerBookTitle"),
    drawerMeta: $("drawerMeta"),
    drawerFilterWrap: $("drawerFilterWrap"),
    drawerFilterInput: $("drawerFilterInput"),
    drawerList: $("drawerList"),

    // 书架页与内嵌批注页
    shelfPage: $("shelfPage"),
    shelfHeading: $("shelfHeading"),
    shelfHeadActions: $("shelfHeadActions"),
    btnShelfBackChat: $("btnShelfBackChat"),
    btnShelfSearchToggle: $("btnShelfSearchToggle"),
    btnShelfReview: $("btnShelfReview"),
    btnShelfMore: $("btnShelfMore"),
    shelfMoreMenu: $("shelfMoreMenu"),
    menuImportBook: $("menuImportBook"),
    menuBatchMode: $("menuBatchMode"),
    menuThemeToggle: $("menuThemeToggle"),
    settingsSheet: $("settingsSheet"),
    shelfSearchBar: $("shelfSearchBar"),
    shelfSearchInput: $("shelfSearchInput"),
    btnShelfSearchClose: $("btnShelfSearchClose"),
    importProgressTip: $("importProgressTip"),
    importFileInput: $("importFileInput"),
    shelfGridWrap: $("shelfGridWrap"),
    shelfGrid: $("shelfGrid"),
    shelfBatchBar: $("shelfBatchBar"),
    btnBatchSelectAll: $("btnBatchSelectAll"),
    btnBatchPin: $("btnBatchPin"),
    btnBatchDelete: $("btnBatchDelete"),
    btnBatchDone: $("btnBatchDone"),
    reviewPage: $("reviewPage"),
    reviewFrame: $("reviewFrame"),
    chapterReviewPage: $("chapterReviewPage"),
    chapterReviewFrame: $("chapterReviewFrame"),

    searchSheet: $("searchSheet"),
    searchQueryInput: $("searchQueryInput"),
    replaceCard: $("replaceCard"),
    replaceTargetInput: $("replaceTargetInput"),
    searchStat: $("searchStat"),
    searchResultList: $("searchResultList"),


    rangeFontSize: $("rangeFontSize"),
    valFontSize: $("valFontSize"),
    rangeLineSpacing: $("rangeLineSpacing"),
    valLineSpacing: $("valLineSpacing"),
    rangeParaSpacing: $("rangeParaSpacing"),
    valParaSpacing: $("valParaSpacing"),
    rangePadX: $("rangePadX"),
    valPadX: $("valPadX"),
    switchIndent: $("switchIndent"),
    switchPaperTexture: $("switchPaperTexture"),


    featTtsModeLabel: $("featTtsModeLabel"),
    btnFeatTtsStart: $("btnFeatTtsStart"),
    rangeTtsRate: $("rangeTtsRate"),
    valTtsRate: $("valTtsRate"),
    switchAutoTurn: $("switchAutoTurn"),
    rangeAutoInterval: $("rangeAutoInterval"),
    valAutoInterval: $("valAutoInterval"),

    ttsConfigSheet: $("ttsConfigSheet"),
    ttsPaneSystem: $("ttsPaneSystem"),
    ttsPaneFish: $("ttsPaneFish"),
    ttsPaneCustom: $("ttsPaneCustom"),
    systemVoiceList: $("systemVoiceList"),
    inputFishUrl: $("inputFishUrl"),
    inputFishKey: $("inputFishKey"),
    selectFishModel: $("selectFishModel"),
    inputFishRefId: $("inputFishRefId"),
    inputFishPresetName: $("inputFishPresetName"),
    fishPresetList: $("fishPresetList"),
    inputCustomUrl: $("inputCustomUrl"),
    inputCustomKey: $("inputCustomKey"),
    inputCustomVoice: $("inputCustomVoice"),

    editSheet: $("editSheet"),
    editTextarea: $("editTextarea"),
    editOriginalCount: $("editOriginalCount"),
    editNewCount: $("editNewCount"),

    confirmDialog: $("confirmDialog"),
    confirmTitle: $("confirmTitle"),
    confirmMsg: $("confirmMsg"),
  };

  // ==================== 3. 基础工具与状态持久化 ====================
  function showToast(msg, ms = 1500) {
    el.toast.textContent = String(msg || "");
    el.toast.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.toast.classList.remove("is-visible"), ms);
  }

  function showConfirm(title, message, onOk) {
    clearSelection();
    el.confirmTitle.textContent = title;
    el.confirmMsg.textContent = message;
    confirmCallback = onOk;
    el.confirmDialog.classList.add("is-open");
  }

  function closeConfirm() {
    el.confirmDialog.classList.remove("is-open");
    confirmCallback = null;
  }

  function cacheKey(novelId, chapterId) {
    return `${novelId}::${chapterId}`;
  }

  function isScrollMode() {
    return state.prefs.pageTransition === "scroll";
  }

  function currentNovelTitle() {
    const found = state.novels.find((n) => n.id === state.currentNovelId);
    return found?.title || state.currentNovelId || "奶龙小说工坊";
  }

  function persistState(partial) {
    return api("saveReadingState", { partial }).then((res) => {
      if (res.state) {
        if (Array.isArray(res.state.bookmarks)) state.bookmarks = res.state.bookmarks;

      }
      return res;
    }).catch(() => {});
  }

  // 音色与密钥单独保存，不随跨端快照传输，也不在调整排版时覆盖其他端的新配置。
  function scheduleTtsSave() {
    clearTimeout(prefsSaveTimer);
    prefsSaveTimer = setTimeout(() => {
      persistState({ ttsConfig: { ...state.ttsConfig } });
    }, 260);
  }

  function scheduleProgressSave(scrolling = false) {
    if (state.view !== "reader" || !state.chapter) return;
    state.progressMap[state.currentNovelId] = {
      chapterId: state.currentChapterId, charOffset: state.charOffset,
      scrollRatio: isScrollMode() ? state.scrollRatio : null, updatedAt: Date.now(),
    };
    scheduleLiveSync(scrolling);
  }

  function sendLiveState() {
    liveQueued = false;
    clearTimeout(liveTimer);
    liveTimer = null;
    if (disposed || !state.open || !state.overviewLoaded || state.view === "chapterReview") return;
    lastSentAt = performance.now();
    return api("syncLiveState", {
      broadcast: state.prefs.crossDeviceSync !== false,
      clientId, seq: ++seq, view: state.view, novelId: state.currentNovelId, chapterId: state.currentChapterId,
      charOffset: state.charOffset, pageIndex: state.pageIndex, scrollRatio: isScrollMode() ? state.scrollRatio : null,
      overlayOpen: state.overlayOpen, dockPanel: state.dockPanel, activeModal: state.activeModal === "drawer" ? "drawer" : "",
      prefs: { ...state.prefs },
    }).then(({ updatedAt }) => {
      if (updatedAt) {
        lastUpdatedAt = Math.max(lastUpdatedAt, updatedAt);
        needsLiveBaseline = false;
      }
    })
      .catch(e => { if (state.activeModal === "settings") showToast(e.message); });
  }

  // 远程网关不转发 readerSync；直连推送与增量查询共用同一个时间戳去重。
  const canPollLive = () => !disposed && state.open && !document.hidden && state.overviewLoaded && state.prefs.crossDeviceSync !== false;

  async function pollLiveState() {
    if (pollInFlight || !canPollLive()) return;
    pollInFlight = true;
    try {
      const res = await api("getLiveState", { sinceUpdatedAt: lastUpdatedAt });
      if (!canPollLive()) return;
      if (needsLiveBaseline) {
        lastUpdatedAt = Math.max(lastUpdatedAt, res.updatedAt || 0);
        needsLiveBaseline = false;
      } else if (res.changed && res.liveState) {
        await receiveLiveState(res.liveState);
      }
    } catch {} finally {
      pollInFlight = false;
    }
  }

  function syncLivePoller() {
    if (canPollLive()) {
      livePoller ??= setInterval(pollLiveState, 1500);
    } else {
      clearInterval(livePoller);
      livePoller = null;
    }
  }

  // 同一点击引发的主题、面板、菜单变化合成一个快照。只有连续滚动限频。
  function scheduleLiveSync(scrolling = false) {
    if (!state.open || applyingRemoteSync || liveQueued || disposed) return;
    const delay = 120 - (performance.now() - lastSentAt);
    if (scrolling && delay > 0) {
      liveTimer ??= setTimeout(sendLiveState, delay);
      return;
    }
    liveQueued = true;
    queueMicrotask(() => { if (liveQueued) sendLiveState(); });
  }

  async function applyLiveState(data) {
    const { view, novelId, chapterId, charOffset, scrollRatio, prefs } = data;
    // 批注只跟随配色和纸纹，保留本机章节、排版和返回位置。
    if (chapterReviewActive()) {
      const { theme, themePair, paperTexture } = prefs;
      if (theme !== state.prefs.theme || themePair !== state.prefs.themePair || paperTexture !== state.prefs.paperTexture) {
        Object.assign(state.prefs, { theme, themePair, paperTexture });
        syncTheme();
        applyPrefs(false);
      }
      return;
    }
    const layoutChanged = ["fontSize", "lineSpacing", "paragraphSpacing", "horizontalPadding", "firstLineIndent", "pageTransition"]
      .some(key => prefs[key] !== state.prefs[key]);
    if (JSON.stringify(prefs) !== JSON.stringify(state.prefs)) {
      state.prefs = { ...DEFAULT_PREFS, ...prefs, crossDeviceSync: state.prefs.crossDeviceSync };
      syncTheme();
      applyPrefs(false);
      if (layoutChanged) pageCache.clear();
    }
    if (view !== "reader" || !novelId) {
      if (state.view !== view || view === "shelf") {
        await setView(view, { waitReady: view === "review" && el.root.classList.contains("is-booting") });
      }
      return;
    }
    const opts = { targetOffset: charOffset, targetRatio: scrollRatio };
    if (state.currentNovelId !== novelId || !state.chapter || state.view !== "reader") {
      await openNovel(novelId, chapterId, opts);
    } else if (isScrollMode() && !layoutChanged && scrollSection(chapterId)) {
      if (state.currentChapterId !== chapterId || scrollRatio !== state.scrollRatio) {
        activateSection(scrollSection(chapterId));
        scrollToRatio(scrollRatio);
      }
    } else if (state.currentChapterId !== chapterId) {
      await openChapter(novelId, chapterId, opts);
    } else if (layoutChanged) {
      renderCurrentChapter(charOffset, opts);
    } else if (!isScrollMode() && charOffset !== state.charOffset) {
      // 不同屏幕每页字数不一，以正文锚点定位而不是硬套对端页码。
      commitResolvedTarget({ sameChapter: true, pageIndex: findPageIndexByOffset(state.pages, charOffset) });
    }
    if (chapterReviewActive()) return; // 异步读章期间可能已进入批注。
    if (state.view !== "reader") await setView("reader");
    state.charOffset = charOffset;
    if (chapterId) state.progressMap[novelId] = { chapterId, charOffset, scrollRatio, updatedAt: data.updatedAt };
    if (state.activeModal === "drawer" && !data.activeModal) closeModals();
    setOverlay(data.overlayOpen);
    if (state.dockPanel !== data.dockPanel) setDockPanel(data.dockPanel);
    if (data.activeModal === "drawer" && state.activeModal !== "drawer") openModal("drawer");
    updateHeaderAndSlider();
    resetAutoTurnCountdown();
  }

  async function receiveLiveState(data, restore = false) {
    if (state.prefs.crossDeviceSync === false) return;
    if (disposed || !state.open || !state.overviewLoaded || !data || data.updatedAt < lastUpdatedAt) return;
    if (!restore && data.updatedAt === lastUpdatedAt) return;
    lastUpdatedAt = data.updatedAt;
    needsLiveBaseline = false;
    if (!restore && data.clientId === clientId) return;
    clearTimeout(liveTimer);
    liveTimer = null;
    liveQueued = false;
    pendingRemote = data;
    if (applyingRemoteSync) return;
    applyingRemoteSync = true;
    try {
      // 异步读章期间只保留最新一帧，不并发切书。
      while (pendingRemote && state.open && !disposed && state.prefs.crossDeviceSync !== false) {
        const next = pendingRemote;
        pendingRemote = null;
        try { await applyLiveState(next); } catch (e) { showToast(e.message); }
      }
    } finally {
      applyingRemoteSync = false;
    }
  }

  function layoutSignature() {
    const rect = el.curContent.getBoundingClientRect();
    const w = Math.max(160, Math.floor(rect.width || window.innerWidth - state.prefs.horizontalPadding * 2));
    const h = Math.max(160, Math.floor(rect.height || window.innerHeight - 90));
    const p = state.prefs;
    return `${w}x${h}|${p.fontSize}|${p.lineSpacing}|${p.paragraphSpacing}|${p.horizontalPadding}|${p.firstLineIndent ? 1 : 0}`;
  }

  // ==================== 4. 主题与排版应用 ====================
  const paperGrains = {};
  function syncPaper() {
    const { paperTexture, theme } = state.prefs;
    el.root.dataset.paper = String(!!paperTexture);
    if (!paperTexture) return;
    if (!paperGrains[theme]) {
      const canvas = document.createElement("canvas");
      canvas.width = canvas.height = 96;
      const pen = canvas.getContext("2d");
      pen.fillStyle = theme === "light" ? "rgb(42,32,20)" : "rgb(255,248,236)";
      for (let i = 0; i < 96 * 96; i++) {
        pen.globalAlpha = Math.random();
        pen.fillRect(i % 96, Math.floor(i / 96), 1, 1);
      }
      paperGrains[theme] = `url("${canvas.toDataURL()}")`;
    }
    el.root.style.setProperty("--paper-grain", paperGrains[theme]);
  }

  function syncTheme() {
    const { theme, themePair } = state.prefs;
    const isLight = theme === "light";
    el.root.dataset.theme = theme;
    el.root.dataset.themePair = themePair;
    syncPaper();
    const icon = isLight ? ICONS.moon : ICONS.sun;
    const label = isLight ? "夜间" : "白天";
    el.dockTheme.innerHTML = `${icon}<span>${label}</span>`;
    el.menuThemeToggle.innerHTML = `${icon}<span>日夜切换</span>`;
    for (const btn of el.bottomBar.querySelectorAll("[data-pair]")) {
      btn.setAttribute("aria-pressed", String(btn.dataset.pair === themePair));
    }

    // 从同一套 CSS 变量取色，批注 iframe 与外层面板不另维护色板。
    const style = getComputedStyle(el.root);
    const bgCanvas = style.getPropertyValue("--bg-canvas").trim();
    if (bgCanvas) {
      try {
        localStorage.setItem("ns_last_canvas", bgCanvas);
        localStorage.setItem("ns_last_theme", theme);
      } catch {}
    }
    if (isPanel) {
      const root = document.documentElement;
      root.dataset.theme = theme;
      root.dataset.themePair = themePair;
      root.style.setProperty("--bg-canvas", bgCanvas);
      root.style.colorScheme = theme;
    }
    if (loadedReviewFrames.size) {
      const palette = {};
      for (const key of ["--bg-canvas", "--bg-surface", "--bg-elevated", "--bg-active", "--text-primary", "--text-secondary", "--accent", "--scrollbar-thumb", "--scrollbar-thumb-hover"]) {
        palette[key] = style.getPropertyValue(key);
      }
      const safe = getComputedStyle(el.drawer);
      palette["--safe-top"] = safe.paddingTop;
      palette["--safe-bottom"] = safe.paddingBottom;
      for (const frame of loadedReviewFrames) frame.contentWindow.postMessage({ type: "ns-theme", theme, themePair, palette }, "*");
    }
    if (state.open) syncSystemBars(true);
  }

  function changeTheme(theme, themePair = state.prefs.themePair) {
    state.prefs.theme = theme;
    state.prefs.themePair = themePair;
    syncTheme();
    scheduleLiveSync();
  }

  function toggleTheme() {
    changeTheme(state.prefs.theme === "dark" ? "light" : "dark");
  }

  function applyPrefs(reRender = true) {
    const p = state.prefs;
    syncShelfSettings();
    el.root.style.setProperty("--font-size", `${p.fontSize}px`);
    el.root.style.setProperty("--line-spacing", `${p.lineSpacing}px`);
    el.root.style.setProperty("--para-spacing", `${p.paragraphSpacing}px`);
    el.root.style.setProperty("--pad-x", `${p.horizontalPadding}px`);
    el.stage.setAttribute("data-mode", p.pageTransition);

    // 同步排版控件值
    el.rangeFontSize.value = String(p.fontSize);
    el.valFontSize.textContent = `${p.fontSize}px`;
    el.rangeLineSpacing.value = String(p.lineSpacing);
    el.valLineSpacing.textContent = `${p.lineSpacing}px`;
    el.rangeParaSpacing.value = String(p.paragraphSpacing);
    el.valParaSpacing.textContent = `${p.paragraphSpacing}px`;
    el.rangePadX.value = String(p.horizontalPadding);
    el.valPadX.textContent = `${p.horizontalPadding}px`;
    el.switchIndent.classList.toggle("is-on", !!p.firstLineIndent);
    el.switchIndent.setAttribute("aria-checked", String(!!p.firstLineIndent));
    el.switchPaperTexture.classList.toggle("is-on", !!p.paperTexture);
    el.switchPaperTexture.setAttribute("aria-checked", String(!!p.paperTexture));
    syncPaper();
    el.root.style.setProperty("--paper-image", `url("/api/plugins/${encodeURIComponent(pluginId)}/asset/paperbook-bg.jpg")`);

    shadow.querySelectorAll("#transitionSeg [data-mode]").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.mode === p.pageTransition);
    });

    // 功能设置控件
    el.switchAutoTurn.classList.toggle("is-on", !!p.autoPageTurnEnabled);
    el.switchAutoTurn.setAttribute("aria-checked", String(!!p.autoPageTurnEnabled));
    el.rangeAutoInterval.value = String(p.autoPageTurnInterval);
    el.valAutoInterval.textContent = `${p.autoPageTurnInterval}秒`;

    if (reRender && state.chapter) {
      renderCurrentChapter(state.charOffset);
    }
    syncAutoTurnEngine();
    updateBottomFloats();
  }

  function applyTtsConfigUI() {
    const c = state.ttsConfig;
    const modeNames = { system: "系统语音", fish: "Fish 官方", custom: "自建接口" };
    const shortNames = { system: "系统", fish: "Fish", custom: "自建" };
    el.featTtsModeLabel.textContent = modeNames[c.mode] || "系统语音";
    el.ttsBarModeText.textContent = modeNames[c.mode] || "系统语音";
    el.ttsPillText.textContent = shortNames[c.mode] || "系统";

    el.rangeTtsRate.value = String(c.rate);
    el.valTtsRate.textContent = `${Number(c.rate).toFixed(2)}x`;

    shadow.querySelectorAll("#ttsModeSeg [data-tts-mode]").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.ttsMode === c.mode);
    });
    el.ttsPaneSystem.style.display = c.mode === "system" ? "flex" : "none";
    el.ttsPaneFish.style.display = c.mode === "fish" ? "flex" : "none";
    el.ttsPaneCustom.style.display = c.mode === "custom" ? "flex" : "none";

    el.inputFishUrl.value = c.fishApiUrl || "https://api.fish.audio";
    el.inputFishKey.value = c.fishApiKey || "";
    showFishModel(c.fishModel || DEFAULT_TTS_CONFIG.fishModel);
    el.inputFishRefId.value = c.fishReferenceId || "";
    el.inputCustomUrl.value = c.customBaseUrl || "";
    el.inputCustomKey.value = c.customApiKey || "";
    el.inputCustomVoice.value = c.customVoice || "";

    renderFishPresets();
    renderSystemVoices();
  }

  // ==================== 5. 离屏精确分页引擎 ====================
  function buildSliceElement(slice, isTitle = false) {
    const div = document.createElement("div");
    if (isTitle || slice.isHeading) {
      div.className = "ns-chap-heading";
      div.textContent = slice.text;
      return div;
    }
    if (slice.isBlank) {
      div.className = "ns-para is-blank";
      return div;
    }
    div.className = "ns-para" + (state.prefs.firstLineIndent && slice.isFirstSlice ? " is-indent" : "");
    div.textContent = slice.text;
    return div;
  }

  function paginateChapter(chapter, paragraphs) {
    if (!chapter) return [];
    const sig = layoutSignature();
    const pKey = `${state.currentNovelId}::${chapter.id}::${sig}`;
    if (pageCache.has(pKey)) return pageCache.get(pKey);

    const rect = el.curContent.getBoundingClientRect();
    const padX = state.prefs.horizontalPadding;
    const availW = Math.max(160, (rect.width || window.innerWidth) - padX * 2);
    // 留出 6px 底部安全余量防止末行字符半截裁切
    const availH = Math.max(160, (rect.height || window.innerHeight - 96) - 8);

    const box = el.measureBox;
    box.style.width = `${availW}px`;
    box.innerHTML = "";

    const pages = [];
    let curSlices = [];
    let pageHasHeading = false;

    const commitPage = () => {
      if (!curSlices.length && !pageHasHeading) return;
      const start = curSlices.length ? curSlices[0].charStart : 0;
      const end = curSlices.length ? curSlices[curSlices.length - 1].charEnd : 0;
      pages.push({
        hasHeading: pageHasHeading,
        headingText: pageHasHeading ? chapter.title : "",
        slices: curSlices,
        charStart: start,
        charEnd: end,
      });
      curSlices = [];
      pageHasHeading = false;
      box.innerHTML = "";
    };

    // 检查正文首个非空段是否已自带章首标题行（对齐原版 NovelAGY 去重逻辑，且保持 charOffset 零漂移）
    const firstNonBlankIdx = paragraphs.findIndex((p) => !p.isBlank);
    const firstLineIsHeading =
      firstNonBlankIdx >= 0 && isChapterHeadingLine(paragraphs[firstNonBlankIdx].text, chapter.title);

    if (!firstLineIsHeading) {
      // 仅当正文首行不是章首标题时，才在最前面插入虚拟章标题
      const headNode = buildSliceElement({ text: chapter.title }, true);
      box.appendChild(headNode);
      pageHasHeading = true;
    }

    for (let i = 0; i < paragraphs.length; i++) {
      const p = paragraphs[i];
      if (p.isBlank) {
        // 避免页首堆叠空行
        if (!curSlices.length && !pageHasHeading) continue;
        const blankSlice = { paraIndex: p.index, text: "", charStart: p.charStart, charEnd: p.charEnd, isBlank: true, isFirstSlice: true };
        const node = buildSliceElement(blankSlice);
        box.appendChild(node);
        if (box.scrollHeight <= availH) {
          curSlices.push(blankSlice);
        } else {
          box.removeChild(node);
          commitPage();
        }
        continue;
      }

      const isHeadingPara = firstLineIsHeading && i === firstNonBlankIdx;
      let offsetInPara = 0;
      const fullText = p.text;
      while (offsetInPara < fullText.length) {
        const isFirstSlice = offsetInPara === 0;
        const remainText = fullText.slice(offsetInPara);
        const testSlice = {
          paraIndex: p.index,
          text: remainText,
          charStart: p.charStart + offsetInPara,
          charEnd: p.charEnd,
          isBlank: false,
          isFirstSlice,
          isHeading: isHeadingPara,
        };
        const node = buildSliceElement(testSlice);
        box.appendChild(node);

        if (box.scrollHeight <= availH) {
          curSlices.push(testSlice);
          offsetInPara = fullText.length;
          break;
        }

        // 当前页放不下整段，用二分法求最大可容纳字符数
        let lo = 1;
        let hi = remainText.length - 1;
        let best = 0;
        while (lo <= hi) {
          const mid = (lo + hi) >> 1;
          node.textContent = remainText.slice(0, mid);
          if (box.scrollHeight <= availH) {
            best = mid;
            lo = mid + 1;
          } else {
            hi = mid - 1;
          }
        }

        if (best <= 0) {
          box.removeChild(node);
          if (curSlices.length > 0 || pageHasHeading) {
            commitPage();
            continue;
          }
          // 极端情况单字都超限，强制放至少 1 个字符避免死循环
          best = 1;
          node.textContent = remainText.slice(0, best);
          box.appendChild(node);
        }

        const chunkText = remainText.slice(0, best);
        curSlices.push({
          paraIndex: p.index,
          text: chunkText,
          charStart: p.charStart + offsetInPara,
          charEnd: p.charStart + offsetInPara + best,
          isBlank: false,
          isFirstSlice,
          isHeading: isHeadingPara,
        });
        offsetInPara += best;
        commitPage();
      }
    }

    if (curSlices.length || pageHasHeading || !pages.length) commitPage();
    box.innerHTML = "";
    pageCache.set(pKey, pages);
    return pages;
  }

  function findPageIndexByOffset(pages, charOffset) {
    if (!pages.length) return 0;
    const off = Math.max(0, charOffset || 0);
    for (let i = 0; i < pages.length; i++) {
      if (off < pages[i].charEnd || off === pages[i].charStart) return i;
    }
    return pages.length - 1;
  }

  // ==================== 6. 正文渲染（搜索 / TTS 高亮） ====================
  function renderHighlightedText(text, charStart, highlights) {
    if (!text) return "";
    const charEnd = charStart + text.length;
    const segs = [];
    for (const h of highlights) {
      const s = Math.max(charStart, h.start);
      const e = Math.min(charEnd, h.end);
      if (s < e) segs.push({ start: s - charStart, end: e - charStart, cls: h.cls });
    }
    if (!segs.length) return esc(text);

    // 按字符边界切割区间，按优先级合并样式
    const pts = new Set([0, text.length]);
    for (const s of segs) {
      pts.add(s.start);
      pts.add(s.end);
    }
    const sorted = [...pts].sort((a, b) => a - b);
    let html = "";
    for (let i = 0; i < sorted.length - 1; i++) {
      const a = sorted[i];
      const b = sorted[i + 1];
      const piece = esc(text.slice(a, b));
      let cls = "";
      for (const s of segs) {
        if (s.start <= a && s.end >= b) cls = s.cls;
      }
      html += cls ? `<span class="${cls}">${piece}</span>` : piece;
    }
    return html;
  }

  function collectActiveHighlights(chapterId) {
    const list = [];
    // TTS 当前句高亮
    if (!isScrollMode() && state.tts.active && state.currentChapterId === chapterId) {
      const p = state.paragraphs[state.tts.paraIndex];
      if (p && !p.isBlank) {
        list.push({ start: p.charStart, end: p.charEnd, cls: "ns-hl-tts" });
      }
    }
    // 搜索当前命中词高亮（最高可见度）
    if (state.searchNavActive && state.searchNavIndex >= 0) {
      const m = state.searchMatches[state.searchNavIndex];
      if (m && m.chapterId === chapterId && Number.isFinite(m.offset)) {
        list.push({ start: m.offset, end: m.offset + (m.length || state.searchQuery.length || 1), cls: "ns-hl-search" });
      }
    }
    return list;
  }

  function hasBookmarkOnRange(chapterId, start, end) {
    return state.bookmarks.some(
      (b) => b.novelId === state.currentNovelId && b.chapterId === chapterId && b.charOffset >= start && b.charOffset <= Math.max(start, end)
    );
  }

  // 目录变更时构建一次；翻页、滚动和预览页只需按章节 ID 查表。
  function setChapters(chapters) {
    state.chapters = chapters;
    state.chapterIndex.clear();
    state.chapterPrefixWords = [0];
    state.totalBookWords = 0;
    chapters.forEach((chapter, i) => {
      state.chapterIndex.set(chapter.id, i);
      state.totalBookWords += chapter.wordCount || 1;
      state.chapterPrefixWords.push(state.totalBookWords);
    });
  }

  function bookProgress(chapterId, chapterRatio) {
    const i = state.chapterIndex.get(chapterId);
    if (i == null) return 0;
    const prefix = state.chapterPrefixWords;
    const words = prefix[i] + (prefix[i + 1] - prefix[i]) * clamp(chapterRatio, 0, 1);
    return Math.round(words * 1000 / state.totalBookWords);
  }

  function pageProgress(chapter, pages, idx) {
    const ratio = idx === pages.length - 1 ? 1 : pages[idx].charEnd / Math.max(1, chapter.content.length);
    return bookProgress(chapter.id, ratio);
  }

  function formatProgress(value) {
    return `${(value / 10).toFixed(1)}%`;
  }

  function sliderTarget(value) {
    const prefix = state.chapterPrefixWords;
    const words = value * state.totalBookWords / 1000;
    let lo = 0, hi = state.chapters.length - 1;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (prefix[mid + 1] <= words) lo = mid + 1;
      else hi = mid;
    }
    return { chapter: state.chapters[lo], ratio: (words - prefix[lo]) / (prefix[lo + 1] - prefix[lo]) };
  }

  function fillPageFooter(footer, chapter, pages, idx) {
    footer.innerHTML = `<span>${formatProgress(pageProgress(chapter, pages, idx))}</span><span>${idx + 1} / ${pages.length}</span>`;
  }

  function fillPageLayer(layerPrefix, chapter, pages, pageIndex) {
    const titleEl = layerPrefix === "cur" ? el.curHeaderTitle : el.underHeaderTitle;
    const bmEl = layerPrefix === "cur" ? el.curBookmarkFlag : el.underBookmarkFlag;
    const contentEl = layerPrefix === "cur" ? el.curContent : el.underContent;
    const footerEl = layerPrefix === "cur" ? el.curFooter : el.underFooter;

    if (!chapter || !pages.length) {
      if (layerPrefix === "cur" && selectionRange) clearSelection();
      titleEl.textContent = "";
      bmEl.innerHTML = "";
      contentEl.innerHTML = "";
      footerEl.textContent = "";
      return;
    }

    const idx = clamp(pageIndex, 0, pages.length - 1);
    const page = pages[idx];
    const highlights = collectActiveHighlights(chapter.id);

    titleEl.textContent = chapter.title || chapter.id;
    const marked = hasBookmarkOnRange(chapter.id, page.charStart, page.charEnd);
    bmEl.innerHTML = marked ? ICONS.bookmarkFill : "";
    fillPageFooter(footerEl, chapter, pages, idx);

    let html = "";
    if (page.hasHeading) {
      html += `<div class="ns-chap-heading">${esc(page.headingText)}</div>`;
    }
    for (const s of page.slices) {
      if (s.isBlank) {
        html += `<div class="ns-para is-blank" data-para-idx="${s.paraIndex}" data-char-start="${s.charStart}" data-char-end="${s.charEnd}"></div>`;
      } else if (s.isHeading) {
        const inner = renderHighlightedText(s.text, s.charStart, highlights);
        html += `<div class="ns-chap-heading" data-para-idx="${s.paraIndex}" data-char-start="${s.charStart}" data-char-end="${s.charEnd}">${inner}</div>`;
      } else {
        const cls = "ns-para" + (state.prefs.firstLineIndent && s.isFirstSlice ? " is-indent" : "");
        const inner = renderHighlightedText(s.text, s.charStart, highlights);
        html += `<div class="${cls}" data-para-idx="${s.paraIndex}" data-char-start="${s.charStart}" data-char-end="${s.charEnd}">${inner}</div>`;
      }
    }
    contentEl.innerHTML = html;
    // 窗口重排或朗读高亮会替换文本节点；只恢复仍完整落在本页的选区。
    if (layerPrefix === "cur" && selectionRange) {
      const sel = state.selection;
      const range = sel.chapter === chapter && rangeForSelection(chapter, sel.charStart, sel.charEnd);
      if (!range) return clearSelection();
      selectionRange = range;
      if (!customTouch) {
        window.getSelection().setBaseAndExtent(range.startContainer, range.startOffset, range.endContainer, range.endOffset);
      }
      positionSelectionUi();
    }
  }

  // 章节节点同时持有正文与解析结果，移出窗口即可释放。段落索引和偏移均为章内值。
  function makeScrollChapter(ch, paragraphs = parseParagraphs(ch.content)) {
    const section = document.createElement("section");
    section.className = "ns-scroll-chapter";
    section.dataset.chapterId = ch.id;
    section.dataset.chapterTitle = ch.title || ch.id;
    section.chapter = ch;
    section.paragraphs = paragraphs;
    const highlights = collectActiveHighlights(ch.id);
    const firstNonBlankIdx = paragraphs.findIndex((p) => !p.isBlank);
    const firstLineIsHeading =
      firstNonBlankIdx >= 0 && isChapterHeadingLine(paragraphs[firstNonBlankIdx].text, ch.title);

    let html = firstLineIsHeading ? "" : `<div class="ns-chap-heading">${esc(ch.title || ch.id)}</div>`;
    for (let i = 0; i < paragraphs.length; i++) {
      const p = paragraphs[i];
      if (p.isBlank) {
        html += `<div class="ns-para is-blank" data-para-idx="${p.index}" data-char-start="${p.charStart}" data-char-end="${p.charEnd}"></div>`;
      } else {
        const isTts = state.tts.active && state.tts.chapterId === ch.id && state.tts.paraIndex === p.index;
        const inner = renderHighlightedText(p.text, p.charStart, highlights);
        if (firstLineIsHeading && i === firstNonBlankIdx) {
          const cls = "ns-chap-heading" + (isTts ? " is-tts-active" : "");
          html += `<div class="${cls}" data-para-idx="${p.index}" data-char-start="${p.charStart}" data-char-end="${p.charEnd}">${inner}</div>`;
        } else {
          const cls =
            "ns-para" +
            (state.prefs.firstLineIndent ? " is-indent" : "") +
            (isTts ? " is-tts-active" : "");
          html += `<div class="${cls}" data-para-idx="${p.index}" data-char-start="${p.charStart}" data-char-end="${p.charEnd}">${inner}</div>`;
        }
      }
    }
    section.innerHTML = html;
    return section;
  }

  const { scrollInner, scrollStage } = el;
  let scrollGeneration = 0, loadingWindow = false, silentTop = null, pendingTop = null;
  const scrollSection = id => Array.from(scrollInner.children).find(s => s.dataset.chapterId === id);
  const chapterTop = section => section.offsetTop - scrollInner.offsetTop;
  // 末章只能滚到最后一屏，按各端实际可滚距离计算章内比例。
  const scrollSpan = section => Math.max(1, section.chapter.nextId ? section.offsetHeight
    : scrollStage.scrollHeight - scrollStage.clientHeight - chapterTop(section));

  function activateSection(section) {
    if (section.chapter.id !== state.currentChapterId) clearSelection();
    state.chapter = section.chapter;
    state.currentChapterId = section.chapter.id;
    state.paragraphs = section.paragraphs;
  }

  function refreshScrollChapter(node, ch) {
    if (state.selection?.chapter === node.chapter) clearSelection();
    const current = scrollSection(state.currentChapterId);
    const before = current.offsetTop;
    const top = scrollStage.scrollTop;
    const replacement = makeScrollChapter(ch);
    node.replaceWith(replacement);
    if (node === current) {
      activateSection(replacement);
      scrollToRatio(state.scrollRatio);
    } else if (current.offsetTop !== before) {
      positionScroll(top + current.offsetTop - before);
    }
    updateHeaderAndSlider();
  }

  // scroll 事件异步触发，远端定位和节点补偿不能再被当成本地手势回传。
  function positionScroll(top) {
    scrollStage.scrollTop = top;
    silentTop = scrollStage.scrollTop;
    pendingTop = top > silentTop + 1 && scrollInner.lastElementChild?.chapter.nextId ? top : null;
  }

  function trimScrollWindow(section) {
    const nodes = Array.from(scrollInner.children);
    const current = nodes.indexOf(section);
    const before = section.offsetTop;
    const top = scrollStage.scrollTop;
    for (let i = 0; i < nodes.length; i++) {
      if (Math.abs(i - current) <= 2) continue;
      // 极短章可同时覆盖多章，不能移除还在屏内的正文。
      if (i < current && nodes[i].offsetTop + nodes[i].offsetHeight > top - 300) continue;
      if (i > current && nodes[i].offsetTop < top + scrollStage.clientHeight + 800) continue;
      nodes[i].remove();
    }
    if (section.offsetTop !== before) positionScroll(top + section.offsetTop - before);
  }

  async function fillScrollWindow() {
    if (loadingWindow || !isScrollMode() || !scrollInner.firstElementChild || disposed) return;
    const generation = scrollGeneration;
    loadingWindow = true;
    try {
      while (generation === scrollGeneration && state.open && isScrollMode()) {
        const { scrollTop, scrollHeight, clientHeight } = scrollStage;
        const first = scrollInner.firstElementChild, last = scrollInner.lastElementChild;
        const down = last.chapter.nextId && (scrollHeight - scrollTop - clientHeight < 800 || scrollHeight < clientHeight * 1.5);
        const id = down ? last.chapter.nextId : scrollTop < 300 && first.chapter.prevId;
        if (!id) break;
        const novelId = state.currentNovelId;
        const ch = await fetchChapter(novelId, id);
        if (generation !== scrollGeneration || disposed || !isScrollMode() || novelId !== state.currentNovelId) return;
        if ((down ? scrollInner.lastElementChild !== last : scrollInner.firstElementChild !== first)) continue;
        if (scrollSection(ch.id)) break;
        const node = makeScrollChapter(ch);
        if (down) {
          scrollInner.append(node);
          if (pendingTop != null) positionScroll(pendingTop);
        } else {
          const before = first.offsetTop;
          const top = scrollStage.scrollTop;
          scrollInner.prepend(node);
          positionScroll(top + first.offsetTop - before);
        }
      }
    } catch (e) {
      if (generation === scrollGeneration) showToast(e.message);
    } finally {
      if (generation === scrollGeneration) loadingWindow = false;
    }
  }

  function renderScrollStage(offset, ratio) {
    const section = makeScrollChapter(state.chapter, state.paragraphs);
    scrollInner.replaceChildren(section);
    state.pageIndex = 0;
    state.pages = [];
    state.charOffset = offset;
    if (Number.isFinite(ratio)) {
      scrollToRatio(ratio);
    } else {
      const p = state.paragraphs.find(p => p.charEnd >= offset) || state.paragraphs.at(-1);
      const node = offset > 0 && p && section.querySelector(`[data-para-idx="${p.index}"]`);
      const top = node ? node.offsetTop - section.offsetTop : 0;
      state.scrollRatio = Math.min(1, top / scrollSpan(section));
      positionScroll(top);
      fillScrollWindow();
    }
  }

  function trackScroll() {
    const top = scrollStage.scrollTop;
    const section = Array.from(scrollInner.children).reverse().find(s => chapterTop(s) <= top + 1) || scrollInner.firstElementChild;
    if (!section) return;
    const changed = section.chapter.id !== state.currentChapterId;
    if (changed) {
      activateSection(section);
      if (state.activeModal === "drawer") renderDrawerList();
    }
    const y = top + scrollInner.offsetTop;
    const nodes = section.children;
    let lo = 0, hi = nodes.length - 1;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (nodes[mid].offsetTop + nodes[mid].offsetHeight <= y) lo = mid + 1;
      else hi = mid;
    }
    state.charOffset = Number(nodes[lo]?.dataset.charStart) || 0;
    state.scrollRatio = clamp((top - chapterTop(section)) / scrollSpan(section), 0, 1);
    trimScrollWindow(section);
    if (changed) updateHeaderAndSlider();
    else updateProgress();
    scheduleProgressSave(!changed);
    fillScrollWindow();
  }

  function paintSlider(value) {
    const pct = formatProgress(value);
    el.pageSlider.style.setProperty("--progress", pct);
    el.pageSlider.setAttribute("aria-valuetext", pct);
  }

  function scrollToRatio(ratio) {
    const section = scrollSection(state.currentChapterId);
    if (!section) return;
    state.scrollRatio = clamp(ratio, 0, 1);
    state.charOffset = Math.round(state.chapter.content.length * state.scrollRatio);
    positionScroll(chapterTop(section) + scrollSpan(section) * state.scrollRatio);
    trimScrollWindow(section);
    fillScrollWindow();
  }

  function updateProgress() {
    let value = 0;
    if (state.chapter && isScrollMode()) {
      const atEnd = !scrollInner.lastElementChild?.chapter.nextId && scrollStage.scrollTop + scrollStage.clientHeight >= scrollStage.scrollHeight - 1;
      value = atEnd ? 1000 : bookProgress(state.chapter.id, state.scrollRatio);
      el.scrollFooter.textContent = formatProgress(value);
    } else if (state.chapter && state.pages.length) {
      value = pageProgress(state.chapter, state.pages, state.pageIndex);
    }
    if (!el.sliderPreview.classList.contains("is-visible")) {
      el.pageSlider.value = String(value);
      paintSlider(value);
    }
  }

  function updateHeaderAndSlider() {
    el.topBookTitle.textContent = currentNovelTitle();
    el.topChapterTitle.textContent = state.chapter ? (state.chapter.title || state.chapter.id) : "暂无章节";
    el.btnPrevChapter.disabled = !state.chapter?.prevId;
    el.btnNextChapter.disabled = !state.chapter?.nextId;
    el.pageSlider.disabled = !state.chapter || !state.totalBookWords;
    updateProgress();
  }

  function renderCurrentChapter(targetOffset = state.charOffset, opts = {}) {
    scrollGeneration++;
    loadingWindow = false;
    pendingTop = null;
    const hasChapter = !!state.chapter;
    if (selectionRange && (!hasChapter || isScrollMode())) clearSelection();
    el.emptyState.classList.toggle("is-visible", !hasChapter);
    if (!hasChapter) {
      el.curContent.innerHTML = "";
      el.scrollInner.innerHTML = "";
      el.curFooter.textContent = el.scrollFooter.textContent = "";
      updateHeaderAndSlider();
      return;
    }

    if (isScrollMode()) {
      renderScrollStage(targetOffset, opts.keepScroll ? state.scrollRatio : opts.targetRatio);
    } else {
      scrollInner.replaceChildren();
      state.pages = paginateChapter(state.chapter, state.paragraphs);
      if (opts.goLastPage) {
        state.pageIndex = Math.max(0, state.pages.length - 1);
      } else {
        state.pageIndex = findPageIndexByOffset(state.pages, targetOffset);
      }
      state.charOffset = state.pages[state.pageIndex]?.charStart || 0;
      fillPageLayer("cur", state.chapter, state.pages, state.pageIndex);
      resetPageTransform();
    }
    updateHeaderAndSlider();
  }

  // ==================== 7. 章节加载、预加载与刷新 ====================
  function updateLibrary(ov) {
    if (state.novelsRoot && state.novelsRoot !== ov.novelsRoot) {
      coverCache.clear();
      chapterCache.clear();
      pageCache.clear();
    }
    state.novelsRoot = ov.novelsRoot || "";
    state.defaultNovelsRoot = ov.defaultNovelsRoot || "";
    state.novels = ov.novels || [];
  }

  async function loadOverview() {
    const ov = await api("getOverview");
    updateLibrary(ov);
    const rs = ov.readingState || {};
    state.currentNovelId = rs.currentNovelId || "";
    state.currentChapterId = rs.currentChapterId || "";
    state.progressMap = rs.progressMap || {};
    state.bookmarks = Array.isArray(rs.bookmarks) ? rs.bookmarks : [];
    const prefs = { ...DEFAULT_PREFS, ...rs.prefs };
    if (state.overviewLoaded) prefs.crossDeviceSync = state.prefs.crossDeviceSync;
    state.prefs = prefs;
    // 规范旧主题名称回退到原版 dark / light
    if (state.prefs.theme !== "light" && state.prefs.theme !== "dark") state.prefs.theme = "dark";
    if (!Object.hasOwn(THEME_PAIRS, state.prefs.themePair)) state.prefs.themePair = DEFAULT_PREFS.themePair;
    syncTheme();
    state.ttsConfig = { ...DEFAULT_TTS_CONFIG, ...(rs.ttsConfig || {}) };
    updateFishModels(ov.fishModels);
    state.overviewLoaded = true;
    applyPrefs(false);
    applyTtsConfigUI();
  }

  async function preloadNeighbors(novelId, chapter) {
    if (!chapter) return;
    const ids = [];
    const idx = state.chapterIndex.get(chapter.id) ?? -1;
    for (const delta of [-1, 1, 2]) {
      const target = state.chapters[idx + delta];
      if (target && !chapterCache.has(cacheKey(novelId, target.id))) ids.push(target.id);
    }
    if (!ids.length) return;
    try {
      const res = await api("batchReadChapters", { novelId, chapterIds: ids });
      const map = res.chapters;
      if (Array.isArray(map)) {
        for (const ch of map) if (ch?.id) chapterCache.set(cacheKey(novelId, ch.id), ch);
      } else if (map && typeof map === "object") {
        for (const [id, ch] of Object.entries(map)) if (ch) chapterCache.set(cacheKey(novelId, id), ch);
      }
    } catch {
      // 后端若暂不支持 batchReadChapters，静默忽略
    }
  }

  async function fetchChapter(novelId, chapterId, force = false) {
    const key = cacheKey(novelId, chapterId);
    if (!force && chapterCache.has(key)) return chapterCache.get(key);
    const res = await api("readChapter", { novelId, chapterId });
    const ch = res.chapter;
    if (ch && !isScrollMode()) chapterCache.set(key, ch);
    return ch;
  }

  async function openChapter(novelId, chapterId, opts = {}) {
    if (state.activeModal === "edit" && (novelId !== state.currentNovelId || chapterId !== state.currentChapterId)) closeModals();
    clearSelection();
    const ch = await fetchChapter(novelId, chapterId, !!opts.force);
    state.currentNovelId = novelId;
    state.currentChapterId = ch.id;
    state.chapter = ch;
    state.paragraphs = parseParagraphs(ch.content);

    const saved = state.progressMap[novelId];
    const savedOffset = saved?.chapterId === ch.id ? saved.charOffset || 0 : 0;
    const targetOffset = opts.targetOffset ?? (Number.isFinite(opts.targetRatio)
      ? Math.round(ch.content.length * opts.targetRatio) : savedOffset);
    if (isScrollMode() && opts.targetOffset == null && opts.targetRatio == null && saved?.chapterId === ch.id) {
      opts.targetRatio = saved.scrollRatio;
    }
    state.charOffset = targetOffset;

    renderCurrentChapter(targetOffset, opts);
    if (!opts.silent) scheduleProgressSave();
    if (!isScrollMode()) preloadNeighbors(novelId, ch);
    if (state.activeModal === "drawer") renderDrawerList();
  }

  async function openNovel(novelId, targetChapterId = "", opts = {}) {
    if (state.activeModal === "edit") closeModals();
    clearSelection();
    const res = await api("listChapters", { novelId });
    state.currentNovelId = novelId;
    setChapters(res.chapters || []);
    if (!state.chapters.length) {
      state.currentChapterId = "";
      state.chapter = null;
      state.paragraphs = [];
      state.pages = [];
      renderCurrentChapter(0);
      state.charOffset = state.scrollRatio = state.pageIndex = 0;
      return;
    }

    const saved = state.progressMap[novelId];
    const pickId =
      (targetChapterId && state.chapters.some((c) => c.id === targetChapterId) && targetChapterId) ||
      (saved?.chapterId && state.chapters.some((c) => c.id === saved.chapterId) && saved.chapterId) ||
      state.chapters[0].id;

    await openChapter(novelId, pickId, opts);
  }

  // ==================== 8. 三翻页引擎与铁律手势系统 ====================
  let pageAnimating = false;

  function resetPageTransform() {
    el.pagedStage.classList.remove("is-dragging");
    el.pageCurrent.classList.remove("is-anim");
    el.pageUnder.classList.remove("is-anim");
    el.pageCurrent.style.transform = "";
    el.pageCurrent.style.clipPath = "";
    el.pageUnder.style.transform = "";
    el.curlBack.classList.remove("is-active");
    el.curlBackFace.style.left = "";
    el.curlBackFace.style.width = "";
    el.curlBackMirror.style.width = "";
    el.curlBackMirror.style.transform = "";
    el.curlFoldShadow.style.left = "";
    el.curlFoldShadow.style.opacity = "";
  }

  // 同章或已缓存邻章 100% 同步返回，返回 undefined 表示邻章未缓存需走异步拉取
  function resolveTargetPageSync(dir) {
    if (!state.chapter || !state.pages.length) return null;
    const nextIdx = state.pageIndex + dir;
    if (nextIdx >= 0 && nextIdx < state.pages.length) {
      return { sameChapter: true, chapter: state.chapter, pages: state.pages, pageIndex: nextIdx };
    }
    const neighborId = dir > 0 ? state.chapter.nextId : state.chapter.prevId;
    if (!neighborId) return null;
    const key = cacheKey(state.currentNovelId, neighborId);
    if (!chapterCache.has(key)) return undefined;
    const ch = chapterCache.get(key);
    const paras = parseParagraphs(ch.content);
    const pages = paginateChapter(ch, paras);
    const idx = dir > 0 ? 0 : Math.max(0, pages.length - 1);
    return { sameChapter: false, chapter: ch, paragraphs: paras, pages, pageIndex: idx };
  }

  async function resolveTargetPage(dir) {
    const syncRes = resolveTargetPageSync(dir);
    if (syncRes !== undefined) return syncRes;
    const neighborId = dir > 0 ? state.chapter?.nextId : state.chapter?.prevId;
    if (!neighborId) return null;
    try {
      const ch = await fetchChapter(state.currentNovelId, neighborId);
      const paras = parseParagraphs(ch.content);
      const pages = paginateChapter(ch, paras);
      const idx = dir > 0 ? 0 : Math.max(0, pages.length - 1);
      return { sameChapter: false, chapter: ch, paragraphs: paras, pages, pageIndex: idx };
    } catch {
      return null;
    }
  }

  function prepareCurlLayers(target, dir) {
    fillPageLayer("under", target.chapter, target.pages, target.pageIndex);
    el.curlBackMirror.innerHTML = dir > 0 ? el.curContent.innerHTML : el.underContent.innerHTML;
  }

  function applyCurlFrame(dx, vw, dir) {
    // 连续无断层仿真翻页物理几何：允许 curlBackFace.left 为负值，由 .ns-paged-stage overflow:hidden 自然裁出左屏
    const width = Math.max(1, vw);
    el.curlBack.classList.add("is-active");
    el.pageCurrent.style.transform = "";
    el.pageUnder.style.transform = "";
    el.curlBackMirror.style.width = `${width}px`;

    if (dir === 1) {
      // 翻下一页：从右往左掀，spineX 从 vw 连续平滑移到 0
      const drag = clamp(-dx, 0, width);
      const p = drag / width;
      const spineX = width - drag;
      const backW = Math.min(drag * 0.52, width * 0.44);
      const faceLeft = spineX - backW;
      el.pageCurrent.style.clipPath = `inset(0 ${drag}px 0 0)`;
      el.curlBackFace.style.left = `${faceLeft}px`;
      el.curlBackFace.style.width = `${backW}px`;
      el.curlBackMirror.style.transform = `translate3d(${backW - drag}px, 0, 0) scaleX(-1)`;
      el.curlFoldShadow.style.left = `${spineX}px`;
      el.curlFoldShadow.style.opacity = String(Math.sin(p * Math.PI) * 0.85);
    } else {
      // 翻上一页：从左往右掀回，spineX 从 0 连续平滑移到 vw，backW 自然收合至 0
      const drag = clamp(dx, 0, width);
      const p = drag / width;
      const spineX = drag;
      const backW = Math.min((width - drag) * 0.52, width * 0.44);
      const faceLeft = spineX - backW;
      el.pageCurrent.style.clipPath = `inset(0 0 0 ${spineX}px)`;
      el.curlBackFace.style.left = `${faceLeft}px`;
      el.curlBackFace.style.width = `${backW}px`;
      el.curlBackMirror.style.transform = `translate3d(${backW - (width - spineX)}px, 0, 0) scaleX(-1)`;
      el.curlFoldShadow.style.left = `${spineX}px`;
      el.curlFoldShadow.style.opacity = String(Math.sin(p * Math.PI) * 0.85);
    }
  }

  function applySlideFrame(dx, vw, dir) {
    el.curlBack.classList.remove("is-active");
    el.pageCurrent.style.clipPath = "";
    if (dir === 1) {
      const offset = clamp(dx, -vw, 0);
      el.pageCurrent.style.transform = `translate3d(${offset}px, 0, 0)`;
      el.pageUnder.style.transform = `translate3d(${vw + offset}px, 0, 0)`;
    } else {
      const offset = clamp(dx, 0, vw);
      el.pageCurrent.style.transform = `translate3d(${offset}px, 0, 0)`;
      el.pageUnder.style.transform = `translate3d(${offset - vw}px, 0, 0)`;
    }
  }

  function animateCurlTransition(fromDx, toDx, vw, dir, onDone) {
    el.pagedStage.classList.add("is-dragging");
    const remainRatio = Math.abs(toDx - fromDx) / Math.max(1, vw);
    const duration = Math.round(clamp(200 + remainRatio * 140, 240, 340));
    const startTime = performance.now();
    const step = (now) => {
      const t = clamp((now - startTime) / duration, 0, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      applyCurlFrame(fromDx + (toDx - fromDx) * eased, vw, dir);
      if (t < 1 && !disposed) {
        requestAnimationFrame(step);
      } else {
        onDone();
      }
    };
    requestAnimationFrame(step);
  }

  function commitResolvedTarget(target) {
    if (!target) return;
    if (selectionRange || press) clearSelection();
    if (!target.sameChapter) {
      state.currentChapterId = target.chapter.id;
      state.chapter = target.chapter;
      state.paragraphs = target.paragraphs;
      state.pages = target.pages;
      preloadNeighbors(state.currentNovelId, target.chapter);
      if (state.activeModal === "drawer") renderDrawerList();
    }
    state.pageIndex = target.pageIndex;
    state.charOffset = state.pages[state.pageIndex]?.charStart || 0;
    fillPageLayer("cur", state.chapter, state.pages, state.pageIndex);
    resetPageTransform();
    updateHeaderAndSlider();
    scheduleProgressSave();
    resetAutoTurnCountdown();
  }

  async function turnPageAnimated(dir) {
    if (pageAnimating || !state.chapter) return false;
    clearSelection();
    if (isScrollMode()) {
      const delta = el.scrollStage.clientHeight * 0.85 * dir;
      if (dir > 0 && scrollStage.scrollTop + scrollStage.clientHeight >= scrollStage.scrollHeight - 1 && !scrollInner.lastElementChild?.chapter.nextId) return false;
      fillScrollWindow();
      el.scrollStage.scrollBy({ top: delta, behavior: "smooth" });
      return true;
    }

    const syncTarget = resolveTargetPageSync(dir);
    const target = syncTarget !== undefined ? syncTarget : await resolveTargetPage(dir);
    if (!target) {
      showToast(dir > 0 ? "已是最后一页" : "已是第一页");
      return false;
    }

    pageAnimating = true;
    prepareCurlLayers(target, dir);
    const vw = el.pagedStage.clientWidth || window.innerWidth;

    if (state.prefs.pageTransition === "slide") {
      applySlideFrame(0, vw, dir);
      requestAnimationFrame(() => {
        el.pageCurrent.classList.add("is-anim");
        el.pageUnder.classList.add("is-anim");
        applySlideFrame(dir > 0 ? -vw : vw, vw, dir);
        setTimeout(() => {
          commitResolvedTarget(target);
          pageAnimating = false;
        }, 280);
      });
    } else {
      animateCurlTransition(0, dir > 0 ? -vw : vw, vw, dir, () => {
        commitResolvedTarget(target);
        pageAnimating = false;
      });
    }
    return true;
  }

  // ---- 分页舞台触摸与鼠标点击热区（!overlayOpen 时左右滑 100% 仅翻页 + 单指向下滑切书签） ----
  let pagedGesture = null;

  el.pagedStage.addEventListener("touchstart", (e) => {
    if (!state.open || state.overlayOpen || state.activeModal || isScrollMode() || pageAnimating) return;
    if (e.touches.length !== 1) return;
    const t = e.touches[0];
    pagedGesture = {
      startX: t.clientX,
      startY: t.clientY,
      lastX: t.clientX,
      lastY: t.clientY,
      startT: Date.now(),
      mode: "", // "" | "page" | "down"
      dir: 0,
      target: null,
      targetLoading: false,
      vw: el.pagedStage.clientWidth || window.innerWidth,
    };
  }, { passive: true });

  el.pagedStage.addEventListener("touchmove", (e) => {
    if (!pagedGesture || e.touches.length !== 1) return;
    if (getDomSelectionRange()) {
      if (pagedGesture.mode === "page") resetPageTransform();
      pagedGesture = null;
      return;
    }
    const t = e.touches[0];
    const dx = t.clientX - pagedGesture.startX;
    const dy = t.clientY - pagedGesture.startY;
    pagedGesture.lastX = t.clientX;
    pagedGesture.lastY = t.clientY;

    if (!pagedGesture.mode) {
      if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return;
      if (Math.abs(dx) > Math.abs(dy) * 1.15) {
        // 铁律：未呼出菜单时左右滑 100% 只翻页，绝不切回聊天页！
        if (state.selection) clearSelection();
        pagedGesture.mode = "page";
        el.pagedStage.classList.add("is-dragging");
        pagedGesture.dir = dx < 0 ? 1 : -1;
        const syncTarget = resolveTargetPageSync(pagedGesture.dir);
        if (syncTarget !== undefined) {
          pagedGesture.target = syncTarget;
          if (syncTarget) prepareCurlLayers(syncTarget, pagedGesture.dir);
        } else {
          pagedGesture.targetLoading = true;
          const activeG = pagedGesture;
          resolveTargetPage(activeG.dir).then((res) => {
            if (pagedGesture !== activeG) return;
            activeG.targetLoading = false;
            activeG.target = res;
            if (res) {
              prepareCurlLayers(res, activeG.dir);
              const curDx = activeG.lastX - activeG.startX;
              if (state.prefs.pageTransition === "slide") {
                applySlideFrame(curDx, activeG.vw, activeG.dir);
              } else {
                applyCurlFrame(curDx, activeG.vw, activeG.dir);
              }
            }
          });
        }
      } else if (dy > 14 && Math.abs(dy) > Math.abs(dx) * 1.5) {
        pagedGesture.mode = "down";
      } else {
        return;
      }
    }

    if (pagedGesture.mode === "page") {
      e.preventDefault();
      if (!pagedGesture.target) return;
      if (state.prefs.pageTransition === "slide") {
        applySlideFrame(dx, pagedGesture.vw, pagedGesture.dir);
      } else {
        applyCurlFrame(dx, pagedGesture.vw, pagedGesture.dir);
      }
    }
  }, { passive: false });

  const finishPagedTouch = () => {
    if (!pagedGesture) return;
    const g = pagedGesture;
    pagedGesture = null;
    el.pagedStage.classList.remove("is-dragging");

    const dx = g.lastX - g.startX;
    const dy = g.lastY - g.startY;
    const dt = Math.max(1, Date.now() - g.startT);

    // 1. 单指向下滑切换当前页书签（dy > 55 && abs(dy) > abs(dx) * 1.8，无选区，!overlayOpen）
    if (g.mode === "down" || (dy > 55 && Math.abs(dy) > Math.abs(dx) * 1.8)) {
      if (g.mode === "page") resetPageTransform();
      if (state.prefs.swipeDownBookmark && !state.selection && !state.overlayOpen && !getDomSelectionRange()) {
        toggleCurrentPageBookmark();
      }
      return;
    }

    // 2. 横滑翻页松手结算
    if (g.mode === "page") {
      const sameDir = (g.dir > 0 && dx < 0) || (g.dir < 0 && dx > 0);
      const passed = sameDir && (Math.abs(dx) > Math.min(g.vw * 0.2, 76) || (Math.abs(dx) > 20 && Math.abs(dx) / dt > 0.32));
      if (passed && g.target) {
        const vw = g.vw;
        pageAnimating = true;
        if (state.prefs.pageTransition === "slide") {
          el.pageCurrent.classList.add("is-anim");
          el.pageUnder.classList.add("is-anim");
          applySlideFrame(g.dir > 0 ? -vw : vw, vw, g.dir);
          setTimeout(() => {
            commitResolvedTarget(g.target);
            pageAnimating = false;
          }, 240);
        } else {
          const toDx = g.dir > 0 ? -vw : vw;
          animateCurlTransition(dx, toDx, vw, g.dir, () => {
            commitResolvedTarget(g.target);
            pageAnimating = false;
          });
        }
      } else if (passed && g.targetLoading) {
        // 跨未缓存章快速滑动时直接走异步翻页动画
        turnPageAnimated(g.dir);
      } else if (g.target && Math.abs(dx) > 4) {
        // 未达阈值：平滑回弹至原位，避免瞬闪回弹
        const vw = g.vw;
        pageAnimating = true;
        if (state.prefs.pageTransition === "slide") {
          el.pageCurrent.classList.add("is-anim");
          el.pageUnder.classList.add("is-anim");
          applySlideFrame(0, vw, g.dir);
          setTimeout(() => {
            resetPageTransform();
            pageAnimating = false;
          }, 220);
        } else {
          animateCurlTransition(dx, 0, vw, g.dir, () => {
            resetPageTransform();
            pageAnimating = false;
          });
        }
      } else {
        if (!g.target && !g.targetLoading && Math.abs(dx) > 36) {
          showToast(g.dir > 0 ? "已是最后一页" : "已是第一页");
        }
        resetPageTransform();
      }
      return;
    }

    // 3. 单击热区（移动极小）
    if (Math.abs(dx) < 10 && Math.abs(dy) < 10 && dt < 360) {
      lastTouchEndTapAt = performance.now();
      if (hasNativeReaderMenu() && getDomSelectionRange()) return;
      handlePagedTap(g.startX, g.vw);
    }
  };

  el.pagedStage.addEventListener("touchend", finishPagedTouch, { passive: true });
  el.pagedStage.addEventListener("touchcancel", () => {
    pagedGesture = null;
    resetPageTransform();
  }, { passive: true });

  // 桌面鼠标点击热区（避免触摸后的合成鼠标事件重复触发）
  let mouseDownPos = null;
  el.pagedStage.addEventListener("mousedown", (e) => {
    if (performance.now() - lastTouchEndTapAt < 600) return;
    if (e.button !== 0 || isScrollMode() || state.overlayOpen || state.activeModal) return;
    mouseDownPos = { x: e.clientX, y: e.clientY, t: Date.now(), hadSelection: !!state.selection };
  });
  el.pagedStage.addEventListener("mouseup", (e) => {
    if (!mouseDownPos) return;
    const m = mouseDownPos;
    mouseDownPos = null;
    if (performance.now() - lastTouchEndTapAt < 600) return;
    if (Math.abs(e.clientX - m.x) > 8 || Math.abs(e.clientY - m.y) > 8 || Date.now() - m.t > 360) return;
    if (getDomSelectionRange()) return;
    if (m.hadSelection) return clearSelection();
    handlePagedTap(e.clientX, el.pagedStage.clientWidth || window.innerWidth);
  });

  function handlePagedTap(clientX, vw) {
    if (state.selection) {
      clearSelection();
      return;
    }
    const ratio = (clientX - el.pagedStage.getBoundingClientRect().left) / Math.max(1, vw);
    const mode = state.prefs.tapZoneMode;
    if (mode !== "swipeOnly" && (ratio < 0.25 || ratio > 0.75)) {
      turnPageAnimated(ratio < 0.25 && mode === "classic" ? -1 : 1);
    } else {
      setOverlay(true);
    }
  }

  // ---- 滚动模式点击与滚动进度 ----
  let scrollTap = null;
  el.scrollStage.addEventListener("pointerdown", (e) => {
    if (e.button !== 0 && e.pointerType === "mouse") return;
    scrollTap = { x: e.clientX, y: e.clientY, t: Date.now(), pointerType: e.pointerType, hadSelection: !!state.selection };
  });
  el.scrollStage.addEventListener("pointerup", (e) => {
    if (!scrollTap) return;
    const s = scrollTap;
    scrollTap = null;
    if (Math.abs(e.clientX - s.x) > 8 || Math.abs(e.clientY - s.y) > 8 || Date.now() - s.t > 360) return;
    if (e.target.closest?.("button, a, input")) return;
    if (getDomSelectionRange()) return;
    if (state.selection || s.hadSelection) {
      clearSelection();
      return;
    }
    // TTS 激活时，滚动模式下点击任意段从该段跳句朗读
    if (state.tts.active) {
      const paraEl = e.target.closest?.("[data-para-idx]");
      if (paraEl) {
        activateSection(paraEl.closest(".ns-scroll-chapter"));
        const idx = Number(paraEl.dataset.paraIdx);
        if (Number.isFinite(idx)) {
          startTtsFromParagraph(idx);
          return;
        }
      }
    }
    if (s.pointerType !== "mouse") lastTouchEndTapAt = performance.now();
    setOverlay(!state.overlayOpen);
  });

  el.scrollStage.addEventListener("scroll", () => {
    if (!state.open || state.view !== "reader" || !isScrollMode() || !state.chapter) return;
    if (scrollStage.scrollTop !== silentTop && !applyingRemoteSync) {
      silentTop = pendingTop = null;
      trackScroll();
    }
    if (selectionRange) positionSelectionUi();
  }, { passive: true });

  // ==================== 9. 呼出控制栏后的返回手势与快捷收起 ====================
  function setOverlay(open) {
    if (state.overlayOpen === open) return;
    if (open) clearSelection();
    state.overlayOpen = open;
    scheduleLiveSync();
    if (open) state.overlayOpenedAt = performance.now();
    else if (state.dockPanel) setDockPanel();
    el.overlay.classList.toggle("is-open", open);
    if (open) updateHeaderAndSlider();
    updateBottomFloats();
  }

  // 顶栏上滑（dy < -24）立即收起悬浮控制栏
  let topBarTouchY = null;
  el.topBar.addEventListener("touchstart", (e) => {
    if (e.touches.length === 1) topBarTouchY = e.touches[0].clientY;
  }, { passive: true });
  el.topBar.addEventListener("touchmove", (e) => {
    if (topBarTouchY == null || e.touches.length !== 1) return;
    const dy = e.touches[0].clientY - topBarTouchY;
    if (dy < -24) {
      topBarTouchY = null;
      setOverlay(false);
    }
  }, { passive: true });
  el.topBar.addEventListener("touchend", () => { topBarTouchY = null; }, { passive: true });

  // 底栏下滑（dy > 24）立即收起悬浮控制栏
  let bottomBarTouchY = null;
  el.bottomBar.addEventListener("touchstart", (e) => {
    if (e.touches.length === 1 && !e.target.closest?.("input[type='range'], .ns-dock-panel")) {
      bottomBarTouchY = e.touches[0].clientY;
    }
  }, { passive: true });
  el.bottomBar.addEventListener("touchmove", (e) => {
    if (bottomBarTouchY == null || e.touches.length !== 1) return;
    const dy = e.touches[0].clientY - bottomBarTouchY;
    if (dy > 24) {
      bottomBarTouchY = null;
      setOverlay(false);
    }
  }, { passive: true });
  el.bottomBar.addEventListener("touchend", () => { bottomBarTouchY = null; }, { passive: true });

  // 【核心铁律】仅在呼出悬浮控制栏（overlayOpen）后，中部透明区右滑跟手切回聊天页！
  let overlaySwipe = null;
  el.overlayMiddle.addEventListener("touchstart", (e) => {
    if (!state.overlayOpen || state.activeModal || e.touches.length !== 1) return;
    const t = e.touches[0];
    overlaySwipe = { startX: t.clientX, startY: t.clientY, lastX: t.clientX, startT: Date.now(), locked: false, vw: window.innerWidth };
  }, { passive: true });

  el.overlayMiddle.addEventListener("touchmove", (e) => {
    if (!overlaySwipe || e.touches.length !== 1) return;
    const t = e.touches[0];
    const dx = t.clientX - overlaySwipe.startX;
    const dy = t.clientY - overlaySwipe.startY;

    if (!overlaySwipe.locked) {
      if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return;
      if (dx > 0 && Math.abs(dx) > Math.abs(dy) * 1.35) {
        overlaySwipe.locked = true;
        el.root.classList.add("is-swiping");
      } else {
        overlaySwipe = null;
        return;
      }
    }

    e.preventDefault();
    overlaySwipe.lastX = t.clientX;
    const clamped = Math.max(0, dx);
    el.shell.style.transform = `translate3d(${clamped}px, 0, 0)`;
    el.backdrop.style.opacity = String(Math.max(0.1, 1 - (clamped / overlaySwipe.vw) * 0.85));
  }, { passive: false });

  const endOverlaySwipe = () => {
    if (!overlaySwipe) return;
    const s = overlaySwipe;
    overlaySwipe = null;

    if (!s.locked) {
      if (!state.dockPanel && performance.now() - state.overlayOpenedAt < 380) return;
      const dx = Math.abs(s.lastX - s.startX);
      if (dx < 10 && Date.now() - s.startT < 360) {
        lastTouchEndTapAt = performance.now();
        setOverlay(false);
      }
      return;
    }

    const dx = s.lastX - s.startX;
    const dt = Math.max(1, Date.now() - s.startT);
    const passed = dx > Math.min(s.vw * 0.22, 96) || (dx > 30 && dx / dt > 0.45);
    el.root.classList.remove("is-swiping");

    if (passed) {
      el.shell.style.transform = "translate3d(100%, 0, 0)";
      el.backdrop.style.opacity = "0";
      clearTimeout(swipeCloseTimer);
      swipeCloseTimer = setTimeout(() => {
        if (!disposed && state.open) closeReader();
      }, 240);
    } else {
      el.shell.style.transform = "";
      el.backdrop.style.opacity = "";
    }
  };
  el.overlayMiddle.addEventListener("touchend", endOverlaySwipe, { passive: true });
  el.overlayMiddle.addEventListener("touchcancel", endOverlaySwipe, { passive: true });
  el.overlayMiddle.addEventListener("click", (e) => {
    // 彻底拦截移动端 touchend 呼出菜单后的合成幽灵点击，防止菜单展开秒缩回
    if (!state.dockPanel && performance.now() - state.overlayOpenedAt < 380) return;
    if (!state.dockPanel && performance.now() - lastTouchEndTapAt < 450) return;
    if (e.detail > 0 && state.overlayOpen) setOverlay(false);
  });

  // ---- 聊天页 → 阅读器左滑手势（仅在 !state.open 时生效） ----
  let chatSwipe = null;
  const onWindowTouchStart = (e) => {
    if (state.open || e.touches.length !== 1) return;
    if (isEditableOrHScrollTarget(e.target)) return;
    const t = e.touches[0];
    chatSwipe = { startX: t.clientX, startY: t.clientY, lastX: t.clientX, startT: Date.now(), locked: false, vw: window.innerWidth };
  };
  const onWindowTouchMove = (e) => {
    if (!chatSwipe || state.open || e.touches.length !== 1) return;
    const t = e.touches[0];
    const dx = t.clientX - chatSwipe.startX;
    const dy = t.clientY - chatSwipe.startY;
    if (!chatSwipe.locked) {
      if (Math.abs(dx) < 12 && Math.abs(dy) < 12) return;
      if (dx < 0 && Math.abs(dx) > Math.abs(dy) * 1.35 && cssLoaded) {
        chatSwipe.locked = true;
        showHost(true);
        el.root.classList.add("is-swiping");
      } else {
        chatSwipe = null;
        return;
      }
    }
    chatSwipe.lastX = t.clientX;
    const shift = clamp(chatSwipe.vw + dx, 0, chatSwipe.vw);
    const prog = 1 - shift / chatSwipe.vw;
    el.shell.style.transform = `translate3d(${shift}px, 0, 0)`;
    el.backdrop.style.opacity = String(prog);
  };
  const onWindowTouchEnd = () => {
    if (!chatSwipe) return;
    const s = chatSwipe;
    chatSwipe = null;
    if (!s.locked) return;
    el.root.classList.remove("is-swiping");
    const dx = s.lastX - s.startX;
    const dt = Math.max(1, Date.now() - s.startT);
    const passed = dx < -Math.min(s.vw * 0.22, 90) || (dx < -28 && Math.abs(dx) / dt > 0.45);
    if (passed) {
      el.shell.style.transform = "";
      el.backdrop.style.opacity = "";
      resume({ fromSwipe: true });
    } else {
      el.shell.style.transform = "translate3d(100%, 0, 0)";
      el.backdrop.style.opacity = "0";
      closeHideTimer = setTimeout(() => {
        if (!state.open && !disposed) {
          el.shell.style.transform = "";
          el.backdrop.style.opacity = "";
          hideHost();
        }
      }, 260);
    }
  };
  if (!isPanel) {
    window.addEventListener("touchstart", onWindowTouchStart, { passive: true });
    window.addEventListener("touchmove", onWindowTouchMove, { passive: true });
    window.addEventListener("touchend", onWindowTouchEnd, { passive: true });
    window.addEventListener("touchcancel", onWindowTouchEnd, { passive: true });
  }

  // ==================== 10. 书签切换（下滑手势 & 抽屉管理） ====================
  function toggleCurrentPageBookmark() {
    if (!state.chapter || !state.currentNovelId) return;
    let rangeStart = state.charOffset;
    let rangeEnd = state.charOffset;
    let excerpt = "";

    if (!isScrollMode() && state.pages[state.pageIndex]) {
      const page = state.pages[state.pageIndex];
      rangeStart = page.charStart;
      rangeEnd = page.charEnd;
      excerpt = page.slices.map((s) => s.text).join("").replace(/\s+/g, " ").trim().slice(0, 48);
    } else {
      excerpt = (state.chapter.content || "").slice(rangeStart, rangeStart + 60).replace(/\s+/g, " ").trim().slice(0, 48);
    }

    const existIdx = state.bookmarks.findIndex(
      (b) =>
        b.novelId === state.currentNovelId &&
        b.chapterId === state.currentChapterId &&
        b.charOffset >= rangeStart &&
        b.charOffset <= Math.max(rangeStart, rangeEnd)
    );

    if (existIdx >= 0) {
      state.bookmarks.splice(existIdx, 1);
      showToast("已移除书签");
    } else {
      state.bookmarks.unshift({
        id: `bm_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
        novelId: state.currentNovelId,
        chapterId: state.currentChapterId,
        chapterTitle: state.chapter.title || state.chapter.id,
        charOffset: rangeStart,
        excerpt: excerpt || state.chapter.title || "书签位置",
        createdAt: Date.now(),
      });
      showToast("已添加书签");
    }

    persistState({ bookmarks: state.bookmarks });
    if (!isScrollMode()) fillPageLayer("cur", state.chapter, state.pages, state.pageIndex);
    if (state.activeModal === "drawer") renderDrawerList();
  }

  // ==================== 11. 底部互斥悬浮条调度 ====================
  function updateBottomFloats() {
    const modalBlocking = !!state.activeModal || !!state.subModal;
    const hasSel = !!state.selection && !modalBlocking;
    const showSearchNav = !hasSel && state.searchNavActive && !state.overlayOpen && !modalBlocking;
    const showTtsExpanded = !hasSel && !showSearchNav && state.tts.active && !state.tts.collapsed && !state.overlayOpen && !modalBlocking;
    const showTtsPill = !hasSel && !showSearchNav && state.tts.active && state.tts.collapsed && !state.overlayOpen && !modalBlocking;
    const showAuto = !hasSel && !showSearchNav && !state.tts.active && state.prefs.autoPageTurnEnabled && !state.overlayOpen && !modalBlocking;

    el.searchNavBar.classList.toggle("is-visible", showSearchNav);
    if (showSearchNav) {
      el.searchNavCount.textContent = `${state.searchNavIndex + 1} / ${state.searchMatches.length}`;
    }

    el.ttsBar.classList.toggle("is-visible", showTtsExpanded);
    el.ttsPill.classList.toggle("is-visible", showTtsPill);
    if (state.tts.active) {
      const total = state.paragraphs.filter((p) => !p.isBlank).length || state.paragraphs.length;
      const curOrd = Math.max(1, state.paragraphs.slice(0, state.tts.paraIndex + 1).filter((p) => !p.isBlank).length);
      let sleepSuffix = "";
      if (state.tts.sleepMode === "chapter") sleepSuffix = " · 播完本章";
      else if (state.tts.sleepEndAt > Date.now()) {
        const mins = Math.ceil((state.tts.sleepEndAt - Date.now()) / 60000);
        sleepSuffix = ` · ${mins}m`;
      }
      el.ttsBarProgress.textContent = `${curOrd} / ${total}${sleepSuffix}`;
      el.ttsBarFill.style.width = `${Math.min(1, curOrd / Math.max(1, total)) * 100}%`;
      el.ttsPillProg.textContent = `${curOrd}/${total}`;
      const ico = state.tts.playing ? ICONS.pause : ICONS.play;
      el.btnTtsToggle.innerHTML = ico;
      el.btnTtsPillToggle.innerHTML = ico;
    }

    el.autoTurnPill.classList.toggle("is-visible", showAuto);
    if (showAuto) {
      el.autoTurnText.textContent = state.autoTurn.paused ? "已暂停" : `自动翻页 · ${state.autoTurn.remaining}s`;
      el.btnAutoTurnPause.textContent = state.autoTurn.paused ? "继续" : "暂停";
    }
  }

  // ==================== 12. 正文选区：原生菜单 / 插件气泡 ====================
  const hasNativeReaderMenu = () => window.nailongMobileHost?.supportsNativeReaderMenu === true;
  const touchMedia = window.matchMedia("(hover: none), (pointer: coarse)");
  const selectionContainer = () => isScrollMode() ? el.scrollInner : el.curContent;
  const canSelect = () => !disposed && state.open && state.view === "reader" && state.chapter && !pageAnimating &&
    !state.overlayOpen && !state.activeModal && !state.subModal && !el.confirmDialog.classList.contains("is-open");
  let customTouch = false, nativeSelectionActive = null;
  let selectionRange = null, press = null, holding = false, drag = null;

  function updateSelectionMode() {
    const custom = !hasNativeReaderMenu() && (touchMedia.matches || ("ontouchstart" in window && window.innerWidth <= 900));
    if (custom === customTouch) return;
    clearSelection();
    customTouch = custom;
    el.root.classList.toggle("is-custom-touch-sel", custom);
  }

  function syncNativeReaderSelection(active) {
    if (!hasNativeReaderMenu() || nativeSelectionActive === active) return;
    if (window.__novelStudioNativeSelectionAction !== nativeSelectionAction) return;
    nativeSelectionActive = active;
    window.nailongMobileHost?.setReaderSelectionActive?.(!!active);
  }

  function getDomSelectionRange() {
    if (customTouch) return null;
    const container = selectionContainer();
    const selection = window.getSelection();
    const inside = r => r && !r.collapsed && container.contains(r.startContainer) && container.contains(r.endContainer);
    // WebKit 旧签名接收 ShadowRoot；新标准接收 shadowRoots 选项，未传时会把端点重定向到宿主外。
    let composed = selection?.getComposedRanges?.(shadow)?.[0];
    if (composed && !composed.collapsed && !inside(composed)) {
      try { composed = selection.getComposedRanges({ shadowRoots: [shadow] })[0]; } catch { /* 旧 WebKit */ }
    }
    if (inside(composed)) {
      const range = document.createRange();
      range.setStart(composed.startContainer, composed.startOffset);
      range.setEnd(composed.endContainer, composed.endOffset);
      return range;
    }
    for (const sel of [shadow.getSelection?.(), selection]) {
      if (!sel?.rangeCount) continue;
      const range = sel.getRangeAt(0);
      if (inside(range)) return range;
    }
    return null;
  }

  const elementOf = node => node.nodeType === Node.ELEMENT_NODE ? node : node.parentElement;
  function computeCharOffsetFromNode(node, offset, end = false) {
    const para = elementOf(node).closest("[data-char-start]");
    if (para && node === para.firstChild && node.nodeType === Node.TEXT_NODE) return Number(para.dataset.charStart) + offset;
    if (!para) {
      // 三击整段时端点可能落在段落之间。只接受有原文偏移的节点，不按文本猜测重复片段。
      const child = node.childNodes[end ? offset - 1 : offset];
      return Number(end ? child?.dataset?.charEnd : child?.dataset?.charStart);
    }
    const range = document.createRange();
    range.setStart(para, 0);
    range.setEnd(node, offset);
    return Number(para.dataset.charStart) + range.toString().length;
  }

  function setSelectionRange(chapter, charStart, charEnd, range) {
    const prev = state.selection;
    if (prev?.chapter === chapter && prev.charStart === charStart && prev.charEnd === charEnd) return;
    const text = chapter.content.slice(charStart, charEnd);
    if (!range || !text.trim()) {
      if (!drag) clearSelection();
      return;
    }
    state.selection = { chapter, charStart, charEnd, text };
    selectionRange = range;
    if (!prev) updateBottomFloats();
    if (hasNativeReaderMenu()) syncNativeReaderSelection(true);
    else positionSelectionUi();
  }

  function syncSelectionFromDom(event) {
    if (customTouch || !canSelect()) return;
    const range = getDomSelectionRange();
    if (!range) {
      // 系统菜单回调可能在 WebKit 收起选区后到达，优先使用最后一次有效的正文快照。
      if (event && selectionRange) clearSelection();
      return;
    }
    const sectionOf = node => elementOf(node).closest(".ns-scroll-chapter");
    const section = sectionOf(range.startContainer);
    if (isScrollMode() && (!section || section !== sectionOf(range.endContainer))) {
      clearSelection();
      return showToast("请在同一章内选择要修改的文字");
    }
    const start = computeCharOffsetFromNode(range.startContainer, range.startOffset);
    const end = computeCharOffsetFromNode(range.endContainer, range.endOffset, true);
    if (!(end > start)) return clearSelection();
    setSelectionRange(section?.chapter || state.chapter, start, end, range);
  }

  function cancelPress() {
    if (press) clearTimeout(press.timer);
    press = null;
  }

  function hideSelectionUi() {
    el.selBubble.hidden = el.selOverlay.hidden = el.selHandleStart.hidden = el.selHandleEnd.hidden = true;
  }

  function clearSelection() {
    cancelPress();
    drag = null;
    holding = false;
    syncNativeReaderSelection(false);
    if (getDomSelectionRange()) (shadow.getSelection?.() || window.getSelection())?.removeAllRanges();
    if (!selectionRange) return;
    selectionRange = null;
    hideSelectionUi();
    // 编辑期间仅释放可见选区，保留原始章、文本和偏移至关闭 sheet。
    if (state.activeModal !== "edit") {
      state.selection = null;
      updateBottomFloats();
    }
  }

  function positionSelectionUi() {
    if (!selectionRange || hasNativeReaderMenu()) return;
    const shell = el.shell.getBoundingClientRect();
    const view = (isScrollMode() ? el.scrollStage : el.curContent).getBoundingClientRect();
    const rect = selectionRange.getBoundingClientRect();
    if (!rect.width || rect.bottom <= view.top || rect.top >= view.bottom ||
        rect.right <= view.left || rect.left >= view.right) return hideSelectionUi();

    if (customTouch) {
      const rects = Array.from(selectionRange.getClientRects()).filter(r => r.width && r.height);
      if (!rects.length) return hideSelectionUi();
      const layer = el.selOverlay;
      layer.hidden = false;
      // 只复用/增减可见行矩形，绝不改写正文或滚动位置。
      let n = 0;
      for (let i = 0; i < rects.length; i++) {
        const r = rects[i], next = rects[i + 1];
        // 跨段时浏览器还会返回完整块盒；仅绘制其中的文字行。
        if (next && next.top >= r.top && next.bottom <= r.bottom && next.left >= r.left && next.right <= r.right) continue;
        const top = Math.max(r.top, view.top), bottom = Math.min(r.bottom, view.bottom);
        if (top >= bottom) continue;
        let block = layer.children[n++];
        if (!block) {
          block = document.createElement("div");
          block.className = "ns-sel-rect";
          layer.append(block);
        }
        block.style.cssText = `left:${r.left - shell.left}px;top:${top - shell.top}px;width:${r.width}px;height:${bottom - top}px`;
      }
      while (layer.childElementCount > n) layer.lastChild.remove();
      const handle = (node, r, x) => {
        node.hidden = r.bottom <= view.top || r.top >= view.bottom;
        node.style.cssText = `left:${x - shell.left}px;top:${r.top - shell.top}px;height:${r.height}px`;
      };
      handle(el.selHandleStart, rects[0], rects[0].left);
      handle(el.selHandleEnd, rects.at(-1), rects.at(-1).right);
    }

    const bubble = el.selBubble;
    bubble.hidden = holding || !!drag;
    if (bubble.hidden) return;
    const w = bubble.offsetWidth, h = bubble.offsetHeight;
    const left = (rect.left + rect.right - w) / 2 - shell.left;
    const above = rect.top - shell.top - h - 10;
    bubble.style.left = `${clamp(left, 8, shell.width - w - 8)}px`;
    bubble.style.top = `${above >= 8 ? above : Math.min(rect.bottom - shell.top + 10, shell.height - h - 8)}px`;
  }

  // 搜索和朗读可能将段落文本分割成多个 span，偏移不能直接当作 firstChild 的下标。
  function textPoint(para, offset) {
    if (para.firstChild?.nodeType === Node.TEXT_NODE && !para.firstChild.nextSibling) return [para.firstChild, offset];
    const walker = document.createTreeWalker(para, NodeFilter.SHOW_TEXT);
    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
      if (offset <= node.length) return [node, offset];
      offset -= node.length;
    }
  }

  function rangeForSelection(chapter, start, end) {
    const body = isScrollMode() ? scrollSection(chapter.id) : el.curContent;
    const nodes = body.children;
    function point(offset, last) {
      let lo = 0, hi = nodes.length;
      while (lo < hi) {
        const mid = (lo + hi) >> 1;
        if (Number(nodes[mid].dataset.charEnd) > offset - (last ? 1 : 0)) hi = mid;
        else lo = mid + 1;
      }
      const para = nodes[lo];
      if (para && offset >= Number(para.dataset.charStart)) return textPoint(para, offset - Number(para.dataset.charStart));
    }
    const a = point(start, false), b = point(end, true);
    if (!a || !b) return null;
    const range = document.createRange();
    range.setStart(...a);
    range.setEnd(...b);
    return range;
  }

  function textHit(x, y, target) {
    const para = target?.closest("[data-char-start]") ||
      shadow.elementsFromPoint?.(x, y).find(node => node.hasAttribute("data-char-start")) ||
      shadow.elementFromPoint(x, y)?.closest("[data-char-start]");
    if (!para || !selectionContainer().contains(para) || !para.firstChild) return null;
    const base = Number(para.dataset.charStart), len = Number(para.dataset.charEnd) - base;
    const chapter = para.closest(".ns-scroll-chapter")?.chapter || state.chapter;
    const pos = document.caretPositionFromPoint?.(x, y, { shadowRoots: [shadow] });
    let offset;
    if (pos?.offsetNode.nodeType === Node.TEXT_NODE && para.contains(pos.offsetNode)) {
      offset = computeCharOffsetFromNode(pos.offsetNode, pos.offset) - base;
    } else {
      const caret = document.caretRangeFromPoint?.(x, y);
      if (caret?.startContainer.nodeType === Node.TEXT_NODE && para.contains(caret.startContainer)) {
        offset = computeCharOffsetFromNode(caret.startContainer, caret.startOffset) - base;
      }
    }

    // 禁用原生选择或旧 WebKit 只命中宿主时，按字框的行、列折半查找。
    let probe;
    function box(i) {
      probe ??= document.createRange();
      probe.setStart(...textPoint(para, i));
      probe.setEnd(...textPoint(para, i + 1));
      return probe.getClientRects()[0];
    }
    if (offset == null) {
      let lo = 0, hi = len;
      while (lo < hi) {
        const mid = (lo + hi) >> 1;
        const r = box(mid);
        if (r && (y >= r.bottom || (y >= r.top && x >= r.left + r.width / 2))) lo = mid + 1;
        else hi = mid;
      }
      offset = lo;
    }
    // 长按取指尖下的字，拖动则取最近插入点。
    if (!drag && offset > 0) {
      const prev = box(offset - 1);
      if (prev && y >= prev.top && y <= prev.bottom && x <= prev.right) offset--;
    }
    // UTF-16 偏移不可截断代理对。
    if (offset > 0 && offset < len && /[\uDC00-\uDFFF]/.test(chapter.content[base + offset])) offset--;
    return { chapter, base, para, offset };
  }

  let wordSegmenter;
  function selectWord(x, y, target) {
    press = null;
    if (!canSelect()) return;
    const hit = textHit(x, y, target);
    if (!hit) return;
    const { chapter, base, para, offset } = hit;
    const text = para.textContent;
    const i = Math.min(offset, text.length - 1);
    if (Intl.Segmenter) wordSegmenter ??= new Intl.Segmenter("zh", { granularity: "word" });
    const word = wordSegmenter?.segment(text).containing(i);
    let start = base + (word?.index ?? i);
    const end = start + (word?.segment.length ?? [...text.slice(i, i + 4)].slice(0, 2).join("").length);
    if (!word && i === text.length - 1 && i > 0) {
      start -= /[\uDC00-\uDFFF]/.test(text[i - 1]) ? 2 : 1;
    }
    if (!chapter.content.slice(start, end).trim()) return;
    pagedGesture = scrollTap = null;
    holding = true;
    el.selBubble.hidden = true;
    setSelectionRange(chapter, start, end, rangeForSelection(chapter, start, end));
    navigator.vibrate?.(10);
  }

  el.stage.addEventListener("touchstart", e => {
    cancelPress();
    if (!customTouch || !canSelect() || e.touches.length !== 1 || !selectionContainer().contains(e.target)) return;
    const { clientX: x, clientY: y } = e.touches[0];
    const target = e.target;
    press = { x, y, timer: setTimeout(() => selectWord(x, y, target), 350) };
  }, { passive: true });
  el.stage.addEventListener("touchmove", e => {
    if (holding) return e.preventDefault();
    if (!press) return;
    const t = e.touches[0];
    if (e.touches.length !== 1 || Math.hypot(t.clientX - press.x, t.clientY - press.y) >= 8) cancelPress();
  }, { passive: false });
  el.stage.addEventListener("touchend", e => {
    cancelPress();
    if (!holding) return;
    e.preventDefault();
    lastTouchEndTapAt = performance.now();
    holding = false;
    positionSelectionUi();
  }, { passive: false });
  el.stage.addEventListener("touchcancel", () => {
    cancelPress();
    if (holding) clearSelection();
  });

  for (const handle of [el.selHandleStart, el.selHandleEnd]) {
    handle.onpointerdown = e => {
      if (!state.selection || drag) return;
      e.preventDefault();
      handle.setPointerCapture(e.pointerId);
      const { charStart, charEnd } = state.selection;
      const r = handle.getBoundingClientRect();
      drag = { id: e.pointerId, anchor: handle === el.selHandleStart ? charEnd : charStart,
        dx: r.left + r.width / 2 - e.clientX, dy: r.top + r.height / 2 - e.clientY };
      el.selBubble.hidden = true;
    };
    handle.onpointermove = e => {
      if (drag?.id !== e.pointerId) return;
      e.preventDefault();
      const hit = textHit(e.clientX + drag.dx, e.clientY + drag.dy);
      if (!hit || hit.chapter !== state.selection.chapter) return;
      // 固定另一端；拖过锚点时起止手柄自然交换。
      const offset = hit.base + hit.offset;
      const start = Math.min(drag.anchor, offset), end = Math.max(drag.anchor, offset);
      if (start === end || (start === state.selection.charStart && end === state.selection.charEnd)) return;
      const range = rangeForSelection(hit.chapter, start, end);
      if (range) setSelectionRange(hit.chapter, start, end, range);
    };
    handle.onpointerup = handle.onpointercancel = handle.onlostpointercapture = e => {
      if (drag?.id !== e.pointerId) return;
      drag = null;
      positionSelectionUi();
    };
  }

  document.addEventListener("selectionchange", syncSelectionFromDom);
  el.stage.addEventListener("mouseup", syncSelectionFromDom);
  el.stage.addEventListener("contextmenu", e => {
    if (hasNativeReaderMenu()) return;
    e.preventDefault();
    syncSelectionFromDom(e);
  });
  for (const event of ["mousedown", "pointerdown"]) {
    el.selBubble.addEventListener(event, e => e.preventDefault());
  }

  let writingExcerpt = null;
  async function applyReplaceExcerpt(originalText, replacementText, offsetHint, chapterId = state.selection?.chapter?.id || state.currentChapterId) {
    if (!state.chapter) return;
    const keepOffset = state.charOffset;
    const novelId = state.currentNovelId;
    const key = cacheKey(novelId, chapterId);
    writingExcerpt = key;
    let res;
    try {
      res = await api("replaceExcerpt", { novelId, chapterId, originalText, replacementText, offsetHint });
    } finally {
      writingExcerpt = null;
    }
    chapterCache.delete(key);
    pageCache.clear();
    if (disposed || state.currentNovelId !== novelId) return;
    if (res.chapter) {
      state.chapters[state.chapterIndex.get(res.chapter.id)].wordCount = res.chapter.wordCount;
      setChapters(state.chapters);
      const node = scrollSection(chapterId);
      if (node) return refreshScrollChapter(node, res.chapter);
      if (chapterId !== state.currentChapterId) return;
      chapterCache.set(key, res.chapter);
      state.chapter = res.chapter;
      state.paragraphs = parseParagraphs(res.chapter.content);
      renderCurrentChapter(keepOffset);
    } else {
      await openChapter(state.currentNovelId, state.currentChapterId, { targetOffset: keepOffset, force: true });
    }
  }

  // ==================== 13. 搜全文、全局替换与搜索导航条 ====================
  async function runFullSearch() {
    const query = el.searchQueryInput.value.trim();
    if (!query) {
      showToast("请输入检索关键词");
      return;
    }
    if (!state.currentNovelId) {
      showToast("请先打开一本小说");
      return;
    }
    state.searchQuery = query;
    state.searching = true;
    el.searchStat.textContent = "正在全文检索...";
    el.searchResultList.innerHTML = "";
    try {
      const res = await api("searchNovel", { novelId: state.currentNovelId, query, limit: 200 });
      state.searchMatches = res.matches || [];
      el.searchStat.textContent = state.searchMatches.length
        ? `共找到 ${state.searchMatches.length} 处命中`
        : "未找到匹配内容";
      renderSearchResults();
    } catch (e) {
      el.searchStat.textContent = e.message || "搜索失败";
    } finally {
      state.searching = false;
    }
  }

  function renderSearchResults() {
    if (!state.searchMatches.length) {
      el.searchResultList.innerHTML = `<div class="ns-muted-empty">没有找到与「${esc(state.searchQuery)}」相关的内容</div>`;
      return;
    }
    const q = state.searchQuery;
    el.searchResultList.innerHTML = state.searchMatches
      .map((m, idx) => {
        const snippet = String(m.snippet || "");
        const parts = q ? snippet.split(q).map(esc).join(`<mark class="ns-search-mark">${esc(q)}</mark>`) : esc(snippet);
        return `
          <button type="button" class="ns-search-item" data-match-idx="${idx}">
            <span class="ns-search-chap">${esc(m.chapterTitle || m.chapterId)} · 第 ${m.line || 1} 行</span>
            <span class="ns-search-snippet">${parts}</span>
          </button>
        `;
      })
      .join("");

    el.searchResultList.querySelectorAll("[data-match-idx]").forEach((btn) => {
      btn.onclick = () => {
        const idx = Number(btn.dataset.matchIdx);
        jumpToSearchMatch(idx, true);
      };
    });
  }

  async function jumpToSearchMatch(index, fromSheet = false) {
    if (!state.searchMatches.length) return;
    const idx = ((index % state.searchMatches.length) + state.searchMatches.length) % state.searchMatches.length;
    const match = state.searchMatches[idx];
    if (fromSheet && !state.searchOrigin && state.chapter) {
      state.searchOrigin = {
        novelId: state.currentNovelId,
        chapterId: state.currentChapterId,
        charOffset: state.charOffset,
      };
    }
    state.searchNavIndex = idx;
    state.searchNavActive = true;
    closeModals();
    setOverlay(false);

    // 若后端没返回 offset，则在打开章节后根据行号反推字符偏移
    if (state.currentChapterId !== match.chapterId) {
      await openChapter(state.currentNovelId, match.chapterId, { targetOffset: Number.isFinite(match.offset) ? match.offset : 0 });
    }
    let off = match.offset;
    if (!Number.isFinite(off)) {
      const p = state.paragraphs[(match.line || 1) - 1];
      const base = p ? p.charStart : 0;
      const inLine = p ? p.text.indexOf(state.searchQuery) : -1;
      off = inLine >= 0 ? base + inLine : Math.max(0, (state.chapter?.content || "").indexOf(state.searchQuery));
      match.offset = off;
      match.length = state.searchQuery.length;
    }
    renderCurrentChapter(off);
    scheduleProgressSave();
    updateBottomFloats();
  }

  async function returnToSearchOrigin() {
    const origin = state.searchOrigin;
    state.searchNavActive = false;
    state.searchNavIndex = -1;
    state.searchOrigin = null;
    if (origin && origin.novelId === state.currentNovelId && origin.chapterId) {
      await openChapter(origin.novelId, origin.chapterId, { targetOffset: origin.charOffset });
      showToast("已返回原阅读进度");
    } else if (state.chapter) {
      renderCurrentChapter(state.charOffset);
    }
    updateBottomFloats();
  }

  async function runGlobalReplace() {
    const query = el.searchQueryInput.value.trim();
    const replacement = el.replaceTargetInput.value;
    if (!query) {
      showToast("请先输入查找词");
      return;
    }
    if (!state.currentNovelId) return;
    showConfirm(
      "确认全局替换",
      `将把全书所有「${query}」替换为「${replacement || "（空，即删除）"}」并直接写回磁盘 TXT 文件，此操作不可撤销。`,
      async () => {
        try {
          const res = await api("replaceAll", {
            novelId: state.currentNovelId,
            query,
            replacement,
            search: query,
            replace: replacement,
          });
          const count = res.totalReplacements ?? res.replacements ?? 0;
          const chCount = (res.affectedChapters ?? res.updatedChapters ?? []).length;
          chapterCache.clear();
          pageCache.clear();
          if (chCount) {
            const catalog = await api("listChapters", { novelId: state.currentNovelId });
            setChapters(catalog.chapters);
          }
          if (state.currentChapterId) {
            await openChapter(state.currentNovelId, state.currentChapterId, { targetOffset: state.charOffset, force: true });
          }
          showToast(`已替换 ${count} 处（涉及 ${chCount} 章）`);
          runFullSearch();
        } catch (e) {
          showToast(e.message || "全局替换失败");
        }
      }
    );
  }

  // ==================== 14. 非 Colab TTS 引擎（系统语音 / Fish 官方 / 自建接口） ====================
  function loadSystemVoices() {
    if (!("speechSynthesis" in window)) return;
    const raw = window.speechSynthesis.getVoices() || [];
    // 中文优先排序
    state.tts.voices = [...raw].sort((a, b) => {
      const aZh = /zh|cmn|yue/i.test(a.lang) ? 0 : 1;
      const bZh = /zh|cmn|yue/i.test(b.lang) ? 0 : 1;
      return aZh - bZh || a.name.localeCompare(b.name);
    });
    if (state.subModal === "ttsConfig") renderSystemVoices();
  }

  if ("speechSynthesis" in window) {
    loadSystemVoices();
    window.speechSynthesis.onvoiceschanged = loadSystemVoices;
  }

  function renderSystemVoices() {
    if (!("speechSynthesis" in window)) {
      el.systemVoiceList.innerHTML = '<div class="ns-muted-empty">当前环境不支持系统语音</div>';
      return;
    }
    const voices = state.tts.voices;
    if (!voices.length) {
      el.systemVoiceList.innerHTML = '<div class="ns-muted-empty">正在加载系统音色，或暂无可用音色</div>';
      return;
    }
    el.systemVoiceList.innerHTML = voices
      .slice(0, 40)
      .map((v) => {
        const active = state.ttsConfig.systemVoice === v.name;
        return `
          <button type="button" class="ns-voice-item ${active ? "is-active" : ""}" data-voice-name="${esc(v.name)}">
            <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(v.name)} (${esc(v.lang)})</span>
            ${active ? ICONS.check : ""}
          </button>
        `;
      })
      .join("");
    el.systemVoiceList.querySelectorAll("[data-voice-name]").forEach((btn) => {
      btn.onclick = () => {
        state.ttsConfig.systemVoice = btn.dataset.voiceName;
        renderSystemVoices();
        scheduleTtsSave();
      };
    });
  }

  function showFishModel(id) {
    el.selectFishModel.value = id;
    const custom = !el.selectFishModel.value;
    $("customFishModel").hidden = !custom;
    $("customFishModel").value = custom ? id : "";
  }

  function updateFishModels(models = {}) {
    el.selectFishModel.replaceChildren(
      ...Object.entries(models).map(([id, label]) => new Option(label, id)),
      new Option("自定义模型…", "")
    );
  }

  let fishVoices = [];
  function renderFishVoices() {
    const query = $("fishQuery").value.trim().toLowerCase();
    const language = $("fishLanguage").value;
    const list = $("fishVoiceList");
    list.replaceChildren();
    for (const v of fishVoices) {
      if (language && !v.languages.includes(language)) continue;
      if (!`${v.title} ${v.author} ${v.id}`.toLowerCase().includes(query)) continue;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "ns-voice-item";
      btn.classList.toggle("is-active", el.inputFishRefId.value === v.id);
      btn.textContent = [v.title || v.id, v.author, v.languages.join("/"), v.free === true && "免费",
        v.likes != null && `${v.likes} 赞`, v.uses != null && `${v.uses} 次使用`].filter(Boolean).join(" · ");
      btn.onclick = () => {
        el.inputFishRefId.value = v.id;
        el.inputFishPresetName.value = v.title || v.id;
        renderFishVoices();
        showToast("音色已填入，可试听或存为预设");
      };
      list.append(btn);
    }
    if (!list.childElementCount) list.textContent = "没有匹配的音色";
  }

  function renderFishPresets() {
    const presets = Array.isArray(state.ttsConfig.fishPresets) ? state.ttsConfig.fishPresets : [];
    if (!presets.length) {
      el.fishPresetList.innerHTML = '<div class="ns-muted-empty" style="padding:12px">暂无保存的音色预设</div>';
      return;
    }
    el.fishPresetList.innerHTML = presets
      .map((p, idx) => {
        const active = state.ttsConfig.fishReferenceId === p.referenceId;
        return `
          <div class="ns-voice-item ${active ? "is-active" : ""}">
            <button type="button" data-use-preset="${idx}" style="flex:1;text-align:left;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">
              ${esc(p.name)} · ${esc(p.referenceId || "默认")}
            </button>
            <button type="button" class="ns-icon-btn" data-del-preset="${idx}" style="width:26px;height:26px;color:var(--danger)" aria-label="删除预设">${ICONS.trash}</button>
          </div>
        `;
      })
      .join("");
    el.fishPresetList.querySelectorAll("[data-use-preset]").forEach((btn) => {
      btn.onclick = () => {
        const p = state.ttsConfig.fishPresets[Number(btn.dataset.usePreset)];
        if (!p) return;
        state.ttsConfig.fishReferenceId = p.referenceId || "";
        el.inputFishRefId.value = state.ttsConfig.fishReferenceId;
        renderFishPresets();
        scheduleTtsSave();
        showToast(`已切换音色：${p.name}`);
      };
    });
    el.fishPresetList.querySelectorAll("[data-del-preset]").forEach((btn) => {
      btn.onclick = () => {
        state.ttsConfig.fishPresets.splice(Number(btn.dataset.delPreset), 1);
        renderFishPresets();
        scheduleTtsSave();
      };
    });
  }

  function stopTtsAudioOnly() {
    ttsRunToken++;
    try {
      window.speechSynthesis?.cancel();
    } catch {}
    if (ttsAudio) {
      try {
        ttsAudio.pause();
        ttsAudio.src = "";
      } catch {}
      ttsAudio = null;
    }
    if (ttsAudioUrl) {
      try {
        URL.revokeObjectURL(ttsAudioUrl);
      } catch {}
      ttsAudioUrl = "";
    }
  }

  function stopTts() {
    stopTtsAudioOnly();
    state.tts.active = false;
    state.tts.playing = false;
    state.tts.loading = false;
    state.tts.sleepEndAt = 0;
    clearInterval(sleepTicker);
    sleepTicker = null;
    updateTtsFeatureControls();
    if (!disposed && state.chapter) renderCurrentChapter(state.charOffset, { keepScroll: true });
    updateBottomFloats();
  }

  function findNextReadablePara(startIdx, dir = 1) {
    let i = startIdx;
    while (i >= 0 && i < state.paragraphs.length) {
      if (!state.paragraphs[i].isBlank) return i;
      i += dir;
    }
    return -1;
  }

  function base64ToBlobUrl(base64, mime = "audio/mpeg") {
    const bin = atob(base64);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return URL.createObjectURL(new Blob([bytes], { type: mime }));
  }

  async function speakTextOnce(text, onEnd, onError) {
    const token = ++ttsRunToken;
    const cfg = state.ttsConfig;

    if (cfg.mode === "system") {
      if (!("speechSynthesis" in window)) {
        onError(new Error("当前环境不支持系统语音"));
        return;
      }
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.rate = clamp(Number(cfg.rate) || 1.0, 0.5, 2.0);
      utter.lang = "zh-CN";
      const voice = state.tts.voices.find((v) => v.name === cfg.systemVoice) || state.tts.voices.find((v) => /zh/i.test(v.lang));
      if (voice) utter.voice = voice;
      utter.onend = () => {
        if (token === ttsRunToken) onEnd();
      };
      utter.onerror = (ev) => {
        if (token === ttsRunToken && ev.error !== "interrupted" && ev.error !== "canceled") {
          onError(new Error("系统语音朗读中断"));
        }
      };
      window.speechSynthesis.speak(utter);
      return;
    }

    // Fish 官方 / 自建接口均走后端 proxyTts
    try {
      const isFish = cfg.mode === "fish";
      const url = isFish
        ? `${String(cfg.fishApiUrl || "https://api.fish.audio").replace(/\/+$/, "")}/v1/tts`
        : normalizeCustomTtsUrl(cfg.customBaseUrl);
      if (!url) throw new Error(isFish ? "请先填写 Fish API URL" : "请先填写自建接口 Base URL");
      const apiKey = isFish ? cfg.fishApiKey : cfg.customApiKey;
      const referenceId = isFish ? cfg.fishReferenceId : cfg.customVoice;

      const res = await api("proxyTts", {
        mode: cfg.mode,
        url,
        apiKey,
        model: isFish ? cfg.fishModel || DEFAULT_TTS_CONFIG.fishModel : "",
        referenceId,
        voice: referenceId,
        text,
        rate: cfg.rate,
        speed: cfg.rate,
        volumeDb: cfg.volumeDb || 0,
      });

      if (token !== ttsRunToken) return;
      const b64 = res.audioBase64 || res.base64 || res.audio;
      if (!b64) throw new Error("朗读接口未返回音频数据");
      const mime = res.contentType || res.mimeType || "audio/mpeg";
      if (ttsAudioUrl) URL.revokeObjectURL(ttsAudioUrl);
      ttsAudioUrl = base64ToBlobUrl(b64, mime);
      ttsAudio = new Audio(ttsAudioUrl);
      ttsAudio.playbackRate = clamp(Number(cfg.rate) || 1.0, 0.6, 1.8);
      ttsAudio.onended = () => {
        if (token === ttsRunToken) onEnd();
      };
      ttsAudio.onerror = () => {
        if (token === ttsRunToken) onError(new Error("音频播放失败"));
      };
      await ttsAudio.play();
    } catch (e) {
      if (token === ttsRunToken) onError(e);
    }
  }

  function syncReaderToTtsParagraph(paraIdx) {
    const p = state.paragraphs[paraIdx];
    if (!p || !state.chapter) return;
    state.charOffset = p.charStart;
    if (isScrollMode()) {
      scrollInner.querySelector(".is-tts-active")?.classList.remove("is-tts-active");
      const section = scrollSection(state.currentChapterId);
      const node = section?.querySelector(`[data-para-idx="${paraIdx}"]`);
      if (node) {
        node.classList.add("is-tts-active");
        const top = node.offsetTop - section.offsetTop;
        state.scrollRatio = Math.min(1, top / scrollSpan(section));
        positionScroll(chapterTop(section) + top);
        trimScrollWindow(section);
        fillScrollWindow();
        updateHeaderAndSlider();
      }
    } else {
      const targetPage = findPageIndexByOffset(state.pages, p.charStart);
      if (targetPage !== state.pageIndex && selectionRange) clearSelection();
      state.pageIndex = targetPage;
      fillPageLayer("cur", state.chapter, state.pages, state.pageIndex);
      updateHeaderAndSlider();
    }
    scheduleProgressSave();
  }

  async function speakCurrentTtsParagraph() {
    if (!state.tts.active || !state.tts.playing) return;
    const idx = findNextReadablePara(state.tts.paraIndex, 1);
    if (idx < 0) {
      // 当前章播完
      if (state.tts.sleepMode === "chapter") {
        stopTts();
        showToast("本章朗读完成，已定时停止");
        return;
      }
      if (state.chapter?.nextId) {
        await openChapter(state.currentNovelId, state.chapter.nextId, { targetOffset: 0 });
        state.tts.paraIndex = 0;
        speakCurrentTtsParagraph();
        return;
      }
      stopTts();
      showToast("全书朗读完毕");
      return;
    }

    state.tts.paraIndex = idx;
    state.tts.chapterId = state.currentChapterId;
    syncReaderToTtsParagraph(idx);
    updateBottomFloats();
    updateTtsFeatureControls();

    const text = state.paragraphs[idx].text.trim();
    speakTextOnce(
      text,
      () => {
        if (!state.tts.active || !state.tts.playing) return;
        state.tts.paraIndex = state.tts.chapterId === state.currentChapterId ? idx + 1
          : Math.max(0, state.paragraphs.findIndex(p => p.charEnd >= state.charOffset));
        speakCurrentTtsParagraph();
      },
      (err) => {
        showToast(err.message || "朗读出错");
        state.tts.playing = false;
        updateBottomFloats();
        updateTtsFeatureControls();
      }
    );
  }

  function startTtsFromParagraph(paraIdx) {
    if (!state.chapter || !state.paragraphs.length) {
      showToast("当前无可朗读正文");
      return;
    }
    stopTtsAudioOnly();
    const startIdx = findNextReadablePara(clamp(paraIdx, 0, state.paragraphs.length - 1), 1);
    state.tts.active = true;
    state.tts.playing = true;
    state.tts.paraIndex = startIdx >= 0 ? startIdx : 0;
    startSleepTimerIfNeeded();
    setOverlay(false);
    speakCurrentTtsParagraph();
  }

  function startTtsFromCharOffset(charOffset) {
    let idx = state.paragraphs.findIndex((p) => !p.isBlank && p.charEnd >= charOffset);
    if (idx < 0) idx = 0;
    startTtsFromParagraph(idx);
  }

  function toggleTtsPlayPause() {
    if (!state.tts.active) {
      startTtsFromCharOffset(state.charOffset);
      return;
    }
    if (state.tts.playing) {
      state.tts.playing = false;
      if (state.ttsConfig.mode === "system") {
        stopTtsAudioOnly();
      } else if (ttsAudio) {
        ttsAudio.pause();
      }
    } else {
      state.tts.playing = true;
      if (state.ttsConfig.mode !== "system" && ttsAudio && ttsAudio.src) {
        ttsAudio.play().catch(() => speakCurrentTtsParagraph());
      } else {
        speakCurrentTtsParagraph();
      }
    }
    updateBottomFloats();
    updateTtsFeatureControls();
  }

  function stepTtsParagraph(dir) {
    if (!state.chapter) return;
    if (!state.tts.active) {
      startTtsFromCharOffset(state.charOffset);
      return;
    }
    const next = findNextReadablePara(state.tts.paraIndex + dir, dir);
    if (next < 0) {
      showToast(dir > 0 ? "已是本章最后一段" : "已是本章第一段");
      return;
    }
    stopTtsAudioOnly();
    state.tts.paraIndex = next;
    state.tts.playing = true;
    speakCurrentTtsParagraph();
  }

  function setSleepMode(mode) {
    state.tts.sleepMode = mode;
    shadow.querySelectorAll("#sleepTimerStrip [data-sleep]").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.sleep === mode);
    });
    startSleepTimerIfNeeded();
    updateBottomFloats();
  }

  function startSleepTimerIfNeeded() {
    clearInterval(sleepTicker);
    sleepTicker = null;
    const mins = Number(state.tts.sleepMode);
    if (!Number.isFinite(mins) || mins <= 0) {
      state.tts.sleepEndAt = 0;
      return;
    }
    state.tts.sleepEndAt = Date.now() + mins * 60000;
    sleepTicker = setInterval(() => {
      if (!state.tts.active) return;
      if (Date.now() >= state.tts.sleepEndAt) {
        stopTts();
        showToast("定时关闭已到，停止朗读");
      } else {
        updateBottomFloats();
      }
    }, 10000);
  }

  function updateTtsFeatureControls() {
    const label = !state.tts.active ? "开始朗读" : state.tts.playing ? "暂停朗读" : "继续朗读";
    const ico = state.tts.active && state.tts.playing ? ICONS.pause : ICONS.play;
    el.btnFeatTtsStart.innerHTML = ico;
    el.btnFeatTtsStart.title = label;
    el.btnFeatTtsStart.setAttribute("aria-label", label);
  }

  // ==================== 15. 自动翻页引擎 ====================
  function resetAutoTurnCountdown() {
    state.autoTurn.remaining = state.prefs.autoPageTurnInterval;
    updateBottomFloats();
  }

  function syncAutoTurnEngine() {
    clearInterval(autoTurnTicker);
    autoTurnTicker = null;
    if (!state.prefs.autoPageTurnEnabled || !state.open || state.view !== "reader") {
      updateBottomFloats();
      return;
    }
    state.autoTurn.remaining = state.prefs.autoPageTurnInterval;
    autoTurnTicker = setInterval(() => {
      if (!state.open || !state.prefs.autoPageTurnEnabled) return;
      if (state.autoTurn.paused || state.overlayOpen || state.activeModal || state.selection || state.tts.active || confirmCallback) return;
      state.autoTurn.remaining -= 1;
      if (state.autoTurn.remaining <= 0) {
        state.autoTurn.remaining = state.prefs.autoPageTurnInterval;
        turnPageAnimated(1).then((ok) => {
          if (!ok) {
            state.prefs.autoPageTurnEnabled = false;
            applyPrefs(false);
            scheduleLiveSync();
          }
        });
      }
      updateBottomFloats();
    }, 1000);
    updateBottomFloats();
  }

  // ==================== 16. 抽屉与全部弹窗 Sheet 管理 ====================
  function resetContainerScroll() {
    if (el.shell.scrollTop !== 0) el.shell.scrollTop = 0;
    if (el.root.scrollTop !== 0) el.root.scrollTop = 0;
    if (hostEl.scrollTop !== 0) hostEl.scrollTop = 0;
  }

  function setDockPanel(name = "") {
    if (name && (selectionRange || press)) clearSelection();
    if (state.dockPanel !== name) scheduleLiveSync();
    state.dockPanel = name;
    el.bottomBar.classList.toggle("has-panel", !!name);
    for (const panel of el.bottomBar.querySelectorAll("[data-panel]")) {
      panel.classList.toggle("is-open", panel.dataset.panel === name);
    }
    for (const btn of el.bottomBar.querySelectorAll("[data-dock]")) {
      btn.setAttribute("aria-expanded", String(btn.dataset.dock === name));
    }
    if (name === "features") {
      applyTtsConfigUI();
      updateTtsFeatureControls();
    }
  }

  function closeSubModal() {
    state.subModal = "";
    el.ttsConfigSheet.classList.remove("is-open");
    if (!state.activeModal) el.modalMask.classList.remove("is-open");
    resetContainerScroll();
  }

  function closeModals() {
    if (state.activeModal === "edit") state.selection = null;
    if (state.activeModal === "drawer") scheduleLiveSync();
    closeSubModal();
    state.activeModal = "";
    el.modalMask.classList.remove("is-open");
    el.drawer.classList.remove("is-open");
    el.searchSheet.classList.remove("is-open");
    el.settingsSheet.classList.remove("is-open");
    setDockPanel();
    el.editSheet.classList.remove("is-open");
    resetContainerScroll();
    updateBottomFloats();
  }

  function openModal(name) {
    if (name === "shelf") {
      setView("shelf");
      return;
    }
    closeModals();
    if (name !== "drawer") setOverlay(false);
    state.activeModal = name;
    clearSelection();
    el.modalMask.classList.add("is-open");
    if (name === "drawer") {
      scheduleLiveSync();
      $("dockChapters").setAttribute("aria-expanded", "true");
      renderDrawer();
      el.drawer.classList.add("is-open");
    } else if (name === "settings") {
      syncNovelsRoot();
      setSwitch($("switchMigrate"), true);
      el.settingsSheet.classList.add("is-open");
    } else if (name === "search") {
      el.searchQueryInput.value = state.searchQuery;
      el.replaceTargetInput.value = state.replaceText;
      el.replaceCard.style.display = state.showReplace ? "flex" : "none";
      el.searchSheet.classList.add("is-open");
      setTimeout(() => el.searchQueryInput.focus(), 180);
    } else if (name === "edit") {
      el.editSheet.classList.add("is-open");
      el.editTextarea.focus({ preventScroll: true });
    }
    updateBottomFloats();
  }

  // ---- 左侧 295px 章节 / 书签抽屉 ----
  function renderDrawer() {
    el.drawerBookTitle.textContent = currentNovelTitle();
    const bmCount = state.bookmarks.filter((b) => b.novelId === state.currentNovelId).length;
    el.drawerMeta.textContent = `共 ${state.chapters.length} 章 · ${bmCount} 个书签`;
    shadow.querySelectorAll("#drawerSeg [data-tab]").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.tab === state.drawerTab);
    });
    const showFilter = state.drawerTab === "chapters" && state.chapters.length > 20;
    el.drawerFilterWrap.classList.toggle("is-visible", showFilter);
    el.drawerFilterInput.value = state.drawerFilter;
    renderDrawerList(true);
  }

  function renderDrawerList(autoScrollCenter = false) {
    if (state.drawerTab === "chapters") {
      const kw = state.drawerFilter.trim().toLowerCase();
      const rows = kw
        ? state.chapters.filter((c) => (c.title || c.id).toLowerCase().includes(kw))
        : state.chapters;
      if (!rows.length) {
        el.drawerList.innerHTML = '<div class="ns-muted-empty">暂无匹配章节</div>';
        return;
      }
      el.drawerList.innerHTML = rows
        .map((c) => {
          const active = c.id === state.currentChapterId;
          return `
            <button type="button" class="ns-toc-item ${active ? "is-active" : ""}" data-chap-id="${esc(c.id)}">
              <div class="ns-toc-main">
                <span class="ns-toc-title">${esc(c.title || c.id)}</span>
                <span class="ns-toc-meta">${fmtWords(c.wordCount || 0)}</span>
              </div>
              ${active ? ICONS.check : ""}
            </button>
          `;
        })
        .join("");
      el.drawerList.querySelectorAll("[data-chap-id]").forEach((btn) => {
        btn.onclick = async () => {
          closeModals();
          try {
            await openChapter(state.currentNovelId, btn.dataset.chapId, { targetOffset: 0 });
          } catch (e) {
            showToast(e.message || "打开章节失败");
          }
        };
      });
      if (autoScrollCenter) {
        requestAnimationFrame(() => {
          const list = el.drawerList;
          const activeItem = list?.querySelector(".ns-toc-item.is-active");
          if (activeItem && list) {
            list.scrollTop = Math.max(0, activeItem.offsetTop - (list.clientHeight - activeItem.offsetHeight) / 2);
          }
          resetContainerScroll();
        });
      }
    } else {
      const bms = state.bookmarks.filter((b) => b.novelId === state.currentNovelId);
      if (!bms.length) {
        el.drawerList.innerHTML = '<div class="ns-muted-empty">暂无书签，分页阅读时单指向下滑可快速添加</div>';
        return;
      }
      el.drawerList.innerHTML = bms
        .map((b) => `
          <div class="ns-bm-item">
            <div class="ns-bm-content" data-bm-jump="${esc(b.id)}">
              <div class="ns-bm-chap">${esc(b.chapterTitle || b.chapterId)}</div>
              <div class="ns-bm-excerpt">${esc((b.excerpt || "").slice(0, 48))}</div>
            </div>
            <button type="button" class="ns-icon-btn" data-bm-del="${esc(b.id)}" style="width:28px;height:28px;color:var(--danger)" aria-label="删除书签">${ICONS.trash}</button>
          </div>
        `)
        .join("");

      el.drawerList.querySelectorAll("[data-bm-jump]").forEach((node) => {
        node.onclick = async () => {
          const bm = state.bookmarks.find((x) => x.id === node.dataset.bmJump);
          if (!bm) return;
          closeModals();
          await openChapter(bm.novelId, bm.chapterId, { targetOffset: bm.charOffset || 0 });
        };
      });
      el.drawerList.querySelectorAll("[data-bm-del]").forEach((btn) => {
        btn.onclick = () => {
          state.bookmarks = state.bookmarks.filter((x) => x.id !== btn.dataset.bmDel);
          persistState({ bookmarks: state.bookmarks });
          renderDrawer();
          if (!isScrollMode() && state.chapter) fillPageLayer("cur", state.chapter, state.pages, state.pageIndex);
        };
      });
    }
  }

  // ---- 一级视图切换（shelf | reader | review）与极简书架图墙 ----
  function closeShelfMoreMenu() {
    state.shelfMoreOpen = false;
    el.shelfMoreMenu.classList.remove("is-open");
  }

  function setBatchMode(enabled) {
    state.batchMode = Boolean(enabled);
    if (!state.batchMode) state.selectedIds.clear();
    el.shelfPage.classList.toggle("is-batch", state.batchMode);
    el.shelfHeadActions.style.display = state.batchMode ? "none" : "flex";
    updateBatchBar();
    renderShelf();
  }

  function filteredNovels() {
    const kw = state.shelfFilter.trim().toLowerCase();
    return kw ? state.novels.filter((n) => (n.title || n.id).toLowerCase().includes(kw)) : state.novels;
  }

  function updateBatchBar() {
    if (!state.batchMode) {
      el.shelfHeading.textContent = "书架";
      return;
    }
    const visible = filteredNovels();
    const count = state.selectedIds.size;
    el.shelfHeading.textContent = count > 0 ? `已选 ${count} 本` : "批量管理";
    const allSelected = visible.length > 0 && visible.every((n) => state.selectedIds.has(n.id));
    el.btnBatchSelectAll.textContent = allSelected ? "取消全选" : "全选";
    el.btnBatchSelectAll.disabled = visible.length === 0;

    const selectedNovels = state.novels.filter((n) => state.selectedIds.has(n.id));
    const allPinned = selectedNovels.length > 0 && selectedNovels.every((n) => n.pinned);
    el.btnBatchPin.textContent = allPinned ? "取消置顶" : "置顶";
    el.btnBatchPin.disabled = count === 0;
    el.btnBatchDelete.disabled = count === 0;
  }

  async function ensureCoverImage(novelId, coverBox) {
    if (coverCache.has(novelId)) {
      const url = coverCache.get(novelId);
      if (url && coverBox) {
        const img = document.createElement("img");
        img.src = url;
        img.alt = novelId;
        coverBox.querySelector(".ns-cover-fallback")?.replaceWith(img);
      }
      return;
    }
    try {
      const res = await api("getNovelCover", { novelId });
      const dataUrl = res.dataUrl || "";
      coverCache.set(novelId, dataUrl);
      if (dataUrl && coverBox?.isConnected) {
        const img = document.createElement("img");
        img.src = dataUrl;
        img.alt = novelId;
        coverBox.querySelector(".ns-cover-fallback")?.replaceWith(img);
      }
    } catch {}
  }

  function setSwitch(btn, on) {
    btn.classList.toggle("is-on", on);
    btn.setAttribute("aria-checked", String(on));
  }

  function syncShelfSettings() {
    el.root.dataset.shelfDensity = state.prefs.shelfDensity;
    el.root.dataset.shelfMeta = String(state.prefs.shelfShowMeta);
    for (const btn of el.settingsSheet.querySelectorAll("[data-pref]")) {
      const value = state.prefs[btn.dataset.pref];
      if (btn.dataset.value) {
        const selected = btn.dataset.value === value;
        btn.classList.toggle("is-active", selected);
        btn.setAttribute("aria-pressed", String(selected));
      } else {
        setSwitch(btn, value);
      }
    }
  }

  function syncNovelsRoot() {
    $("inputNovelsRoot").value = state.novelsRoot;
    $("btnResetNovelsRoot").title = state.defaultNovelsRoot;
  }

  async function changeNovelsRoot(resetDefault) {
    const novelsRoot = resetDefault ? state.defaultNovelsRoot : $("inputNovelsRoot").value.trim();
    if (!resetDefault && !novelsRoot) return showToast("书库路径不能为空");
    const migrate = $("switchMigrate").classList.contains("is-on");
    const apply = $("btnApplyNovelsRoot"), reset = $("btnResetNovelsRoot");
    if (apply.disabled) return;
    apply.disabled = reset.disabled = true;
    try {
      const res = await api("setNovelsRoot", { novelsRoot, migrate, resetDefault });
      updateLibrary(res);
      syncNovelsRoot();
      renderShelf();
      if (!res.changed) return showToast("书库路径未变化");
      const count = res.migratedCount;
      const skipped = res.skippedIds.length;
      const msg = count ? `已切换书库并迁移 ${count} 本书` : "已切换书库路径";
      showToast(msg + (skipped ? `，跳过 ${skipped} 本同名书` : ""), 2600);
    } catch (e) {
      showToast(e.message || "切换书库失败");
    } finally {
      apply.disabled = reset.disabled = false;
    }
  }

  async function resetPrefs() {
    try {
      const { prefs } = await api("resetPrefs");
      state.prefs = { ...DEFAULT_PREFS, ...prefs };
      pageCache.clear();
      syncTheme();
      applyPrefs(false);
      syncLivePoller();
      updateLibrary(await api("getOverview"));
      renderShelf();
      showToast("已恢复默认偏好（不影响书籍与进度）");
    } catch (e) { showToast(e.message); }
  }

  function renderShelf() {
    $("currentNovelsRoot").textContent = state.novelsRoot;
    $("novelsCount").textContent = `共 ${state.novels.length} 本书`;
    el.shelfSearchInput.value = state.shelfFilter;
    const list = filteredNovels();
    updateBatchBar();

    if (!list.length) {
      el.shelfGrid.style.display = "block";
      el.shelfGrid.innerHTML = state.shelfFilter.trim()
        ? '<div class="ns-shelf-empty"><div class="ns-shelf-empty-title">没有匹配的书籍</div><div>换个书名关键词试试</div></div>'
        : `<div class="ns-shelf-empty">
             <div class="ns-empty-ico">${ICONS.bookClosed}</div>
             <div class="ns-shelf-empty-title">书架空空如也</div>
             <div>点击右上角「更多 → 导入」导入 TXT 或 EPUB 小说</div>
             <button type="button" class="ns-btn ns-btn-accent" id="btnShelfEmptyImport">${ICONS.upload}<span>导入小说</span></button>
           </div>`;
      const emptyBtn = shadow.getElementById("btnShelfEmptyImport");
      if (emptyBtn) emptyBtn.onclick = () => el.importFileInput.click();
      return;
    }

    el.shelfGrid.style.display = "grid";
    el.shelfGrid.innerHTML = list
      .map((n) => {
        const title = n.title || n.id;
        const [c1, c2] = coverPaletteFor(title);
        const selected = state.selectedIds.has(n.id);
        const cachedCover = coverCache.get(n.id) || "";
        const subText = n.readChapterOrder > 0
          ? `${n.readChapterOrder}/${n.chapterCount}章 · ${fmtWords(n.wordCount)}`
          : (n.chapterCount ? `未读 · ${fmtWords(n.wordCount)}` : "暂无章节");
        return `
          <div class="ns-book-card ${selected ? "is-selected" : ""}" data-novel-id="${esc(n.id)}">
            <div class="ns-book-cover" data-cover-box="${esc(n.id)}">
              ${cachedCover
                ? `<img src="${cachedCover}" alt="${esc(title)}">`
                : `<div class="ns-cover-fallback" style="--cf-a:${c1};--cf-b:${c2}">
                     <div class="ns-cover-fallback-title">${esc(title)}</div>
                     <div class="ns-cover-fallback-tag">${n.chapterCount || 0}章</div>
                   </div>`}
              ${n.pinned ? `<span class="ns-pin-badge" title="已置顶">${ICONS.pinTop}</span>` : ""}
              <span class="ns-select-badge">${selected ? ICONS.check : ""}</span>
            </div>
            <div class="ns-book-card-title" title="${esc(title)}">${esc(title)}</div>
            <div class="ns-book-card-sub">${esc(subText)}</div>
          </div>
        `;
      })
      .join("");

    el.shelfGrid.querySelectorAll(".ns-book-card").forEach((card) => {
      const nid = card.dataset.novelId;
      const novel = list.find((x) => x.id === nid);
      if (novel?.hasCover && !coverCache.get(nid)) {
        ensureCoverImage(nid, card.querySelector("[data-cover-box]"));
      }
      card.onclick = async () => {
        closeShelfMoreMenu();
        if (state.batchMode) {
          if (state.selectedIds.has(nid)) state.selectedIds.delete(nid);
          else state.selectedIds.add(nid);
          renderShelf();
          return;
        }
        try {
          await openNovel(nid);
          setView("reader");
        } catch (e) {
          showToast(e.message || "打开小说失败");
        }
      };
    });
  }

  function ensureReviewFrame(frame, mode, session, scrollToParaIndex, extra = null, waitReady = false) {
    const readyPromise = waitReady && (!loadedReviewFrames.has(frame) || !!session)
      ? waitForReviewFrameReady(frame, 1500)
      : null;
    const show = () => {
      frame.onload = null;
      loadedReviewFrames.add(frame);
      syncTheme();
      if (session) frame.contentWindow.postMessage({
        type: "ns-open-review", session, scrollToParaIndex,
        keepScroll: mode === "chapter" && scrollToParaIndex == null && !!extra?.forceReload,
        ...(extra || {}),
      }, "*");
    };
    if (loadedReviewFrames.has(frame)) {
      show();
      return readyPromise;
    }
    if (!frame.onload || session) frame.onload = show;
    if (!frame.hasAttribute("src")) frame.src = `${reviewUrl}?embedded=1&mode=${mode}&theme=${state.prefs.theme}`;
    return readyPromise;
  }

  function sendChapterReview(chapter, scrollToParaIndex, opts = {}) {
    const { novelId, chapterId } = chapterReviewCurrent || chapterReviewReturn;
    const now = Date.now();
    return ensureReviewFrame(el.chapterReviewFrame, "chapter", {
      id: "ch_" + now, mode: "chapter", title: chapter.title || chapter.id,
      source: { novelId, chapterId }, originalText: chapter.content || "", paragraphs: null, updatedAt: now,
    }, scrollToParaIndex, {
      chapterOrder: state.chapterIndex.get(chapter.id) ?? 0,
      prevId: chapter.prevId || "",
      nextId: chapter.nextId || "",
      forceReload: !!opts.forceReload,
      restoring: !!opts.restoring,
    }, !!opts.waitReady);
  }

  function sendChapterReviewAndWaitReady(chapter, scrollToParaIndex, opts = {}) {
    return sendChapterReview(chapter, scrollToParaIndex, { ...opts, waitReady: true });
  }

  function openChapterReview() {
    if (!state.chapter) return showToast("暂无可批注的章节");
    if (state.tts.playing) toggleTtsPlayPause();
    chapterReviewReturn = {
      novelId: state.currentNovelId, chapterId: state.currentChapterId, charOffset: state.charOffset,
      scrollRatio: isScrollMode() ? state.scrollRatio : null,
    };
    chapterReviewCurrent = { novelId: state.currentNovelId, chapterId: state.currentChapterId };
    savePersistedChapterReview();
    const page = isScrollMode() ? null : state.pages[state.pageIndex];
    const scrollToParaIndex = page?.slices.find(s => !s.isBlank)?.paraIndex
      ?? state.paragraphs.find(p => p.charEnd >= state.charOffset)?.index ?? 0;
    setView("chapterReview");
    sendChapterReview(state.chapter, scrollToParaIndex);
  }

  async function stepChapterReview(targetChapterId) {
    if (!targetChapterId || !chapterReviewActive() || !chapterReviewCurrent) return;
    const anchor = chapterReviewReturn;
    const { novelId } = chapterReviewCurrent;
    try {
      const ch = await fetchChapter(novelId, targetChapterId);
      if (anchor !== chapterReviewReturn || !chapterReviewActive()) return;
      chapterReviewCurrent = { novelId, chapterId: ch.id };
      savePersistedChapterReview();
      sendChapterReview(ch, null);
    } catch (e) {
      el.chapterReviewFrame.contentWindow?.postMessage({ type: "ns-chapter-review-step-failed" }, "*");
      showToast(e.message || "切换章节失败");
    }
  }

  async function refreshChapterReview() {
    const anchor = chapterReviewReturn;
    const cur = chapterReviewCurrent;
    if (!anchor || !cur) return;
    const { novelId, chapterId } = cur;
    try {
      const chapter = await fetchChapter(novelId, chapterId, true);
      if (anchor !== chapterReviewReturn || chapterReviewCurrent?.chapterId !== chapterId) return;
      if (state.currentNovelId === novelId && state.currentChapterId === chapterId) {
        pageCache.clear();
        state.chapter = chapter;
        state.paragraphs = parseParagraphs(chapter.content);
      }
      sendChapterReview(chapter, null, { forceReload: true });
      showToast("已刷新");
    } catch (e) {
      showToast(e.message);
    }
  }

  async function leaveChapterReview() {
    clearPersistedChapterReview();
    el.chapterReviewFrame.contentWindow?.postMessage({ type: "ns-clear-chapter-review" }, "*");
    const { novelId, chapterId, charOffset, scrollRatio } = chapterReviewReturn;
    chapterReviewReturn = null;
    chapterReviewCurrent = null;
    try {
      if (!state.chapter || state.currentNovelId !== novelId || state.currentChapterId !== chapterId) {
        await openNovel(novelId, chapterId, { targetOffset: charOffset, targetRatio: scrollRatio });
      } else {
        // 按原锚点恢复分页或连续滚动，兼容批注期间的尺寸变化和正文刷新。
        renderCurrentChapter(charOffset, { targetRatio: scrollRatio });
      }
      if (state.chapter) state.charOffset = Math.min(charOffset, state.chapter.content.length);
    } catch (e) {
      showToast(e.message);
    }
    setView("reader");
  }

  async function setView(nextView, opts = {}) {
    const prev = state.view;
    if (state.activeModal === "settings" && nextView !== "shelf") {
      closeConfirm();
      closeModals();
    }
    if (prev === "reader" && nextView !== "reader") {
      if (liveTimer || liveQueued) sendLiveState();
      closeModals();
      setOverlay(false);
      clearSelection();
      clearInterval(autoTurnTicker);
      autoTurnTicker = null;
    }
    closeShelfMoreMenu();
    state.view = nextView;
    if (prev !== nextView && !opts.silentSync) scheduleLiveSync();
    el.shelfPage.classList.toggle("is-active", nextView === "shelf");
    el.reviewPage.classList.toggle("is-active", nextView === "review");
    el.chapterReviewPage.classList.toggle("is-active", nextView === "chapterReview");

    if (nextView === "shelf") {
      if (!opts.silentSync) {
        try { updateLibrary(await api("getOverview")); } catch {}
      }
      renderShelf();
    } else if (nextView === "reader") {
      if (!opts.silentSync) scheduleProgressSave();
      syncAutoTurnEngine();
    } else if (nextView === "review") {
      const ready = ensureReviewFrame(el.reviewFrame, "global", opts.session, null, null, !!opts.waitReady);
      if (ready) await ready;
    }
    syncLivePoller();
  }

  async function handleImportFiles(fileList) {
    const files = [...(fileList || [])].filter((f) => /\.(txt|epub)$/i.test(f.name));
    if (!files.length) {
      showToast("请选择 .txt 或 .epub 文件");
      return;
    }
    el.importProgressTip.style.display = "block";
    let successCount = 0;
    let projectBoundCount = 0;

    for (let i = 0; i < files.length; i++) {
      const f = files[i];
      el.importProgressTip.textContent = `正在导入 (${i + 1}/${files.length})：${f.name} ...`;
      try {
        const b64 = await fileToBase64(f);
        let res;
        try {
          res = await api("importBook", {
            fileName: f.name,
            contentBase64: b64,
            autoSplit: !!state.prefs.autoSplitTxtOnImport,
          });
        } catch (err) {
          if (/\.txt$/i.test(f.name) && /未知书库操作/.test(err.message || "")) {
            const content = await fileToText(f);
            res = await api("importTxt", { fileName: f.name, content, autoSplit: !!state.prefs.autoSplitTxtOnImport });
          } else {
            throw err;
          }
        }
        successCount++;
        // 导入小说自动创建并绑定项目（📖 书名，主题标色 #d65c78）
        if (state.prefs.autoBindProjectOnImport && typeof ctx?.createAndBindProject === "function" && res?.novelDir) {
          try {
            const bookTitle = res.title || res.novelId;
            await ctx.createAndBindProject({
              name: `📖 ${bookTitle}`,
              description: `小说项目（共 ${res.importedChapters || 0} 章 · ${fmtWords(res.wordCount || 0)}）`,
              workspacePath: res.novelDir,
              color: "#d65c78",
            });
            projectBoundCount++;
          } catch (projErr) {
            console.warn("[novel-studio] createAndBindProject failed:", projErr);
          }
        }
      } catch (e) {
        showToast(`导入 ${f.name} 失败：${e.message}`);
      }
    }

    el.importProgressTip.style.display = "none";
    el.importFileInput.value = "";
    if (successCount > 0) {
      coverCache.clear();
      await loadOverview();
      renderShelf();
      showToast(projectBoundCount > 0 ? `已导入 ${successCount} 本并创建项目` : `成功导入 ${successCount} 本书`);
    }
  }

  // ==================== 17. 打开与关闭（兼容桌面 panel 与手机 fullscreen） ====================
  async function ensureVisibleShell(opts = {}) {
    clearTimeout(swipeCloseTimer);
    clearTimeout(closeHideTimer);
    if (!cssLoaded) await cssLoadedPromise;
    if (disposed) return false;
    if (!isPanel) {
      const wasHidden = hostEl.style.display === "none";
      el.shell.style.transform = "";
      el.backdrop.style.opacity = "";
      state.open = true;
      showHost(true);
      resetContainerScroll();
      if (wasHidden && !opts.fromSwipe) void el.shell.offsetWidth;
      el.root.classList.add("is-open");
      syncSystemBars(true);
    } else {
      state.open = true;
    }
    return true;
  }

  async function openShelf(opts = {}) {
    if (!await ensureVisibleShell(opts)) return;
    try {
      if (!state.overviewLoaded) await loadOverview();
    } catch {}
    if (state.batchMode) setBatchMode(false);
    await setView("shelf", opts);
  }

  async function openReview(session = null, opts = {}) {
    if (!await ensureVisibleShell(opts)) return;
    try {
      if (!state.overviewLoaded) await loadOverview();
    } catch {}
    await setView("review", { session, waitReady: !!opts.waitReady });
  }

  async function openReader(targetNovelId = "", targetChapterId = "", opts = {}) {
    if (!await ensureVisibleShell(opts)) return;

    try {
      if (!state.overviewLoaded) {
        await loadOverview();
      } else {
        updateLibrary(await api("getOverview"));
      }

      if (targetNovelId) {
        await openNovel(targetNovelId, targetChapterId);
        await setView("reader");
      } else if (opts.defaultToShelf !== false) {
        await setView("shelf");
      } else if (!state.chapter) {
        const nid =
          state.currentNovelId && state.novels.some((n) => n.id === state.currentNovelId)
            ? state.currentNovelId
            : state.novels[0]?.id || "";
        if (nid) {
          await openNovel(nid, state.currentChapterId);
          await setView("reader");
        } else {
          await setView("shelf");
        }
      } else {
        await setView("reader");
      }
      resetContainerScroll();
    } catch (e) {
      showToast(e.message || "加载书库失败");
      await setView("shelf");
    }
  }

  function closeReader() {
    if (isPanel) {
      if (!chapterReviewActive()) setView("shelf");
      return;
    }
    if (!state.open) return;
    if (liveTimer || liveQueued) sendLiveState();
    closeModals();
    setOverlay(false);
    clearSelection();
    state.open = false;
    syncLivePoller();
    closeConfirm();
    clearInterval(autoTurnTicker);
    autoTurnTicker = null;
    el.shell.style.transform = "";
    el.backdrop.style.opacity = "";
    el.root.classList.remove("is-open", "is-swiping");
    resetContainerScroll();
    syncSystemBars(false);
    clearTimeout(closeHideTimer);
    closeHideTimer = setTimeout(() => {
      if (!state.open && !disposed) hideHost();
    }, 300);
    if (typeof options.onClose === "function") options.onClose();
  }

  // ==================== 18. 全控件事件绑定 ====================
  // 空状态按钮
  $("btnEmptyShelf").onclick = () => setView("shelf");
  $("btnEmptyWrite").onclick = () => closeReader();

  // 悬浮顶栏
  $("btnTopBack").onclick = () => setView("shelf");
  $("btnTopAnnotate").onclick = openChapterReview;
  $("btnTopSearch").onclick = () => openModal("search");

  // 悬浮底栏进度与 4 键
  el.btnPrevChapter.onclick = () => state.chapter?.prevId && openChapter(state.currentNovelId, state.chapter.prevId, { targetOffset: 0 });
  el.btnNextChapter.onclick = () => state.chapter?.nextId && openChapter(state.currentNovelId, state.chapter.nextId, { targetOffset: 0 });

  el.pageSlider.addEventListener("input", () => {
    const val = Number(el.pageSlider.value);
    const { chapter } = sliderTarget(val);
    paintSlider(val);
    el.sliderPreview.classList.add("is-visible");
    const title = chapter.title || chapter.id;
    const label = chapter.order && !/^第.+?[章节回卷]/.test(title) ? `第${chapter.order}章 ${title}` : title;
    el.sliderPreview.textContent = `${formatProgress(val)} · ${label}`;
  });
  // 拖回原点松手时浏览器可能不会派发 change。
  el.pageSlider.onpointerup = el.pageSlider.onpointercancel = () => el.sliderPreview.classList.remove("is-visible");
  el.pageSlider.addEventListener("change", async () => {
    el.sliderPreview.classList.remove("is-visible");
    if (!state.chapter) return;
    const { chapter, ratio } = sliderTarget(Number(el.pageSlider.value));
    if (chapter.id !== state.currentChapterId) {
      try {
        await openChapter(state.currentNovelId, chapter.id, { targetRatio: ratio });
      } catch (e) {
        updateProgress();
        showToast(e.message || "打开章节失败");
      }
    } else if (isScrollMode()) {
      scrollToRatio(ratio);
      updateProgress();
      scheduleProgressSave();
    } else {
      const offset = Math.round(state.chapter.content.length * ratio);
      commitResolvedTarget({ sameChapter: true, pageIndex: findPageIndexByOffset(state.pages, offset) });
    }
  });

  $("dockChapters").onclick = () => openModal("drawer");
  el.dockTheme.onclick = () => {
    toggleTheme();
    setDockPanel("theme");
  };
  for (const btn of el.bottomBar.querySelectorAll("[data-pair]")) {
    btn.onclick = () => changeTheme(state.prefs.theme, btn.dataset.pair);
  }
  $("dockTypography").onclick = () => setDockPanel(state.dockPanel === "typography" ? "" : "typography");
  $("dockFeatures").onclick = () => setDockPanel(state.dockPanel === "features" ? "" : "features");

  // 模态遮罩点击关闭
  el.modalMask.onclick = () => {
    if (state.subModal) closeSubModal();
    else closeModals();
  };

  // 抽屉事件
  shadow.querySelectorAll("#drawerSeg [data-tab]").forEach((btn) => {
    btn.onclick = () => {
      state.drawerTab = btn.dataset.tab;
      renderDrawer();
    };
  });
  el.drawerFilterInput.oninput = () => {
    state.drawerFilter = el.drawerFilterInput.value;
    renderDrawerList(false);
  };

  // 极简书架事件
  if (el.btnShelfBackChat) el.btnShelfBackChat.onclick = () => closeReader();

  el.btnShelfSearchToggle.onclick = () => {
    closeShelfMoreMenu();
    state.shelfSearchOpen = !state.shelfSearchOpen;
    el.shelfSearchBar.classList.toggle("is-open", state.shelfSearchOpen);
    if (state.shelfSearchOpen) {
      el.shelfSearchInput.focus();
    } else if (state.shelfFilter) {
      state.shelfFilter = "";
      el.shelfSearchInput.value = "";
      renderShelf();
    }
  };
  el.btnShelfSearchClose.onclick = () => {
    state.shelfSearchOpen = false;
    state.shelfFilter = "";
    el.shelfSearchInput.value = "";
    el.shelfSearchBar.classList.remove("is-open");
    renderShelf();
  };
  el.shelfSearchInput.oninput = () => {
    state.shelfFilter = el.shelfSearchInput.value;
    renderShelf();
  };

  el.btnShelfReview.onclick = () => {
    closeShelfMoreMenu();
    setView("review");
  };

  el.btnShelfMore.onclick = (e) => {
    e.stopPropagation();
    state.shelfMoreOpen = !state.shelfMoreOpen;
    el.shelfMoreMenu.classList.toggle("is-open", state.shelfMoreOpen);
  };
  shadow.addEventListener("click", (e) => {
    if (state.shelfMoreOpen && !e.composedPath().includes(el.shelfMoreMenu) && !e.composedPath().includes(el.btnShelfMore)) {
      closeShelfMoreMenu();
    }
  });

  el.menuImportBook.onclick = () => {
    closeShelfMoreMenu();
    el.importFileInput.click();
  };
  el.importFileInput.onchange = () => handleImportFiles(el.importFileInput.files);

  el.menuBatchMode.onclick = () => {
    closeShelfMoreMenu();
    setBatchMode(true);
  };

  el.menuThemeToggle.onclick = () => {
    closeShelfMoreMenu();
    toggleTheme();
  };

  $("menuShelfSettings").onclick = () => {
    closeShelfMoreMenu();
    openModal("settings");
  };
  $("btnCloseSettings").onclick = closeModals;
  $("btnOpenNovelsRoot").onclick = async () => {
    try {
      await api("openNovelsRoot");
      showToast("已打开书库文件夹");
    } catch (e) {
      showToast(e.message || "打开文件夹失败");
    }
  };
  $("btnCopyNovelsRoot").onclick = async () => {
    const copied = await copyTextToClipboard(state.novelsRoot).catch(() => false);
    showToast(copied ? "已复制书库路径" : "复制失败");
  };
  $("switchMigrate").onclick = function () { setSwitch(this, !this.classList.contains("is-on")); };
  $("btnApplyNovelsRoot").onclick = () => changeNovelsRoot(false);
  $("btnResetNovelsRoot").onclick = () => changeNovelsRoot(true);
  $("btnResetPrefs").onclick = () => showConfirm("重置阅读与书架偏好", "确定恢复默认偏好？不会影响书库路径、书籍与阅读进度。", resetPrefs);

  for (const btn of el.settingsSheet.querySelectorAll("[data-pref]")) {
    btn.onclick = async () => {
      const key = btn.dataset.pref;
      const value = btn.dataset.value ?? !state.prefs[key];
      if (value === state.prefs[key]) return;
      state.prefs[key] = value;
      syncShelfSettings();
      syncLivePoller();
      await sendLiveState();
      if (key === "shelfSort") {
        try {
          updateLibrary(await api("getOverview"));
          renderShelf();
        } catch (e) { showToast(e.message); }
      }
    };
  }

  // 批量管理底栏：全选 / 置顶 / 永久删除 / 完成
  el.btnBatchSelectAll.onclick = () => {
    const visible = filteredNovels();
    const allSelected = visible.length > 0 && visible.every((n) => state.selectedIds.has(n.id));
    if (allSelected) {
      visible.forEach((n) => state.selectedIds.delete(n.id));
    } else {
      visible.forEach((n) => state.selectedIds.add(n.id));
    }
    renderShelf();
  };

  el.btnBatchPin.onclick = async () => {
    const ids = [...state.selectedIds];
    if (!ids.length) return;
    const selectedNovels = state.novels.filter((n) => state.selectedIds.has(n.id));
    const allPinned = selectedNovels.length > 0 && selectedNovels.every((n) => n.pinned);
    try {
      await api("batchPinNovels", { novelIds: ids, pinned: !allPinned });
      await loadOverview();
      setBatchMode(false);
      showToast(allPinned ? `已取消置顶 ${ids.length} 本` : `已置顶 ${ids.length} 本`);
    } catch (e) {
      showToast(e.message || "置顶操作失败");
    }
  };

  el.btnBatchDelete.onclick = () => {
    const ids = [...state.selectedIds];
    if (!ids.length) return;
    const label = ids.length === 1 ? `《${ids[0]}》` : `选中的 ${ids.length} 本小说`;
    showConfirm("永久删除小说", `确定永久删除 ${label} 在磁盘上的整本小说目录及所有章节文件吗？此操作无法恢复。`, async () => {
      try {
        await api("batchDeleteNovels", { novelIds: ids });
        ids.forEach((id) => coverCache.delete(id));
        chapterCache.clear();
        pageCache.clear();
        await loadOverview();
        if (ids.includes(state.currentNovelId)) {
          state.currentNovelId = "";
          state.currentChapterId = "";
          setChapters([]);
          state.chapter = null;
        }
        setBatchMode(false);
        showToast(`已永久删除 ${ids.length} 本小说`);
      } catch (e) {
        showToast(e.message || "删除失败");
      }
    });
  };

  el.btnBatchDone.onclick = () => setBatchMode(false);

  const onWindowMessage = (ev) => {
    if (ev.data?.type === "ns-review-ready") {
      if (ev.source === el.chapterReviewFrame.contentWindow) resolveReviewFrameReady(el.chapterReviewFrame);
      else if (ev.source === el.reviewFrame.contentWindow) resolveReviewFrameReady(el.reviewFrame);
      return;
    }
    if (ev.source === el.chapterReviewFrame.contentWindow && chapterReviewActive()) {
      if (ev.data?.type === "ns-review-back") leaveChapterReview();
      else if (ev.data?.type === "ns-chapter-review-refresh") refreshChapterReview();
      else if (ev.data?.type === "ns-chapter-review-step") stepChapterReview(ev.data.chapterId);
    } else if (ev.source === el.reviewFrame.contentWindow && state.view === "review" && ev.data?.type === "ns-review-back") {
      setView("shelf");
    }
  };
  window.addEventListener("message", onWindowMessage);

  // 搜索与全局替换事件
  $("btnCloseSearch").onclick = closeModals;
  $("btnToggleReplace").onclick = () => {
    state.showReplace = !state.showReplace;
    el.replaceCard.style.display = state.showReplace ? "flex" : "none";
  };
  $("btnRunSearch").onclick = runFullSearch;
  el.searchQueryInput.onkeydown = (e) => { if (e.key === "Enter") runFullSearch(); };
  el.replaceTargetInput.oninput = () => { state.replaceText = el.replaceTargetInput.value; };
  $("btnRunReplaceAll").onclick = runGlobalReplace;

  // 底部搜索导航条
  $("btnSearchPrev").onclick = () => jumpToSearchMatch(state.searchNavIndex - 1);
  $("btnSearchNext").onclick = () => jumpToSearchMatch(state.searchNavIndex + 1);
  $("btnSearchReturn").onclick = returnToSearchOrigin;
  $("btnSearchNavClose").onclick = () => {
    state.searchNavActive = false;
    state.searchNavIndex = -1;
    state.searchOrigin = null;
    if (state.chapter) renderCurrentChapter(state.charOffset, { keepScroll: true });
    updateBottomFloats();
  };

  // 排版设置事件
  $("btnCloseTypo").onclick = () => setDockPanel();
  function setLayout(key, value) {
    state.prefs[key] = value;
    pageCache.clear();
    applyPrefs(true);
    scheduleLiveSync();
  }
  el.rangeFontSize.oninput = () => setLayout("fontSize", Number(el.rangeFontSize.value));
  el.rangeLineSpacing.oninput = () => setLayout("lineSpacing", Number(el.rangeLineSpacing.value));
  el.rangeParaSpacing.oninput = () => setLayout("paragraphSpacing", Number(el.rangeParaSpacing.value));
  el.rangePadX.oninput = () => setLayout("horizontalPadding", Number(el.rangePadX.value));
  el.switchIndent.onclick = () => setLayout("firstLineIndent", !state.prefs.firstLineIndent);
  el.switchPaperTexture.onclick = () => {
    state.prefs.paperTexture = !state.prefs.paperTexture;
    applyPrefs(false);
    scheduleLiveSync();
  };
  shadow.querySelectorAll("#transitionSeg [data-mode]").forEach((btn) => {
    btn.onclick = () => setLayout("pageTransition", btn.dataset.mode);
  });

  // 功能设置事件
  $("btnCloseFeatures").onclick = () => setDockPanel();
  el.btnFeatTtsStart.onclick = () => {
    if (!state.tts.active) {
      closeModals();
      startTtsFromCharOffset(state.charOffset);
    } else {
      toggleTtsPlayPause();
    }
  };
  $("btnFeatTtsPrev").onclick = () => stepTtsParagraph(-1);
  $("btnFeatTtsNext").onclick = () => stepTtsParagraph(1);
  $("btnFeatTtsStop").onclick = stopTts;
  el.rangeTtsRate.oninput = () => {
    state.ttsConfig.rate = Number(el.rangeTtsRate.value);
    el.valTtsRate.textContent = `${state.ttsConfig.rate.toFixed(2)}x`;
    if (ttsAudio) ttsAudio.playbackRate = state.ttsConfig.rate;
    scheduleTtsSave();
  };
  shadow.querySelectorAll("#sleepTimerStrip [data-sleep]").forEach((btn) => {
    btn.onclick = () => setSleepMode(btn.dataset.sleep);
  });
  $("btnOpenTtsConfig").onclick = () => {
    clearSelection();
    state.subModal = "ttsConfig";
    el.modalMask.classList.add("is-open");
    applyTtsConfigUI();
    el.ttsConfigSheet.classList.add("is-open");
  };
  $("btnCloseTtsConfig").onclick = closeSubModal;

  el.switchAutoTurn.onclick = () => {
    state.prefs.autoPageTurnEnabled = !state.prefs.autoPageTurnEnabled;
    state.autoTurn.paused = false;
    applyPrefs(false);
    scheduleLiveSync();
  };
  el.rangeAutoInterval.oninput = () => {
    state.prefs.autoPageTurnInterval = Number(el.rangeAutoInterval.value);
    el.valAutoInterval.textContent = `${state.prefs.autoPageTurnInterval}秒`;
    state.autoTurn.remaining = state.prefs.autoPageTurnInterval;
    scheduleLiveSync();
    updateBottomFloats();
  };

  // 朗读引擎配置事件
  shadow.querySelectorAll("#ttsModeSeg [data-tts-mode]").forEach((btn) => {
    btn.onclick = () => {
      state.ttsConfig.mode = btn.dataset.ttsMode;
      applyTtsConfigUI();
      scheduleTtsSave();
    };
  });

  function syncFishInputsToState() {
    state.ttsConfig.fishApiUrl = el.inputFishUrl.value.trim() || "https://api.fish.audio";
    state.ttsConfig.fishApiKey = el.inputFishKey.value.trim();
    state.ttsConfig.fishModel = el.selectFishModel.value || $("customFishModel").value.trim() || DEFAULT_TTS_CONFIG.fishModel;
    state.ttsConfig.fishReferenceId = el.inputFishRefId.value.trim();
  }
  function syncCustomInputsToState() {
    state.ttsConfig.customBaseUrl = el.inputCustomUrl.value.trim();
    state.ttsConfig.customApiKey = el.inputCustomKey.value.trim();
    state.ttsConfig.customVoice = el.inputCustomVoice.value.trim();
  }

  el.selectFishModel.onchange = () => { $("customFishModel").hidden = !!el.selectFishModel.value; };
  $("fishQuery").oninput = $("fishLanguage").onchange = renderFishVoices;
  $("btnFetchFish").onclick = async () => {
    const btn = $("btnFetchFish");
    btn.disabled = true;
    btn.textContent = "正在拉取…";
    try {
      const res = await api("fetchFishModels", {
        fishApiUrl: el.inputFishUrl.value.trim(), fishApiKey: el.inputFishKey.value.trim(),
      });
      const selected = el.selectFishModel.value || $("customFishModel").value.trim();
      updateFishModels(res.models);
      showFishModel(selected);
      fishVoices = res.voices;
      $("fishResults").hidden = !fishVoices.length;
      const languages = new Set(fishVoices.flatMap(v => v.languages));
      $("fishLanguage").replaceChildren(new Option("全部语言", ""), ...Array.from(languages, lang => new Option(lang, lang)));
      renderFishVoices();
      const engines = res.remoteCount ? `在线引擎 ${res.remoteCount} 个` : "未获取在线引擎，使用内置清单";
      showToast(`${engines} · ${res.voiceError ? `音色拉取失败：${res.voiceError}` : `音色 ${fishVoices.length} 个`}`, 3200);
    } catch (e) {
      showToast(e.message);
    } finally {
      btn.disabled = false;
      btn.textContent = "拉取最新模型与音色";
    }
  };
  $("btnSaveFishConfig").onclick = () => {
    syncFishInputsToState();
    scheduleTtsSave();
    showToast("已保存 Fish 配置");
  };
  $("btnAddFishPreset").onclick = () => {
    syncFishInputsToState();
    const name = el.inputFishPresetName.value.trim();
    if (!name) return showToast("请输入预设名称");
    state.ttsConfig.fishPresets = state.ttsConfig.fishPresets || [];
    state.ttsConfig.fishPresets.push({ name, referenceId: state.ttsConfig.fishReferenceId });
    el.inputFishPresetName.value = "";
    renderFishPresets();
    scheduleTtsSave();
    showToast(`已保存预设：${name}`);
  };
  $("btnSaveCustomConfig").onclick = () => {
    syncCustomInputsToState();
    scheduleTtsSave();
    showToast("已保存自建接口配置");
  };

  const runTtsPreview = (mode) => {
    if (mode === "fish") syncFishInputsToState();
    if (mode === "custom") syncCustomInputsToState();
    state.ttsConfig.mode = mode;
    scheduleTtsSave();
    showToast("正在试听朗读...");
    speakTextOnce("这是一段语音朗读试听，祝你阅读愉快。", () => showToast("试听完成"), (err) => showToast(err.message || "试听失败"));
  };
  $("btnTestSystemVoice").onclick = () => runTtsPreview("system");
  $("btnTestFishVoice").onclick = () => runTtsPreview("fish");
  $("btnTestCustomVoice").onclick = () => runTtsPreview("custom");

  // 底部朗读浮条事件
  $("btnTtsPrev").onclick = () => stepTtsParagraph(-1);
  $("btnTtsNext").onclick = () => stepTtsParagraph(1);
  el.btnTtsToggle.onclick = toggleTtsPlayPause;
  el.btnTtsPillToggle.onclick = toggleTtsPlayPause;
  $("btnTtsCollapse").onclick = () => { state.tts.collapsed = true; updateBottomFloats(); };
  $("btnTtsPillExpand").onclick = () => { state.tts.collapsed = false; updateBottomFloats(); };
  $("btnTtsOverlay").onclick = () => setOverlay(true);
  $("btnTtsStop").onclick = stopTts;

  // 底部自动翻页胶囊事件
  el.btnAutoTurnPause.onclick = () => {
    state.autoTurn.paused = !state.autoTurn.paused;
    updateBottomFloats();
  };
  $("btnAutoTurnClose").onclick = () => {
    state.prefs.autoPageTurnEnabled = false;
    state.autoTurn.paused = false;
    applyPrefs(false);
    scheduleLiveSync();
  };

  // 原生菜单和气泡共享同一组动作。
  async function copyTextToClipboard(text) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      const input = document.createElement("textarea");
      input.style.cssText = "position:fixed;left:0;top:0;opacity:0";
      input.readOnly = true;
      input.value = text;
      el.shell.append(input);
      input.select();
      try { return document.execCommand("copy"); }
      finally { input.remove(); }
    }
  }

  const editSave = $("btnEditSave");
  el.editTextarea.oninput = () => {
    const text = el.editTextarea.value;
    el.editNewCount.textContent = `当前 ${text.length} 字`;
    editSave.disabled = !!writingExcerpt || text === el.editTextarea.defaultValue;
  };
  $("btnEditCancel").onclick = closeModals;
  editSave.onclick = async () => {
    const target = state.selection;
    if (!target || editSave.disabled) return;
    const { text: orig, charStart: hint } = target;
    const next = orig.includes("\r\n") ? el.editTextarea.value.replace(/\n/g, "\r\n") : el.editTextarea.value;
    editSave.disabled = true;
    try {
      await applyReplaceExcerpt(orig, next, hint);
      if (state.selection === target) closeModals();
      showToast("已保存回写至磁盘");
    } catch (e) {
      el.editTextarea.oninput();
      showToast(e.message || "保存回写失败");
    }
  };

  async function selectionAction(action) {
    const target = state.selection;
    if (!target || writingExcerpt || !canSelect()) return;
    const { text: orig, charStart: hint } = target;
    if (action === "edit") {
      el.editTextarea.value = orig;
      el.editTextarea.defaultValue = el.editTextarea.value;
      el.editOriginalCount.textContent = `原文 ${el.editTextarea.value.length} 字`;
      el.editTextarea.oninput();
      return openModal("edit");
    }
    if (action === "delete") {
      // showConfirm 会清除选区；滚动模式下选中的可能是相邻章节。
      const novelId = state.currentNovelId;
      const chapterId = target.chapter.id;
      const remove = async () => {
        if (!canSelect() || state.currentNovelId !== novelId || writingExcerpt) return;
        try {
          await applyReplaceExcerpt(orig, "", hint, chapterId);
          if (state.selection === target) clearSelection();
          showToast(`已删除 ${orig.length} 字`);
        } catch (e) { showToast(e.message || "删除失败"); }
      };
      if (state.prefs.confirmDeleteSelection) {
        return showConfirm("确认删除选中正文", `确定删除选中的 ${orig.length} 字并写回原文件？此操作无法撤销。`, remove);
      }
      return remove();
    }
    try {
      if (action === "copy") {
        showToast(await copyTextToClipboard(orig) ? "已复制选中正文" : "复制失败");
      } else return;
      if (state.selection === target) clearSelection();
    } catch (e) {
      showToast(e.message || "复制失败");
    }
  }
  $("btnSelCopy").onclick = () => selectionAction("copy");
  $("btnSelEdit").onclick = () => selectionAction("edit");
  $("btnSelDelete").onclick = () => selectionAction("delete");
  const nativeSelectionAction = action => {
    if (!hasNativeReaderMenu() || !canSelect()) return;
    syncSelectionFromDom();
    selectionAction(action);
  };
  window.__novelStudioNativeSelectionAction = nativeSelectionAction;
  updateSelectionMode();
  touchMedia.addEventListener("change", updateSelectionMode);

  // 二次确认框事件
  $("btnConfirmCancel").onclick = closeConfirm;
  $("btnConfirmOk").onclick = () => {
    const fn = confirmCallback;
    closeConfirm();
    if (typeof fn === "function") fn();
  };

  // 窗口或右栏容器尺寸变化自动重排分页并保持偏移
  const onResize = () => {
    updateSelectionMode();
    if (state.open && (state.view === "review" || chapterReviewActive())) return syncTheme();
    if (!state.open || state.view !== "reader" || !state.chapter) return;
    if (isScrollMode()) {
      scrollToRatio(state.scrollRatio);
      positionSelectionUi();
      return updateProgress();
    }
    positionSelectionUi();
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      pageCache.clear();
      renderCurrentChapter(state.charOffset);
    }, 160);
  };
  window.addEventListener("resize", onResize);
  if (typeof ResizeObserver === "function") {
    stageResizeObserver = new ResizeObserver(onResize);
    stageResizeObserver.observe(el.stage);
  }

  // 桌面键盘快捷键
  const onKeyDown = (e) => {
    if (!state.open) return;
    if (confirmCallback || state.activeModal === "settings") {
      if (e.key !== "Escape") return;
      e.preventDefault();
      return confirmCallback ? closeConfirm() : closeModals();
    }
    if (state.view !== "reader") return;
    const active = shadow.activeElement || document.activeElement;
    const typing = active && (active.tagName === "INPUT" || active.tagName === "TEXTAREA");
    if (e.key === "Escape") {
      e.preventDefault();
      if (state.subModal) closeSubModal();
      else if (state.activeModal) closeModals();
      else if (state.dockPanel) setDockPanel();
      else if (state.overlayOpen) setOverlay(false);
      else if (state.selection) clearSelection();
      else setView("shelf");
    } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "f") {
      e.preventDefault();
      openModal("search");
    } else if (!typing && !state.activeModal && !state.overlayOpen) {
      if (e.key === "ArrowLeft") turnPageAnimated(-1);
      else if (e.key === "ArrowRight") turnPageAnimated(1);
    }
  };
  window.addEventListener("keydown", onKeyDown);

  // ==================== 19. 后端事件监听（openView / openReader / openReview / chapterUpdated） ====================
  const unsubEvent = typeof ctx?.onEvent === "function"
    ? ctx.onEvent(async (event, data) => {
        if (disposed) return;
        if (options.ignoreHostEvents && (event === "openView" || event === "openReader" || event === "openReview")) return;
        if (event === "readerSync") {
          if (state.prefs.crossDeviceSync === false) return;
          await receiveLiveState(data);
        } else if (event === "openView") {
          const v = data?.view || "shelf";
          if (v === "shelf") openShelf();
          else if (v === "reader") openReader(data?.novelId || "", data?.chapterId || "");
          else if (v === "review") openReview(data?.session || null);
        } else if (event === "openReader" && data?.novelId) {
          openReader(data.novelId, data.chapterId || "");
        } else if (event === "openReview") {
          openReview(data?.session || null);
        } else if (event === "chapterUpdated" && data?.novelId) {
          // replaceExcerpt 在返回新章前会广播同一份写入，不重复拉取/重排。
          if (writingExcerpt === cacheKey(data.novelId, data.chapterId)) return;
          chapterCache.delete(cacheKey(data.novelId, data.chapterId));
          pageCache.clear();
          if (state.currentNovelId === data.novelId) {
            try {
              const res = await api("listChapters", { novelId: data.novelId });
              if (state.currentNovelId !== data.novelId) return;
              setChapters(res.chapters || []);
              const node = scrollSection(data.chapterId);
              if (node && state.chapterIndex.has(data.chapterId)) {
                const ch = await fetchChapter(data.novelId, data.chapterId, true);
                if (node.isConnected) refreshScrollChapter(node, ch);
              } else if (state.currentChapterId === data.chapterId) {
                const keepOffset = state.charOffset;
                await openChapter(data.novelId, data.chapterId, { targetOffset: keepOffset, force: true, silent: true });
                if (state.open && state.view === "reader") showToast(`已静默更新：${data.title || data.chapterId}`);
              } else {
                if (state.chapter && !isScrollMode() && state.pages.length) {
                  fillPageFooter(el.curFooter, state.chapter, state.pages, state.pageIndex);
                }
                updateProgress();
                if (state.activeModal === "drawer") renderDrawer();
              }
            } catch {}
          }
          if (state.view === "shelf") {
            api("getOverview").then((ov) => {
              updateLibrary(ov);
              if (state.view === "shelf") renderShelf();
            }).catch(() => {});
          }
        }
      })
    : null;

  async function restoreChapterReview() {
    const saved = readPersistedChapterReview();
    if (!saved) return false;
    const novelId = saved.returnAnchor.novelId;
    if (state.novels.some(n => n.id === novelId)) {
      try {
        const list = await api("listChapters", { novelId });
        setChapters(list.chapters || []);
        const ch = await fetchChapter(novelId, saved.current.chapterId);
        chapterReviewReturn = saved.returnAnchor;
        chapterReviewCurrent = { novelId, chapterId: ch.id };
        await setView("chapterReview", { silentSync: true });
        await sendChapterReviewAndWaitReady(ch, null, { restoring: true });
        return true;
      } catch {
        chapterReviewReturn = chapterReviewCurrent = null;
      }
    }
    clearPersistedChapterReview(true);
    return false;
  }

  async function resume(opts = {}) {
    if (!await ensureVisibleShell(opts)) return;
    // 从聊天返回保留当前视图，只跟随上次离开之后的新操作。
    if (state.overviewLoaded) {
      if (chapterReviewActive()) syncTheme();
      syncLivePoller();
      await pollLiveState();
      syncAutoTurnEngine();
      return;
    }

    try {
      const { intent } = await api("consumeOpenIntent").catch(() => ({}));
      if (disposed || !state.open) return;
      if (intent?.view === "reader" && intent.novelId) return openReader(intent.novelId, intent.chapterId || "");
      if (intent?.view === "review") return openReview(intent.session || null, { waitReady: true });

      await loadOverview();
      if (disposed || !state.open || await restoreChapterReview()) return;

      // 只记住冷启动前的版本；查询失败时由首次成功的轮询补齐基线。
      const res = await api("getLiveState", { sinceUpdatedAt: 0 }).catch(() => null);
      if (disposed || !state.open || lastUpdatedAt > 0) return;
      needsLiveBaseline = !res;
      lastUpdatedAt = Math.max(lastUpdatedAt, res?.updatedAt || 0);
      const liveState = res?.liveState;
      const hasBook = id => state.novels.some(n => n.id === id);
      if (state.prefs.autoOpenLastRead && state.prefs.crossDeviceSync !== false &&
          liveState?.view === "reader" && hasBook(liveState.novelId)) {
        await receiveLiveState(liveState, true);
        if (state.view === "reader") return;
      }
      if (state.prefs.autoOpenLastRead && hasBook(state.currentNovelId)) {
        await openNovel(state.currentNovelId, state.progressMap[state.currentNovelId]?.chapterId || state.currentChapterId);
        return setView("reader", { silentSync: true });
      }
    } catch (e) { showToast(e.message); }
    if (state.open && !disposed) await openShelf({ silentSync: true });
  }

  const reconnect = () => {
    syncLivePoller();
    if (livePoller !== null) pollLiveState();
  };
  window.addEventListener("online", reconnect);
  document.addEventListener("visibilitychange", reconnect);

  let bootFallbackTimer = null;
  if (isPanel) {
    bootFallbackTimer = setTimeout(() => {
      if (!disposed) el.root.classList.remove("is-booting");
    }, 2500);
    resume().finally(() => {
      clearTimeout(bootFallbackTimer);
      if (!disposed) requestAnimationFrame(() => requestAnimationFrame(() => {
        if (!disposed) el.root.classList.remove("is-booting");
      }));
    });
  }

  const dispose = () => {
    disposed = true;
    clearTimeout(bootFallbackTimer);
    syncLivePoller();
    for (const set of reviewReadyWaiters.values()) {
      for (const fn of [...set]) fn();
    }
    reviewReadyWaiters.clear();
    stopTts();
    clearTimeout(toastTimer);
    clearTimeout(liveTimer);
    window.removeEventListener("online", reconnect);
    document.removeEventListener("visibilitychange", reconnect);
    clearTimeout(prefsSaveTimer);
    cancelPress();
    if (window.__novelStudioNativeSelectionAction === nativeSelectionAction) {
      syncNativeReaderSelection(false);
      delete window.__novelStudioNativeSelectionAction;
    }
    clearTimeout(resizeTimer);
    clearTimeout(swipeCloseTimer);
    clearTimeout(closeHideTimer);
    clearInterval(autoTurnTicker);
    clearInterval(sleepTicker);
    if (typeof unsubEvent === "function") unsubEvent();
    stageResizeObserver?.disconnect();
    shadow.removeEventListener("gesturestart", onShadowGesture);
    shadow.removeEventListener("gesturechange", onShadowGesture);
    shadow.removeEventListener("gestureend", onShadowGesture);
    shadow.removeEventListener("touchmove", onShadowMultiTouch);
    touchMedia.removeEventListener("change", updateSelectionMode);
    document.removeEventListener("selectionchange", syncSelectionFromDom);
    window.removeEventListener("message", onWindowMessage);
    if (!isPanel) {
      window.removeEventListener("touchstart", onWindowTouchStart);
      window.removeEventListener("touchmove", onWindowTouchMove);
      window.removeEventListener("touchend", onWindowTouchEnd);
      window.removeEventListener("touchcancel", onWindowTouchEnd);
    }
    window.removeEventListener("resize", onResize);
    window.removeEventListener("keydown", onKeyDown);
    if (state.open && !isPanel) syncSystemBars(false);
    hostEl.remove();
  };

  return { resume, openShelf, openReader, openReview, close: closeReader, dispose };
}

export function mount(ctx) {
  const api = mountWorkspace(ctx, { mode: "fullscreen", initialView: "shelf" });
  return api.dispose;
}
