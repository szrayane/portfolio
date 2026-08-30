<template>
  <div class="pointer-events-auto absolute left-4 top-12 z-[5] hidden flex-col gap-4 sm:flex">
    <button
      v-for="item in icons"
      :key="item.id"
      type="button"
      class="os-desk-icon group flex w-[76px] flex-col items-center gap-1"
      @click="item.onClick()"
    >
      <span
        class="os-dock-icon flex h-12 w-12 items-center justify-center text-white"
        :class="item.gradient"
      >
        <Icon :name="item.icon" class="h-6 w-6" />
      </span>
      <span class="rounded px-1 text-center text-[11px] text-white shadow-black/40 [text-shadow:0_1px_2px_rgba(0,0,0,.7)]">
        {{ item.label }}
      </span>
    </button>
  </div>
</template>

<script setup lang="ts">
const { open } = useWindows();

const icons = [
  {
    id: "aurora",
    label: "Aurora",
    icon: "lucide:gamepad-2",
    gradient: "bg-gradient-to-b from-rose-300 to-fuchsia-700",
    onClick: () => open("aurora"),
  },
  {
    id: "cineray",
    label: "CineRay",
    icon: "lucide:ticket",
    gradient: "bg-gradient-to-b from-fuchsia-300 to-violet-700",
    onClick: () => open("cineray"),
  },
  {
    id: "resume",
    label: "Currículo",
    icon: "lucide:file-text",
    gradient: "bg-gradient-to-b from-rose-300 to-red-600",
    onClick: () => open("resume"),
  },
  {
    id: "mail",
    label: "E-mail",
    icon: "lucide:mail",
    gradient: "bg-gradient-to-b from-sky-300 to-blue-600",
    onClick: () => open("mail"),
  },
];
</script>
