<template>
  <section id="finder-contact" class="scroll-mt-4 pb-8">
    <div class="mb-8 text-center">
      <h2 class="text-3xl font-bold tracking-tight text-white">
        Vamos construir o próximo sistema.
      </h2>
      <p class="mt-2 text-sm text-white/50">
        Aberta a oportunidades de back-end e full stack — estágios, vagas júnior e times de produto.
      </p>
    </div>

    <div class="liquid-glass-light mx-auto max-w-xl rounded-xl p-6">
      <p class="mb-5 flex items-center justify-center gap-2 text-sm text-white/55">
        <Icon name="lucide:map-pin" class="h-4 w-4 text-cyan-400" />
        {{ personalInfo.location }} · Disponível para times remotos
      </p>
      <div class="space-y-3">
        <a
          v-for="link in contactLinks"
          :key="link.label"
          :href="link.href"
          :target="link.download ? undefined : '_blank'"
          :rel="link.download ? undefined : 'noopener noreferrer'"
          :download="link.download"
          class="flex items-center gap-3 rounded-lg px-3 py-2 transition-colors hover:bg-white/5"
        >
          <Icon :name="link.icon" class="h-5 w-5 text-cyan-300" />
          <span>
            <span class="block text-[11px] uppercase tracking-wide text-white/35">{{
              link.label
            }}</span>
            <span class="text-sm text-white">{{ link.value }}</span>
          </span>
        </a>
      </div>
    </div>


  </section>
</template>

<script setup lang="ts">
import { personalInfo } from "~/data/portfolio";

const contactLinks = [
  {
    icon: "lucide:mail",
    label: "E-mail",
    value: personalInfo.email,
    href: `mailto:${personalInfo.email}`,
  },
  {
    icon: "mdi:github",
    label: "GitHub",
    value: "szrayane",
    href: personalInfo.github,
  },
  {
    icon: "mdi:linkedin",
    label: "LinkedIn",
    value: "rayane-souza-dev",
    href: personalInfo.linkedin,
  },
  {
    icon: "lucide:file-text",
    label: "Currículo",
    value: "Baixar PDF",
    href: personalInfo.resume,
    download: "Curriculo_Rayane_Souza.pdf",
  },
];
</script>
