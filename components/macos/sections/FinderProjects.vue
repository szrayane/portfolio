<template>
  <section id="finder-projects" class="scroll-mt-4">
    <div class="mb-8">
      <h2 class="text-3xl font-bold tracking-tight text-white">Trabalhos selecionados.</h2>
      <p class="mt-2 text-sm text-white/50">
        Problemas de produto, decisões de engenharia e evidência de entrega
      </p>
    </div>

    <article
      v-for="(project, index) in featuredProjects"
      :key="project.name"
      class="liquid-glass-light mb-6 overflow-hidden rounded-2xl"
    >
      <div
        class="border-b border-white/10 bg-gradient-to-r to-transparent px-6 py-5"
        :class="
          project.name === 'Aurora World'
            ? 'from-rose-400/20 via-fuchsia-500/10'
            : 'from-cyan-400/15 via-fuchsia-500/10'
        "
      >
        <p
          class="font-mono text-[11px] uppercase tracking-[0.18em]"
          :class="project.name === 'Aurora World' ? 'text-rose-300' : 'text-cyan-300'"
        >
          Estudo de caso {{ String(index + 1).padStart(2, "0") }}
        </p>
        <div class="mt-2 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h3 class="text-2xl font-bold text-white">{{ project.name }}</h3>
            <p class="mt-1 text-sm text-white/60">{{ project.tagline }}</p>
          </div>
          <div class="flex flex-wrap gap-2">
            <a
              v-if="project.live"
              :href="project.live"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-1.5 rounded-full bg-cyan-300 px-3 py-1.5 text-xs font-semibold text-cyan-950 hover:bg-cyan-200"
            >
              {{ project.windowId === "aurora" ? "Jogar" : "App no ar" }}
              <Icon name="lucide:arrow-up-right" class="h-3.5 w-3.5" />
            </a>
            <a
              :href="project.github"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3 py-1.5 text-xs font-medium text-white hover:bg-white/10"
            >
              Código
              <Icon name="lucide:github" class="h-3.5 w-3.5" />
            </a>
            <button
              v-if="project.windowId"
              type="button"
              class="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3 py-1.5 text-xs font-medium text-white hover:bg-white/10"
              @click="$emit('openWindow', project.windowId)"
            >
              Abrir janela
            </button>
          </div>
        </div>
      </div>

      <div v-if="project.caseStudy" class="grid gap-6 p-6 lg:grid-cols-2">
        <div>
          <h4 class="mb-2 text-xs font-semibold uppercase tracking-wider text-white/40">
            O problema
          </h4>
          <p class="text-sm leading-relaxed text-white/70">{{ project.caseStudy.problem }}</p>
          <h4 class="mb-2 mt-5 text-xs font-semibold uppercase tracking-wider text-white/40">
            Minha contribuição
          </h4>
          <p class="text-sm leading-relaxed text-white/70">{{ project.caseStudy.contribution }}</p>
        </div>
        <div>
          <h4 class="mb-3 text-xs font-semibold uppercase tracking-wider text-white/40">
            Decisões de engenharia
          </h4>
          <ul class="space-y-2">
            <li
              v-for="decision in project.caseStudy.decisions"
              :key="decision"
              class="flex gap-2 text-sm leading-relaxed text-white/70"
            >
              <Icon name="lucide:check-circle-2" class="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
              {{ decision }}
            </li>
          </ul>
        </div>
      </div>

      <div class="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 px-6 py-4">
        <div class="flex flex-wrap gap-2">
          <span
            v-for="tech in project.tech"
            :key="tech"
            class="rounded-full bg-white/10 px-2.5 py-1 text-[11px] text-white/75"
          >
            {{ tech }}
          </span>
        </div>
        <p class="text-[11px] text-white/40">{{ project.caseStudy?.evidence }}</p>
      </div>
    </article>

    <div>
      <h3 class="mb-4 text-sm font-semibold text-white/80">Mais trabalhos</h3>
      <div class="grid gap-3 sm:grid-cols-2">
        <a
          v-for="project in additionalProjects"
          :key="project.name"
          :href="project.github"
          target="_blank"
          rel="noopener noreferrer"
          class="liquid-glass-light group rounded-xl p-4 transition-colors hover:bg-white/[0.07]"
        >
          <div class="flex items-start justify-between gap-2">
            <p class="text-sm font-semibold text-white">{{ project.name }}</p>
            <Icon
              name="lucide:arrow-up-right"
              class="h-4 w-4 text-white/30 transition-colors group-hover:text-cyan-300"
            />
          </div>
          <p class="mt-1 text-xs text-white/50">{{ project.tagline }}</p>
          <p class="mt-3 text-[11px] text-white/35">{{ project.stats }}</p>
        </a>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { additionalProjects, featuredProjects } from "~/data/portfolio";

defineEmits<{
  openWindow: [id: "aurora" | "cineray"];
}>();
</script>
