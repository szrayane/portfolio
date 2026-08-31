<template>
  <div class="flex h-full min-h-0 flex-col bg-black">
    <div class="flex shrink-0 items-center gap-2 border-b border-white/10 px-3 py-2">
      <div class="min-w-0 flex-1 truncate font-mono text-[11px] text-white/50">
        {{ project.live }}
      </div>
      <a
        :href="project.live"
        target="_blank"
        rel="noopener noreferrer"
        class="rounded-lg bg-rose-300 px-3 py-1.5 text-[11px] font-semibold text-rose-950"
      >
        Tela cheia
      </a>
      <a
        :href="project.github"
        target="_blank"
        rel="noopener noreferrer"
        class="rounded-lg border border-white/15 px-3 py-1.5 text-[11px] font-medium text-white"
      >
        Código
      </a>
    </div>

    <iframe
      v-if="project.live"
      :src="project.live"
      title="Aurora World"
      class="min-h-0 w-full flex-1 border-0 bg-black [touch-action:none]"
      allow="autoplay; fullscreen; gamepad; accelerometer"
      allowfullscreen
      loading="eager"
      referrerpolicy="no-referrer-when-downgrade"
    />
  </div>
</template>

<script setup lang="ts">
import { getProject } from "~/data/portfolio";

const project = getProject("Aurora World");
</script>
