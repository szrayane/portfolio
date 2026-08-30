<template>
  <header
    class="pointer-events-auto fixed inset-x-0 top-0 z-[80] flex h-[25px] items-center justify-between px-3 text-[13px] text-white/95"
    style="
      backdrop-filter: blur(28px) saturate(180%);
      background: rgba(22, 22, 24, 0.42);
      border-bottom: 1px solid rgba(255, 255, 255, 0.06);
    "
  >
    <nav class="flex items-center gap-4">
      <button
        type="button"
        class="text-[15px] leading-none hover:opacity-80"
        aria-label="Atalhos"
        @click="toggleShortcuts"
      >
        
      </button>
      <span class="font-semibold">{{ activeTitle }}</span>
      <span class="hidden text-white/80 sm:inline">Arquivo</span>
      <span class="hidden text-white/80 sm:inline">Editar</span>
      <span class="hidden text-white/80 sm:inline">Visualizar</span>
      <span class="hidden text-white/80 sm:inline">Ir</span>
      <span class="hidden text-white/80 sm:inline">Janela</span>
      <button type="button" class="hidden text-white/80 hover:text-white sm:inline" @click="toggleShortcuts">
        Ajuda
      </button>
    </nav>
    <div class="flex items-center gap-3 text-white/90">
      <button type="button" aria-label="Busca" @click="openSpotlight">
        <Icon name="lucide:search" class="h-3.5 w-3.5" />
      </button>
      <Icon name="lucide:wifi" class="h-3.5 w-3.5" />
      <Icon name="lucide:battery-full" class="h-3.5 w-3.5" />
      <time class="tabular-nums">{{ clock }}</time>
    </div>
  </header>
</template>

<script setup lang="ts">
import type { WindowId } from "~/composables/useWindows";

const titles: Record<WindowId, string> = {
  finder: "Finder",
  terminal: "Terminal",
  aurora: "Aurora World",
  cineray: "CineRay",
  chat: "Assistente",
  resume: "Visualização",
  mail: "E-mail",
};

const { windows } = useWindows();
const { openSpotlight, toggleShortcuts } = useDesktopUi();

const activeTitle = computed(() => {
  const open = (Object.keys(windows) as WindowId[])
    .filter((id) => windows[id].isOpen && !windows[id].isMinimized)
    .sort((a, b) => windows[b].zIndex - windows[a].zIndex);
  return open[0] ? titles[open[0]] : "Finder";
});

const clock = ref("");

const updateClock = () => {
  clock.value = new Intl.DateTimeFormat("pt-BR", {
    weekday: "short",
    day: "numeric",
    month: "short",
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date());
};

onMounted(() => {
  updateClock();
  const id = setInterval(updateClock, 30000);
  onUnmounted(() => clearInterval(id));
});
</script>
