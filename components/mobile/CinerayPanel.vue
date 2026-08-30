<template>
  <article class="space-y-5 pb-10">
    <div>
      <p class="font-mono text-[11px] uppercase tracking-[0.18em] text-cyan-300">
        Projeto em destaque
      </p>
      <h2 class="mt-2 text-3xl font-bold text-white">{{ project.name }}</h2>
      <p class="mt-1 text-sm text-white/55">{{ project.tagline }}</p>
      <p class="mt-3 text-sm leading-relaxed text-white/70">{{ project.description }}</p>
    </div>

    <div>
      <img
        :src="cinerayShots[activeShot].src"
        :alt="cinerayShots[activeShot].label"
        class="w-full rounded-2xl object-cover object-top"
      />
      <div class="mt-3 flex flex-wrap gap-2">
        <button
          v-for="(shot, index) in cinerayShots"
          :key="shot.src"
          type="button"
          class="rounded-full px-3 py-1 text-[11px]"
          :class="
            activeShot === index
              ? 'bg-cyan-300 font-semibold text-cyan-950'
              : 'bg-white/10 text-white/70'
          "
          @click="activeShot = index"
        >
          {{ shot.label }}
        </button>
      </div>
    </div>

    <div class="flex flex-wrap gap-2">
      <a
        :href="project.live"
        target="_blank"
        rel="noopener noreferrer"
        class="rounded-full bg-cyan-300 px-4 py-2 text-sm font-semibold text-cyan-950"
      >
        Abrir app no ar
      </a>
      <a
        :href="project.github"
        target="_blank"
        rel="noopener noreferrer"
        class="rounded-full border border-white/15 px-4 py-2 text-sm text-white"
      >
        Código
      </a>
    </div>

    <ul v-if="project.caseStudy" class="space-y-2">
      <li
        v-for="decision in project.caseStudy.decisions"
        :key="decision"
        class="flex gap-2 text-sm text-white/70"
      >
        <Icon name="lucide:check-circle-2" class="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
        {{ decision }}
      </li>
    </ul>

    <div class="flex flex-wrap gap-2">
      <span
        v-for="tech in project.tech"
        :key="tech"
        class="rounded-full bg-white/10 px-2.5 py-1 text-[11px] text-white/80"
      >
        {{ tech }}
      </span>
    </div>
  </article>
</template>

<script setup lang="ts">
import { cinerayShots, featuredProjects } from "~/data/portfolio";

const project = featuredProjects[0];
const activeShot = ref(0);
</script>
