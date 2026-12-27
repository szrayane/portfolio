<template>
  <section id="finder-about" class="scroll-mt-4">
    <div class="mb-8">
      <h2 class="text-3xl font-bold tracking-tight text-white">{{ aboutCopy.heading }}</h2>
      <p class="mt-2 text-sm text-white/50">{{ aboutCopy.subheading }}</p>
    </div>

    <div class="grid gap-4 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]">
      <div class="liquid-glass-light rounded-xl p-6">
        <p class="mb-3 text-[11px] font-semibold uppercase tracking-wider text-cyan-400/80">
          Perfil de trabalho
        </p>
        <p
          v-for="(paragraph, index) in aboutCopy.paragraphs"
          :key="index"
          class="mb-3 text-sm leading-relaxed text-white/70 last:mb-0"
        >
          {{ paragraph }}
        </p>
        <p class="mt-5 rounded-lg bg-cyan-400/10 px-3 py-2 text-sm text-cyan-100">
          {{ aboutCopy.fit }}
        </p>
      </div>

      <div class="flex flex-col gap-4">
        <div
          v-for="stat in stats"
          :key="stat.label"
          class="liquid-glass-light rounded-xl p-4 text-left transition-colors hover:bg-white/[0.065]"
        >
          <p class="text-[11px] uppercase tracking-wide text-white/40">{{ stat.label }}</p>
          <p class="mt-1 text-lg font-semibold text-white">{{ stat.value }}</p>
          <p class="mt-0.5 text-xs text-white/45">{{ stat.detail }}</p>
        </div>
        <div class="liquid-glass-light rounded-xl p-4">
          <p class="mb-3 text-[11px] font-semibold uppercase tracking-wider text-white/40">
            Caixa de ferramentas
          </p>
          <div class="flex flex-wrap gap-2">
            <span
              v-for="skill in skills"
              :key="skill"
              class="rounded-full bg-white/10 px-2.5 py-1 text-[11px] text-white/80"
            >
              {{ skill }}
            </span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { aboutCopy, skillCategories, stats } from "~/data/portfolio";

const skills = [...new Set(skillCategories.flatMap((category) => category.items))];
</script>
