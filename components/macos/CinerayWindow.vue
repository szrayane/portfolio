<template>
  <MacosWindowChrome
    :on-close="() => close('cineray')"
    :on-minimize="() => minimize('cineray')"
    :on-maximize="() => maximize('cineray')"
    :on-focus="() => focus('cineray')"
    :on-pointer-down="onPointerDown"
    :on-pointer-move="onPointerMove"
    :on-pointer-up="onPointerUp"
  >
    <template #title>
      <span class="flex items-center justify-center gap-2">
        <span class="h-2 w-2 rounded-full bg-cyan-400" />
        CineRay — Ticket Challenge
      </span>
    </template>

    <div class="flex h-full flex-col bg-black/40">
      <div class="flex items-center gap-2 border-b border-white/10 px-3 py-2">
        <div class="flex min-w-0 flex-1 items-center gap-2 rounded-lg bg-white/10 px-3 py-1.5 text-[12px] text-white/70">
          <Icon name="lucide:lock" class="h-3 w-3 text-emerald-400" />
          <span class="truncate">{{ project.live }}</span>
        </div>
        <a
          :href="project.live"
          target="_blank"
          rel="noopener noreferrer"
          class="rounded-lg bg-cyan-300 px-3 py-1.5 text-[11px] font-semibold text-cyan-950 hover:bg-cyan-200"
        >
          Abrir app
        </a>
        <a
          :href="project.github"
          target="_blank"
          rel="noopener noreferrer"
          class="rounded-lg border border-white/15 px-3 py-1.5 text-[11px] font-medium text-white hover:bg-white/10"
        >
          GitHub
        </a>
      </div>

      <div class="min-h-0 flex-1 overflow-y-auto">
        <div class="border-b border-white/10 bg-black/30 p-4">
          <img
            :src="cinerayShots[activeShot].src"
            :alt="cinerayShots[activeShot].label"
            class="max-h-72 w-full rounded-xl object-cover object-top"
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
                  : 'bg-white/10 text-white/70 hover:bg-white/15'
              "
              @click="activeShot = index"
            >
              {{ shot.label }}
            </button>
          </div>
        </div>
        <div class="space-y-5 p-6">
          <div>
            <p class="font-mono text-[11px] uppercase tracking-[0.18em] text-cyan-300">
              Projeto em destaque
            </p>
            <h2 class="mt-2 text-2xl font-bold text-white">{{ project.name }}</h2>
            <p class="mt-1 text-sm text-white/55">{{ project.tagline }}</p>
            <p class="mt-3 max-w-2xl text-sm leading-relaxed text-white/70">
              {{ project.description }}
            </p>
          </div>

          <div class="grid gap-3 sm:grid-cols-3">
            <div
              v-for="item in highlights"
              :key="item.label"
              class="liquid-glass-light rounded-xl p-4"
            >
              <p class="text-[11px] uppercase tracking-wide text-white/40">{{ item.label }}</p>
              <p class="mt-1 text-sm font-medium text-white">{{ item.value }}</p>
            </div>
          </div>

          <div>
            <p class="mb-2 text-xs font-semibold uppercase tracking-wider text-white/40">
              Tecnologias
            </p>
            <div class="flex flex-wrap gap-2">
              <span
                v-for="tech in project.tech"
                :key="tech"
                class="rounded-full bg-white/10 px-2.5 py-1 text-[11px] text-white/80"
              >
                {{ tech }}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </MacosWindowChrome>
</template>

<script setup lang="ts">
import { cinerayShots, featuredProjects } from "~/data/portfolio";

const project = featuredProjects[0];
const activeShot = ref(0);

const highlights = [
  { label: "Produto", value: "Mapa, reserva, pagamento, QR" },
  { label: "Integridade", value: "Ingressos AES-256-GCM" },
  { label: "Papéis", value: "Cliente · organizador · porta" },
];

const { windows, close, minimize, maximize, focus, move } = useWindows();

const drag = useWindowDrag(
  () => windows.cineray.position,
  (position) => move("cineray", position),
  () => focus("cineray")
);

const { onPointerDown, onPointerMove, onPointerUp } = drag;
</script>
