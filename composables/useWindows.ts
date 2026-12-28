export type WindowId = "finder" | "terminal" | "aurora" | "cineray" | "chat" | "resume" | "mail";

export interface WindowState {
  isOpen: boolean;
  isMinimized: boolean;
  isMaximized: boolean;
  position: { x: number; y: number };
  size: { w: number; h: number };
  preMaximize: { position: { x: number; y: number }; size: { w: number; h: number } } | null;
  zIndex: number;
}

const DEFAULT_SIZES: Record<WindowId, { w: number; h: number }> = {
  finder: { w: 900, h: 700 },
  terminal: { w: 680, h: 420 },
  aurora: { w: 980, h: 700 },
  cineray: { w: 920, h: 640 },
  chat: { w: 400, h: 520 },
  resume: { w: 1120, h: 840 },
  mail: { w: 520, h: 480 },
};

const RESUME_TOP = 32;
const RESUME_DOCK_GAP = 88;

function resumeFrame(vw: number, vh: number) {
  const maxW = Math.max(320, vw - 24);
  const maxH = Math.max(320, vh - RESUME_TOP - 72);
  const w = Math.min(maxW, Math.max(320, vw - 80));
  const h = Math.min(maxH, Math.max(320, vh - RESUME_TOP - RESUME_DOCK_GAP));
  return {
    position: { x: Math.max(12, (vw - w) / 2), y: RESUME_TOP },
    size: { w, h },
  };
}

const MAXIMIZE_PADDING = 4;

const windows = reactive<Record<WindowId, WindowState>>({
  finder: {
    isOpen: true,
    isMinimized: false,
    isMaximized: false,
    position: { x: 80, y: 36 },
    size: DEFAULT_SIZES.finder,
    preMaximize: null,
    zIndex: 10,
  },
  terminal: {
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    position: { x: 120, y: 100 },
    size: DEFAULT_SIZES.terminal,
    preMaximize: null,
    zIndex: 11,
  },
  aurora: {
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    position: { x: 140, y: 56 },
    size: DEFAULT_SIZES.aurora,
    preMaximize: null,
    zIndex: 12,
  },
  cineray: {
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    position: { x: 160, y: 70 },
    size: DEFAULT_SIZES.cineray,
    preMaximize: null,
    zIndex: 13,
  },
  chat: {
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    position: { x: 600, y: 60 },
    size: DEFAULT_SIZES.chat,
    preMaximize: null,
    zIndex: 14,
  },
  resume: {
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    position: { x: 180, y: 48 },
    size: DEFAULT_SIZES.resume,
    preMaximize: null,
    zIndex: 15,
  },
  mail: {
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    position: { x: 220, y: 80 },
    size: DEFAULT_SIZES.mail,
    preMaximize: null,
    zIndex: 16,
  },
});

let nextZ = 17;
let laidOut = false;

export function useWindows() {
  const layoutForViewport = () => {
    if (!import.meta.client || laidOut) return;
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const finderW = Math.min(vw * 0.76, vw - 80);
    const finderH = Math.min(vh - 96, 760);
    windows.finder.position = { x: (vw - finderW) / 2, y: 36 };
    windows.finder.size = { w: finderW, h: finderH };
    windows.terminal.position = { x: vw * 0.08, y: vh * 0.16 };
    windows.aurora.position = { x: Math.max(24, vw * 0.08), y: vh * 0.08 };
    windows.cineray.position = { x: Math.max(24, vw * 0.1), y: vh * 0.1 };
    windows.chat.position = { x: Math.max(24, vw - 420), y: vh * 0.12 };
    const resume = resumeFrame(vw, vh);
    windows.resume.position = resume.position;
    windows.resume.size = resume.size;
    windows.mail.position = { x: Math.max(48, vw * 0.28), y: vh * 0.14 };
    laidOut = true;
  };

  const focus = (id: WindowId) => {
    const win = windows[id];
    if (win.zIndex === nextZ - 1) return;
    win.zIndex = nextZ;
    nextZ += 1;
  };

  const open = (id: WindowId) => {
    const win = windows[id];
    if (!win) return;
    if (import.meta.client) useDesktopUi().bounceDock(id);
    win.isOpen = true;
    win.isMinimized = false;
    if (id === "chat" && import.meta.client) {
      win.position = {
        x: Math.max(24, window.innerWidth - 440),
        y: 72,
      };
      win.size = { w: 400, h: Math.min(560, window.innerHeight - 160) };
      win.zIndex = 50;
      nextZ = 51;
      return;
    }
    focus(id);
  };

  const close = (id: WindowId) => {
    const win = windows[id];
    win.isOpen = false;
    win.isMinimized = false;
    win.isMaximized = false;
    win.preMaximize = null;
  };

  const minimize = (id: WindowId) => {
    windows[id].isMinimized = true;
  };

  const restore = (id: WindowId) => {
    windows[id].isMinimized = false;
    focus(id);
  };

  const toggle = (id: WindowId) => {
    const win = windows[id];
    if (!win) return;
    if (id === "chat") {
      open(id);
      return;
    }
    if (!win.isOpen) open(id);
    else if (win.isMinimized) restore(id);
    else if (id === "finder") focus(id);
    else minimize(id);
  };

  const move = (id: WindowId, position: { x: number; y: number }) => {
    const win = windows[id];
    win.position = position;
    win.isMaximized = false;
    win.preMaximize = null;
  };

  const maximize = (id: WindowId) => {
    const win = windows[id];
    if (win.isMaximized && win.preMaximize) {
      win.isMaximized = false;
      win.position = win.preMaximize.position;
      win.size = win.preMaximize.size;
      win.preMaximize = null;
      focus(id);
      return;
    }
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    win.preMaximize = { position: { ...win.position }, size: { ...win.size } };
    win.isMaximized = true;
    win.position = { x: MAXIMIZE_PADDING, y: MAXIMIZE_PADDING };
    win.size = {
      w: vw - MAXIMIZE_PADDING * 2,
      h: vh - MAXIMIZE_PADDING * 2 - 72,
    };
    focus(id);
  };

  const openWindows = computed(() =>
    (Object.keys(windows) as WindowId[]).filter((id) => windows[id].isOpen)
  );

  return {
    windows,
    openWindows,
    layoutForViewport,
    focus,
    open,
    close,
    minimize,
    restore,
    toggle,
    move,
    maximize,
  };
}
