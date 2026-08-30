<template>
  <MacosWindowChrome
    :on-close="() => close('aurora')"
    :on-minimize="() => minimize('aurora')"
    :on-maximize="() => maximize('aurora')"
    :on-focus="() => focus('aurora')"
    :on-pointer-down="onPointerDown"
    :on-pointer-move="onPointerMove"
    :on-pointer-up="onPointerUp"
  >
    <template #title>
      <span class="flex items-center justify-center gap-2">
        <span class="h-2 w-2 rounded-full bg-rose-400" />
        Aurora World — Platformer 2D
      </span>
    </template>

    <div class="flex h-full flex-col bg-black/40">
      <div class="flex items-center gap-2 border-b border-white/10 px-3 py-2">
        <div class="flex min-w-0 flex-1 items-center gap-2 rounded-lg bg-white/10 px-3 py-1.5 text-[12px] text-white/70">
          <Icon name="lucide:lock" class="h-3 w-3 text-emerald-400" />
          <span class="truncate">{{ project.live }}</span>
        </div>
        <a
          :href="project.live"
          target="_blank"
          rel="noopener noreferrer"
          class="rounded-lg bg-rose-300 px-3 py-1.5 text-[11px] font-semibold text-rose-950 hover:bg-rose-200"
        >
          Jogar
        </a>
        <a
          :href="project.github"
          target="_blank"
          rel="noopener noreferrer"
          class="rounded-lg border border-white/15 px-3 py-1.5 text-[11px] font-medium text-white hover:bg-white/10"
        >
          GitHub
        </a>
      </div>

      <iframe
        v-if="project.live"
        :src="project.live"
        title="Aurora World"
        class="min-h-0 w-full flex-1 border-0 bg-black"
        allow="autoplay; fullscreen"
      />
    </div>
  </MacosWindowChrome>
</template>

<script setup lang="ts">
import { getProject } from "~/data/portfolio";

const project = getProject("Aurora World");

const { windows, close, minimize, maximize, focus, move } = useWindows();

const drag = useWindowDrag(
  () => windows.aurora.position,
  (position) => move("aurora", position),
  () => focus("aurora")
);

const { onPointerDown, onPointerMove, onPointerUp } = drag;
</script>
