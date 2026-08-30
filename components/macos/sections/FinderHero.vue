<template>
  <section id="finder-hero" class="scroll-mt-4">
    <div class="flex flex-col items-center gap-8 md:flex-row md:items-start">
      <div class="relative shrink-0">
        <img
          :src="personalInfo.avatar"
          :alt="personalInfo.fullName"
          width="128"
          height="128"
          class="h-28 w-28 rounded-[28px] object-cover ring-2 ring-white/15 md:h-32 md:w-32"
        />
        <span
          class="absolute -bottom-1 -right-1 rounded-full bg-cyan-400 px-2 py-0.5 text-[10px] font-semibold text-cyan-950"
        >
          Aberta
        </span>
      </div>

      <div class="text-center md:text-left">
        <p class="mb-3 font-mono text-[11px] uppercase tracking-[0.2em] text-cyan-400">
          {{ personalInfo.title }}
        </p>
        <h1 class="mb-3 text-4xl font-bold tracking-[-0.04em] text-white md:text-5xl lg:text-6xl">
          {{ personalInfo.name }}<span class="text-cyan-400">.</span>
        </h1>
        <p class="mb-1 text-lg text-gray-200 md:text-xl">
          {{ personalInfo.subtitle }}
        </p>
        <p class="mb-4 max-w-2xl text-sm leading-relaxed text-gray-400 md:text-base">
          {{ personalInfo.summary }}
        </p>
        <p
          class="mb-5 inline-flex max-w-2xl items-start gap-2 rounded-xl border border-emerald-400/20 bg-emerald-400/10 px-3 py-2 text-left text-[13px] text-emerald-100"
        >
          <span class="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
          {{ personalInfo.now }}
        </p>

        <dl
          class="mb-6 grid w-full max-w-2xl grid-cols-2 gap-px overflow-hidden rounded-xl border border-white/[0.08] bg-white/[0.08] text-left md:grid-cols-3"
        >
          <div
            v-for="stat in stats.slice(0, 3)"
            :key="stat.label"
            class="bg-[#0a0a0f]/80 px-4 py-3"
          >
            <dt class="text-[11px] uppercase tracking-wide text-white/40">{{ stat.label }}</dt>
            <dd class="mt-1 text-sm font-semibold text-white">{{ stat.value }}</dd>
            <dd class="mt-0.5 text-[11px] text-white/45">{{ stat.detail }}</dd>
          </div>
        </dl>

        <div class="flex flex-wrap items-center justify-center gap-3 md:justify-start">
          <button
            type="button"
            class="flex items-center gap-2 rounded-full bg-rose-300 px-5 py-2.5 text-sm font-semibold text-rose-950 transition-colors hover:bg-rose-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-300"
            @click="$emit('openAurora')"
          >
            Abrir Aurora World
            <Icon name="lucide:gamepad-2" class="h-4 w-4" />
          </button>
          <button
            type="button"
            class="flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-white/10"
            @click="$emit('openCineray')"
          >
            Abrir CineRay
            <Icon name="lucide:arrow-right" class="h-4 w-4" />
          </button>
          <button
            type="button"
            class="flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-white/10"
            @click="openChat"
          >
            Perguntar à assistente
            <Icon name="lucide:message-circle" class="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { personalInfo, stats } from "~/data/portfolio";

defineEmits<{
  openAurora: [];
  openCineray: [];
  openChat: [];
}>();

const { open } = useWindows();

const openChat = () => {
  open("chat");
};
</script>
