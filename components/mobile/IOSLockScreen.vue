<template>
  <Transition name="ios-lock">
    <button
      v-if="!bootDone"
      type="button"
      class="ios-lock"
      aria-label="Desbloquear"
      @click="finishBoot"
    >
      <div class="ios-lock-clock">
        <p class="ios-lock-date">{{ dateLabel }}</p>
        <p class="ios-lock-time">{{ timeLabel }}</p>
      </div>

      <div class="ios-lock-face">
        <img
          :src="personalInfo.avatar"
          :alt="personalInfo.fullName"
          class="ios-lock-avatar"
        />
        <p class="ios-lock-name">{{ personalInfo.name }}</p>
      </div>

      <div class="ios-lock-bottom">
        <span class="ios-lock-hint">Toque para abrir</span>
        <div class="ios-lock-tools">
          <span class="ios-lock-tool" aria-hidden="true">
            <Icon name="lucide:lightbulb" class="h-5 w-5" />
          </span>
          <span class="ios-lock-tool" aria-hidden="true">
            <Icon name="lucide:camera" class="h-5 w-5" />
          </span>
        </div>
      </div>
    </button>
  </Transition>
</template>

<script setup lang="ts">
import { personalInfo } from "~/data/portfolio";

const { bootDone, finishBoot } = useDesktopUi();

const timeLabel = ref("");
const dateLabel = ref("");

onMounted(() => {
  const update = () => {
    const now = new Date();
    timeLabel.value = new Intl.DateTimeFormat("pt-BR", {
      hour: "numeric",
      minute: "2-digit",
      hour12: false,
    }).format(now);
    dateLabel.value = new Intl.DateTimeFormat("pt-BR", {
      weekday: "long",
      day: "numeric",
      month: "long",
    }).format(now);
  };
  update();
  const id = setInterval(update, 30000);

  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const timer = window.setTimeout(finishBoot, reduce ? 200 : 2600);

  onUnmounted(() => {
    clearInterval(id);
    window.clearTimeout(timer);
  });
});
</script>
