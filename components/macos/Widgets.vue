<template>
  <aside class="pointer-events-none absolute right-4 top-12 z-[4] hidden w-56 flex-col gap-3 lg:flex">
    <div class="liquid-glass pointer-events-auto rounded-2xl p-4">
      <p class="text-[11px] uppercase tracking-wide text-white/40">Agora</p>
      <p class="mt-1 text-2xl font-semibold tabular-nums text-white">{{ clock }}</p>
      <p class="text-xs text-white/50">{{ date }}</p>
    </div>

    <button
      type="button"
      class="liquid-glass pointer-events-auto rounded-2xl p-4 text-left transition hover:bg-white/5"
      @click="open('aurora')"
    >
      <p class="text-[11px] uppercase tracking-wide text-rose-300">Destaque</p>
      <p class="mt-1 text-sm font-semibold text-white">Aurora World</p>
      <p class="mt-1 text-[12px] text-white/55">Platformer 2D · jogo no ar</p>
    </button>

    <div class="liquid-glass rounded-2xl p-4">
      <p class="text-[11px] uppercase tracking-wide text-emerald-300">Situação</p>
      <p class="mt-1 text-sm font-semibold text-white">Aberta a oportunidades</p>
      <p class="mt-1 text-[12px] leading-relaxed text-white/55">
        {{ personalInfo.now }}
      </p>
    </div>

  </aside>
</template>

<script setup lang="ts">
import { personalInfo } from "~/data/portfolio";

const { open } = useWindows();
const clock = ref("");
const date = ref("");

const update = () => {
  const now = new Date();
  clock.value = new Intl.DateTimeFormat("pt-BR", {
    hour: "numeric",
    minute: "2-digit",
  }).format(now);
  date.value = new Intl.DateTimeFormat("pt-BR", {
    weekday: "long",
    day: "numeric",
    month: "long",
  }).format(now);
};

onMounted(() => {
  update();
  const id = setInterval(update, 30000);
  onUnmounted(() => clearInterval(id));
});
</script>
