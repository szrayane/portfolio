<template>
  <div class="flex h-full min-h-[420px] flex-col gap-3">
    <div class="flex items-center justify-between gap-2">
      <p class="text-sm text-white/60">{{ personalInfo.fullName }}</p>
      <a
        :href="personalInfo.resume"
        download="Curriculo_Rayane_Souza.pdf"
        class="rounded-full bg-cyan-300 px-3 py-1.5 text-[12px] font-semibold text-cyan-950"
      >
        Baixar
      </a>
    </div>
    <iframe
      :src="personalInfo.resume"
      title="Currículo de Rayane Souza"
      class="min-h-[70vh] w-full flex-1 rounded-2xl bg-white"
    />
  </div>
</template>

<script setup lang="ts">
import { personalInfo } from "~/data/portfolio";
</script>
