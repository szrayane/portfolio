<template>
  <div class="flex h-full min-h-0 flex-col gap-2">
    <div class="flex shrink-0 items-center justify-between gap-2">
      <p class="min-w-0 truncate text-sm text-white/60">{{ personalInfo.fullName }}</p>
      <div class="flex shrink-0 items-center gap-2">
        <a
          :href="personalInfo.resume"
          target="_blank"
          rel="noopener noreferrer"
          class="rounded-full border border-white/15 px-3 py-1.5 text-[12px] font-semibold text-white"
        >
          Abrir
        </a>
        <a
          :href="personalInfo.resume"
          download="Curriculo_Rayane_Souza.pdf"
          class="rounded-full bg-cyan-300 px-3 py-1.5 text-[12px] font-semibold text-cyan-950"
        >
          Baixar
        </a>
      </div>
    </div>
    <div class="min-h-[70dvh] flex-1 overflow-hidden rounded-2xl bg-white">
      <iframe
        :src="pdfSrc"
        title="Currículo de Rayane Souza"
        class="block h-full w-full border-0 bg-white"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { personalInfo } from "~/data/portfolio";

const pdfSrc = `${personalInfo.resume}#navpanes=0&view=FitH`;
</script>
