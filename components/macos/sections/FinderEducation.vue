<template>
  <section id="finder-education" class="scroll-mt-4">
    <div class="mb-8">
      <h2 class="text-3xl font-bold tracking-tight text-white">Formação.</h2>
      <p class="mt-2 text-sm text-white/50">{{ personalInfo.languages }}</p>
    </div>
    <div class="grid gap-3">
      <article
        v-for="item in education"
        :key="item.title"
        class="liquid-glass-light rounded-2xl p-5"
      >
        <div class="flex flex-wrap items-start justify-between gap-2">
          <div>
            <h3 class="text-lg font-semibold text-white">{{ item.title }}</h3>
            <p class="mt-1 text-sm text-white/60">{{ item.place }}</p>
          </div>
          <p class="text-xs text-white/40">{{ item.period }}</p>
        </div>
        <p v-if="item.detail" class="mt-3 text-sm text-white/65">{{ item.detail }}</p>
      </article>
    </div>
  </section>
</template>

<script setup lang="ts">
import { education, personalInfo } from "~/data/portfolio";
</script>
