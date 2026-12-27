<template>
  <section id="finder-experience" class="scroll-mt-4">
    <div class="mb-8">
      <h2 class="text-3xl font-bold tracking-tight text-white">Experiência.</h2>
      <p class="mt-2 text-sm text-white/50">O que eu entreguei na prática</p>
    </div>

    <ol class="space-y-8">
      <li
        v-for="job in experience"
        :key="job.company"
        class="liquid-glass-light rounded-2xl p-6"
      >
        <div class="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div class="flex flex-wrap items-center gap-2">
              <h3 class="text-xl font-semibold text-white">
                {{ job.company }}
                <span class="font-normal text-white/40"> · {{ job.period }}</span>
              </h3>
              <span
                v-if="job.current"
                class="rounded-full bg-cyan-400/15 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-cyan-300"
              >
                Atual
              </span>
            </div>
            <p class="mt-1 text-sm text-white/70">{{ job.role }}</p>
          </div>
        </div>
        <ul class="mt-4 space-y-2">
          <li
            v-for="highlight in job.highlights"
            :key="highlight"
            class="flex gap-2 text-sm leading-relaxed text-white/65"
          >
            <span class="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
            {{ highlight }}
          </li>
        </ul>
        <p class="mt-4 font-mono text-[11px] text-white/40">{{ job.stack }}</p>
      </li>
    </ol>
  </section>
</template>

<script setup lang="ts">
import { experience } from "~/data/portfolio";
</script>
