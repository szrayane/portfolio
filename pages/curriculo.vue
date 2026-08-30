<template>
  <main class="os-root os-wallpaper relative min-h-dvh overflow-hidden text-white">
    <div class="relative z-10 flex h-dvh flex-col px-4 py-4 md:px-8 md:py-6">
      <div class="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 class="text-xl font-bold">Currículo — {{ personalInfo.fullName }}</h1>
          <p class="mt-1 text-sm text-white/55">{{ personalInfo.title }} · {{ personalInfo.location }}</p>
        </div>
        <a
          :href="personalInfo.resume"
          download="Curriculo_Rayane_Souza.pdf"
          class="rounded-full bg-cyan-300 px-4 py-2 text-sm font-semibold text-cyan-950"
        >
          Baixar PDF
        </a>
      </div>
      <iframe
        :src="personalInfo.resume"
        title="Currículo de Rayane Souza"
        class="min-h-0 w-full flex-1 rounded-xl bg-white"
      />
    </div>
  </main>
</template>

<script setup lang="ts">
import { personalInfo } from "~/data/portfolio";

definePageMeta({
  layout: "os",
});

useSeoMeta({
  title: "Currículo | Rayane Souza",
});

useHead({
  link: [
    { rel: "icon", type: "image/png", href: "/favicon.png" },
    { rel: "apple-touch-icon", href: "/favicon.png" },
  ],
});
</script>
