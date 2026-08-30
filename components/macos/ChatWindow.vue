<template>
  <MacosWindowChrome
    title="Assistente da Rayane"
    :on-close="() => close('chat')"
    :on-minimize="() => minimize('chat')"
    :on-maximize="() => maximize('chat')"
    :on-focus="() => focus('chat')"
    :on-pointer-down="onPointerDown"
    :on-pointer-move="onPointerMove"
    :on-pointer-up="onPointerUp"
  >
    <ChatPanel />
  </MacosWindowChrome>
</template>

<script setup lang="ts">
import ChatPanel from "~/components/chat/ChatPanel.vue";

const { windows, close, minimize, maximize, focus, move } = useWindows();

const drag = useWindowDrag(
  () => windows.chat?.position ?? { x: 24, y: 72 },
  (position) => move("chat", position),
  () => focus("chat")
);

const { onPointerDown, onPointerMove, onPointerUp } = drag;
</script>
