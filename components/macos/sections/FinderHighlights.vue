<template>
  <section id="finder-highlights" class="scroll-mt-4">
    <div class="mb-8">
      <h2 class="text-3xl font-bold tracking-tight text-white">Destaques.</h2>
    </div>
    <div class="grid gap-3 sm:grid-cols-2">
      <component
        :is="item.href ? 'a' : 'article'"
        v-for="item in highlights"
        :key="item.title"
        :href="item.href"
        :target="item.href ? '_blank' : undefined"
        :rel="item.href ? 'noopener noreferrer' : undefined"
        class="liquid-glass-light rounded-2xl p-5 text-left transition-colors"
        :class="item.href ? 'hover:bg-white/[0.07]' : ''"
      >
        <span
          class="mb-3 grid h-8 w-8 place-items-center rounded-lg text-white"
          :style="{ background: item.tint }"
        >
          <Icon :name="item.icon" class="h-4 w-4" />
        </span>
        <h3 class="text-base font-semibold text-white">{{ item.title }}</h3>
        <p class="mt-1 text-xs text-white/45">{{ item.place }}</p>
        <p class="mt-2 text-sm leading-relaxed text-white/70">{{ item.detail }}</p>
      </component>
    </div>
  </section>
</template>

<script setup lang="ts">
import { highlights } from "~/data/portfolio";
</script>
