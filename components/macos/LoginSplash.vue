<template>
  <Transition name="ios-app">
    <div
      v-if="!bootDone"
      class="os-wallpaper pointer-events-none fixed inset-0 z-[100] flex flex-col items-center justify-center"
    >
      <img
        :src="personalInfo.avatar"
        :alt="personalInfo.fullName"
        class="h-24 w-24 rounded-[28px] object-cover ring-2 ring-white/20"
      />
      <p class="mt-5 text-xl font-semibold text-white">{{ personalInfo.name }}</p>
      <p class="mt-1 text-sm text-white/50">Entrando…</p>
      <div class="mt-6 h-1 w-40 overflow-hidden rounded-full bg-white/15">
        <div class="os-boot-fill" />
      </div>
    </div>
  </Transition>
</template>

<script setup lang="ts">
import { personalInfo } from "~/data/portfolio";

const { bootDone, finishBoot } = useDesktopUi();

onMounted(() => {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.setTimeout(finishBoot, reduce ? 200 : 1800);
});
</script>
