<template>
  <div class="flex h-full flex-col px-5 pb-3 pt-5">
    <div class="grid grid-cols-4 gap-x-3 gap-y-5">
      <button
        v-for="app in apps"
        :key="app.id"
        type="button"
        class="flex flex-col items-center gap-1.5 active:scale-95"
        @click="$emit('launch', app.id)"
      >
        <MobileIOSAppIcon :name="app.id" />
        <span class="ios-home-label">{{ app.label }}</span>
      </button>

      <a
        v-for="link in links"
        :key="link.id"
        :href="link.href"
        target="_blank"
        rel="noopener noreferrer"
        class="flex flex-col items-center gap-1.5 active:scale-95"
      >
        <MobileIOSAppIcon :name="link.id" />
        <span class="ios-home-label">{{ link.label }}</span>
      </a>
    </div>

    <div class="ios-dock mt-auto flex justify-center gap-5 rounded-[32px] px-4 py-3">
      <button
        v-for="app in dockApps"
        :key="app.id"
        type="button"
        class="active:scale-95"
        :aria-label="app.label"
        @click="$emit('launch', app.id)"
      >
        <MobileIOSAppIcon :name="app.id" />
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { personalInfo } from "~/data/portfolio";

defineEmits<{
  launch: [id: "portfolio" | "aurora" | "cineray" | "terminal" | "notes" | "chat" | "resume" | "mail"];
}>();

const apps = [
  { id: "portfolio" as const, label: "Arquivos" },
  { id: "aurora" as const, label: "Aurora" },
  { id: "cineray" as const, label: "CineRay" },
  { id: "chat" as const, label: "Mensagens" },
  { id: "mail" as const, label: "E-mail" },
  { id: "resume" as const, label: "Currículo" },
  { id: "terminal" as const, label: "Terminal" },
  { id: "notes" as const, label: "Notas" },
];

const dockApps = [
  { id: "portfolio" as const, label: "Arquivos" },
  { id: "aurora" as const, label: "Aurora" },
  { id: "chat" as const, label: "Mensagens" },
  { id: "notes" as const, label: "Notas" },
];

const links = [
  { id: "github" as const, label: "GitHub", href: personalInfo.github },
  { id: "linkedin" as const, label: "LinkedIn", href: personalInfo.linkedin },
];
</script>
