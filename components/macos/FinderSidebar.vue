<template>
  <aside
    class="hidden w-[196px] shrink-0 flex-col border-r border-white/10 px-2.5 py-3 md:flex"
    style="background: rgba(28, 28, 30, 0.42)"
  >
    <p class="mb-1.5 px-2 text-[11px] font-semibold text-white/40">Favoritos</p>
    <nav class="space-y-0.5">
      <button
        v-for="item in navItems"
        :key="item.id"
        type="button"
        class="flex w-full items-center gap-2 rounded-[6px] px-2 py-[5px] text-[13px] transition-colors focus-visible:outline-none"
        :class="
          activeSection === item.id
            ? 'bg-white/15 text-white'
            : 'text-white/70 hover:bg-white/[0.07]'
        "
        @click="$emit('navigate', item.id)"
      >
        <span
          class="grid h-[18px] w-[18px] place-items-center rounded-[4px]"
          :style="{ background: item.tint }"
        >
          <Icon :name="item.icon" class="h-3 w-3 text-white" />
        </span>
        {{ item.label }}
      </button>
    </nav>

    <p class="mb-1.5 mt-5 px-2 text-[11px] font-semibold text-white/40">Tecnologias</p>
    <div class="min-h-0 flex-1 space-y-[3px] overflow-y-auto px-1">
      <div
        v-for="tag in languageTags"
        :key="tag.label"
        class="flex items-center gap-2 rounded-[6px] px-1.5 py-[3px] text-[12px] text-white/70"
      >
        <span
          class="h-[10px] w-[10px] rounded-full"
          :style="{ background: tag.color, boxShadow: `0 0 0 1px rgba(255,255,255,0.12)` }"
        />
        {{ tag.label }}
      </div>
    </div>
  </aside>
</template>

<script setup lang="ts">
import { languageTags } from "~/data/portfolio";

defineProps<{
  activeSection: string;
}>();

defineEmits<{
  navigate: [id: string];
}>();

const navItems = [
  { id: "hero", label: "Início", icon: "lucide:home", tint: "#0A84FF" },
  { id: "highlights", label: "Destaques", icon: "lucide:sparkles", tint: "#FF375F" },
  { id: "about", label: "Sobre", icon: "lucide:user", tint: "#64D2FF" },
  { id: "experience", label: "Experiência", icon: "lucide:briefcase", tint: "#FF9F0A" },
  { id: "education", label: "Formação", icon: "lucide:graduation-cap", tint: "#BF5AF2" },
  { id: "projects", label: "Trabalhos", icon: "lucide:folder", tint: "#0A84FF" },
  { id: "contact", label: "Contato", icon: "lucide:mail", tint: "#30D158" },
];
</script>
