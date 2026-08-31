<template>
  <div class="ios-home">
    <div class="ios-home-scroll">
      <div class="ios-widgets">
        <div class="ios-widget ios-widget--date">
          <p class="ios-widget-weekday">{{ weekday }}</p>
          <p class="ios-widget-day">{{ day }}</p>
          <p class="ios-widget-month">{{ month }}</p>
        </div>

        <button type="button" class="ios-widget ios-widget--aurora" @click="$emit('launch', 'aurora')">
          <p class="ios-widget-kicker">Jogo</p>
          <p class="ios-widget-title">Aurora World</p>
          <p class="ios-widget-sub">Toque para jogar</p>
        </button>
      </div>

      <div class="ios-icon-grid">
        <button
          v-for="app in apps"
          :key="app.id"
          type="button"
          class="ios-icon-btn"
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
          class="ios-icon-btn"
        >
          <MobileIOSAppIcon :name="link.id" />
          <span class="ios-home-label">{{ link.label }}</span>
        </a>
      </div>
    </div>

    <div class="ios-home-footer">
      <div class="ios-page-dots" aria-hidden="true">
        <span class="ios-page-dot ios-page-dot--active" />
      </div>

      <div class="ios-dock">
        <button
          v-for="app in dockApps"
          :key="app.id"
          type="button"
          class="ios-dock-btn"
          :aria-label="app.label"
          @click="$emit('launch', app.id)"
        >
          <MobileIOSAppIcon :name="app.id" />
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { personalInfo } from "~/data/portfolio";

defineEmits<{
  launch: [id: "portfolio" | "aurora" | "cineray" | "terminal" | "notes" | "chat" | "resume" | "mail"];
}>();

const weekday = ref("");
const day = ref("");
const month = ref("");

onMounted(() => {
  const now = new Date();
  weekday.value = new Intl.DateTimeFormat("pt-BR", { weekday: "short" })
    .format(now)
    .replace(".", "")
    .toUpperCase();
  day.value = String(now.getDate());
  month.value = new Intl.DateTimeFormat("pt-BR", { month: "short" })
    .format(now)
    .replace(".", "")
    .toUpperCase();
});

const apps = [
  { id: "cineray" as const, label: "CineRay" },
  { id: "mail" as const, label: "Mail" },
  { id: "resume" as const, label: "Currículo" },
  { id: "terminal" as const, label: "Terminal" },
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
