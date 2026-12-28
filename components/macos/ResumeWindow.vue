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

    <div class="flex h-full min-h-0 flex-col bg-[#111114]">
      <div class="flex shrink-0 items-center justify-between gap-2 border-b border-white/10 px-3 py-1.5">
        <p class="truncate text-[12px] text-white/55">{{ personalInfo.fullName }}</p>
        <div class="flex shrink-0 items-center gap-1.5">
          <a
            :href="personalInfo.resume"
            target="_blank"
            rel="noopener noreferrer"
            class="rounded-lg px-2.5 py-1 text-[11px] font-semibold text-white/80 hover:bg-white/10"
          >
            Abrir
          </a>
          <a
            :href="personalInfo.resume"
            download="Curriculo_Rayane_Souza.pdf"
            class="rounded-lg bg-cyan-300 px-3 py-1 text-[11px] font-semibold text-cyan-950 hover:bg-cyan-200"
          >
            Baixar PDF
          </a>
        </div>
      </div>
      <div class="min-h-0 flex-1 bg-white">
        <iframe
          :src="pdfSrc"
          title="Currículo de Rayane Souza"
          class="block h-full w-full border-0 bg-white"
        />
      </div>
    </div>
  </MacosWindowChrome>
</template>

<script setup lang="ts">
import { personalInfo } from "~/data/portfolio";

const { windows, close, minimize, maximize, focus, move } = useWindows();

const pdfSrc = `${personalInfo.resume}#navpanes=0&view=FitH`;

const drag = useWindowDrag(
  () => windows.resume.position,
  (position) => move("resume", position),
  () => focus("resume")
);

const { onPointerDown, onPointerMove, onPointerUp } = drag;
</script>
