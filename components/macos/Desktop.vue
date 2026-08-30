<template>
  <div class="os-root relative h-dvh w-screen overflow-hidden">
    <MacosWallpaper />
    <MacosDesktopIcons />
    <MacosWidgets />
    <MacosStickyNotesLayer />
    <MacosMenuBar />
    <MacosNoteForm />
    <MacosSpotlight />
    <MacosShortcutsHelp />
    <MacosLoginSplash />

    <Transition name="os-window">
      <div
        v-if="windows.finder.isOpen && !windows.finder.isMinimized"
        class="fixed"
        :style="windowStyle('finder')"
        @pointerdown="focus('finder')"
      >
        <MacosFinderWindow />
      </div>
    </Transition>

    <Transition name="os-window">
      <div
        v-if="windows.terminal.isOpen && !windows.terminal.isMinimized"
        class="fixed"
        :style="windowStyle('terminal')"
        @pointerdown="focus('terminal')"
      >
        <MacosTerminalWindow />
      </div>
    </Transition>

    <Transition name="os-window">
      <div
        v-if="windows.aurora.isOpen && !windows.aurora.isMinimized"
        class="fixed"
        :style="windowStyle('aurora')"
        @pointerdown="focus('aurora')"
      >
        <MacosAuroraWindow />
      </div>
    </Transition>

    <Transition name="os-window">
      <div
        v-if="windows.cineray.isOpen && !windows.cineray.isMinimized"
        class="fixed"
        :style="windowStyle('cineray')"
        @pointerdown="focus('cineray')"
      >
        <MacosCinerayWindow />
      </div>
    </Transition>

    <Transition name="os-window">
      <div
        v-if="windows.chat?.isOpen && !windows.chat?.isMinimized"
        class="fixed"
        :style="windowStyle('chat')"
        @pointerdown="focus('chat')"
      >
        <MacosChatWindow />
      </div>
    </Transition>

    <Transition name="os-window">
      <div
        v-if="windows.resume?.isOpen && !windows.resume?.isMinimized"
        class="fixed"
        :style="windowStyle('resume')"
        @pointerdown="focus('resume')"
      >
        <MacosResumeWindow />
      </div>
    </Transition>

    <Transition name="os-window">
      <div
        v-if="windows.mail?.isOpen && !windows.mail?.isMinimized"
        class="fixed"
        :style="windowStyle('mail')"
        @pointerdown="focus('mail')"
      >
        <MacosMailWindow />
      </div>
    </Transition>

    <MacosDock />
  </div>
</template>

<script setup lang="ts">
import type { WindowId } from "~/composables/useWindows";

const { windows, layoutForViewport, focus, toggle, open } = useWindows();
const { toggleForm } = useStickyNotes();
const {
  toggleSpotlight,
  toggleShortcuts,
  closeSpotlight,
  closeShortcuts,
  spotlightOpen,
  shortcutsOpen,
  finishBoot,
} = useDesktopUi();

const windowStyle = (id: WindowId) => {
  const win = windows[id];
  if (!win) return {};
  return {
    left: `${win.position.x}px`,
    top: `${win.position.y}px`,
    width: `${win.size.w}px`,
    height: `${win.size.h}px`,
    zIndex: id === "chat" ? "50" : String(win.zIndex),
  };
};

const isTyping = (event: KeyboardEvent) => {
  const tag = (event.target as HTMLElement).tagName;
  return tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT";
};

onMounted(() => {
  layoutForViewport();
  closeSpotlight();
  closeShortcuts();
  window.setTimeout(finishBoot, 1800);

  const onKey = (event: KeyboardEvent) => {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
      event.preventDefault();
      toggleSpotlight();
      return;
    }

    if (event.key === "Escape") {
      closeSpotlight();
      closeShortcuts();
      return;
    }

    if (spotlightOpen.value || shortcutsOpen.value) return;
    if (isTyping(event)) return;

    if (event.key === "`") {
      event.preventDefault();
      toggle("terminal");
      return;
    }

    if (event.key.toLowerCase() === "n") {
      event.preventDefault();
      toggleForm();
      return;
    }

    if (event.key.toLowerCase() === "a") {
      event.preventDefault();
      open("chat");
      return;
    }

    if (event.key.toLowerCase() === "m") {
      event.preventDefault();
      open("mail");
      return;
    }

    if (event.key === "?" || (event.shiftKey && event.key === "/")) {
      event.preventDefault();
      toggleShortcuts();
    }
  };

  window.addEventListener("keydown", onKey);
  onUnmounted(() => window.removeEventListener("keydown", onKey));
});
</script>
