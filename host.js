// 奶龙小说工坊 · 宿主入口壳
// 1. 将纯书本图标按钮精准挂载到顶栏「项目架构图谱」按钮紧邻右侧（样式与尺寸 1:1 复刻 .tb-icon-btn，无文字）
// 2. 电脑端右侧栏、手机端全屏入口均优先恢复在线阅读状态。

const STYLE_ID = "novel-studio-topbar-btn-style";
const BTN_ID = "novel-studio-topbar-book-btn";

function isMobileViewport() {
  try {
    if (window.nailongMobileHost) return true;
  } catch {}
  return window.innerWidth <= 768;
}

function findArchGraphButton() {
  const byTitle = document.querySelector('button.tb-icon-btn[title*="项目架构图谱"]');
  if (byTitle) return byTitle;
  const icon = document.querySelector(".codicon-type-hierarchy");
  return icon?.closest("button") || null;
}

function ensureButtonStyle() {
  if (document.getElementById(STYLE_ID)) return;
  const style = document.createElement("style");
  style.id = STYLE_ID;
  style.textContent = `
    #${BTN_ID} {
      position: relative;
      width: 28px;
      height: 28px;
      padding: 0;
      border: 0;
      border-radius: 6px;
      background: transparent;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      color: var(--nl-text-secondary, #9a9aa0);
      cursor: pointer;
      flex-shrink: 0;
      -webkit-app-region: no-drag;
      transition: background 0.14s ease, color 0.14s ease;
    }
    #${BTN_ID}:hover {
      background: var(--nl-bg-hover, rgba(255, 255, 255, 0.08));
      color: var(--nl-text-primary, #ededee);
    }
    #${BTN_ID}.active {
      background: var(--nl-bg-active, rgba(255, 255, 255, 0.12));
      color: var(--nl-text-primary, #ededee);
    }
    #${BTN_ID} .codicon {
      font-size: 16px;
      line-height: 1;
    }
  `;
  document.head.appendChild(style);
}

export function mount(ctx) {
  const pluginId = ctx?.pluginId || "novel-studio";
  const engineUrl = `/api/plugins/${encodeURIComponent(pluginId)}/asset/reader-engine.js`;
  let disposed = false;
  let mobileWorkspace = null;
  let mobileLoading = null;

  // 供手机全屏模式下内嵌 review-panel.html 桥接后端通信
  window.__novelStudioHostBridge = {
    pluginId,
    invoke: (action, payload) => ctx.invoke(action, payload),
    onEvent: (cb) => (typeof ctx.onEvent === "function" ? ctx.onEvent(cb) : () => {}),
  };

  async function ensureMobileWorkspace() {
    if (mobileWorkspace) return mobileWorkspace;
    if (!mobileLoading) {
      mobileLoading = import(`${engineUrl}?v=${Date.now()}`).then((mod) => {
        if (disposed) return null;
        mobileWorkspace = mod.mountWorkspace(ctx, {
          mode: "fullscreen",
          initialView: "shelf",
          ignoreHostEvents: true,
        });
        return mobileWorkspace;
      });
    }
    return mobileLoading;
  }

  async function openEntry() {
    if (isMobileViewport()) {
      const ws = await ensureMobileWorkspace();
      ws?.resume();
      return;
    }
    // 面板初始化时自行拉齐；不要向所有手机发送一次强制回书架的 openView。
    try {
      if (typeof ctx.openPanel === "function") return await ctx.openPanel();
    } catch {
      // 不支持侧栏的宿主使用全屏入口。
    }
    const ws = await ensureMobileWorkspace();
    ws?.resume();
  }

  ensureButtonStyle();
  document.getElementById(BTN_ID)?.remove();
  const btn = document.createElement("button");
  btn.id = BTN_ID;
  btn.type = "button";
  btn.className = "tb-icon-btn";
  btn.title = "小说书架";
  btn.setAttribute("aria-label", "打开小说书架");
  btn.innerHTML = '<span class="codicon codicon-book"></span>';
  btn.addEventListener("click", () => {
    openEntry();
  });

  function placeButton() {
    if (disposed) return;
    if (btn.isConnected && btn.previousElementSibling?.matches?.('button.tb-icon-btn[title*="项目架构图谱"]')) {
      return;
    }
    const archBtn = findArchGraphButton();
    if (archBtn) {
      if (archBtn.nextElementSibling !== btn) {
        archBtn.insertAdjacentElement("afterend", btn);
      }
      return;
    }
    // 兜底：当处于尚未渲染架构图谱按钮的移动端顶栏时，回退到顶栏右侧或标准 slot
    const rightToggle = document.querySelector(".tb-right-tab-btn");
    if (rightToggle) {
      if (rightToggle.previousElementSibling !== btn) {
        rightToggle.insertAdjacentElement("beforebegin", btn);
      }
      return;
    }
    const topbarRight = document.querySelector(".topbar-right, .topbar-actions, .topbar");
    if (topbarRight && !topbarRight.contains(btn)) {
      topbarRight.appendChild(btn);
    }
  }

  placeButton();
  const observer = new MutationObserver(() => {
    placeButton();
  });
  observer.observe(document.body, { childList: true, subtree: true });

  // readerSync 由已挂载的引擎直接订阅，关闭时不强制弹窗，下次 resume 拉齐。
  const unsubEvent = typeof ctx?.onEvent === "function"
    ? ctx.onEvent(async (event, data) => {
        if (disposed || !isMobileViewport()) return;
        if (event === "openReader" && data?.novelId) {
          const ws = await ensureMobileWorkspace();
          ws?.openReader(data.novelId, data.chapterId || "");
        } else if (event === "openReview") {
          const ws = await ensureMobileWorkspace();
          ws?.openReview(data?.session || null);
        } else if (event === "openView") {
          const ws = await ensureMobileWorkspace();
          const v = data?.view || "shelf";
          if (v === "reader") ws?.openReader(data?.novelId || "", data?.chapterId || "");
          else if (v === "review") ws?.openReview(data?.session || null);
          else ws?.openShelf();
        }
      })
    : null;

  return () => {
    disposed = true;
    observer.disconnect();
    if (typeof unsubEvent === "function") unsubEvent();
    btn.remove();
    document.getElementById(STYLE_ID)?.remove();
    mobileWorkspace?.dispose();
    mobileWorkspace = null;
    if (window.__novelStudioHostBridge?.pluginId === pluginId) {
      delete window.__novelStudioHostBridge;
    }
  };
}
