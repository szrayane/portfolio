<template>
  <MacosWindowChrome
    :on-close="() => close('resume')"
    :on-minimize="() => minimize('resume')"
    :on-maximize="() => maximize('resume')"
    :on-focus="() => focus('resume')"
    :on-pointer-down="onPointerDown"
    :on-pointer-move="onPointerMove"
    :on-pointer-up="onPointerUp"
  >
    <template #title>
      <span class="flex items-center justify-center gap-2">
        <Icon name="lucide:file-text" class="h-3.5 w-3.5 text-rose-300" />
        Currículo — Rayane Souza
      </span>
    </template>

    <div class="flex h-full flex-col bg-[#111114]">
      <div class="flex items-center justify-between gap-2 border-b border-white/10 px-3 py-2">
        <p class="truncate text-[12px] text-white/55">{{ personalInfo.fullName }}</p>
        <a
          :href="personalInfo.resume"
          download="Curriculo_Rayane_Souza.pdf"
          class="rounded-lg bg-cyan-300 px-3 py-1.5 text-[11px] font-semibold text-cyan-950 hover:bg-cyan-200"
        >
          Baixar PDF
        </a>
      </div>
      <iframe
        :src="personalInfo.resume"
        title="Currículo de Rayane Souza"
        class="min-h-0 w-full flex-1 border-0 bg-white"
      />
    </div>
  </MacosWindowChrome>
</template>

<script setup lang="ts">
import { personalInfo } from "~/data/portfolio";

const { windows, close, minimize, maximize, focus, move } = useWindows();

const drag = useWindowDrag(
  () => windows.resume.position,
  (position) => move("resume", position),
  () => focus("resume")
);

const { onPointerDown, onPointerMove, onPointerUp } = drag;
</script>
