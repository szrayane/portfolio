<template>
  <nav class="pointer-events-auto fixed inset-x-0 bottom-2 z-[70] flex justify-center">
    <div
      class="os-dock flex items-end gap-1 rounded-[22px] px-2 pb-1.5 pt-1.5"
    >
      <component
        :is="item.href ? 'a' : 'button'"
        v-for="item in items"
        :key="item.id"
        :href="item.href"
        :target="item.href ? '_blank' : undefined"
        :rel="item.href ? 'noopener noreferrer' : undefined"
        :type="item.href ? undefined : 'button'"
        class="os-dock-item group relative block"
        :class="[
          item.separator ? 'os-dock-separator' : '',
          bouncingId === item.id ? 'os-dock-bounce' : '',
        ]"
        :aria-label="item.label"
        @click="item.onClick?.()"
      >
        <span
          class="os-dock-icon flex h-[52px] w-[52px] items-center justify-center text-white"
          :class="item.gradient"
        >
          <Icon :name="item.icon" class="h-7 w-7" />
        </span>
        <span class="os-dock-tip">{{ item.label }}</span>
        <span
          v-if="item.windowId && openWindows.includes(item.windowId)"
          class="absolute -bottom-0.5 left-1/2 h-[4px] w-[4px] -translate-x-1/2 rounded-full bg-white/85"
        />
      </component>
    </div>
  </nav>
</template>

<script setup lang="ts">
import type { WindowId } from "~/composables/useWindows";
import { personalInfo } from "~/data/portfolio";

const { toggle, open, openWindows } = useWindows();
const { toggleForm } = useStickyNotes();
const { bouncingId } = useDesktopUi();

const items = [
  {
    id: "finder",
    label: "Finder",
    icon: "lucide:folder",
    gradient: "bg-gradient-to-b from-sky-300 to-blue-600",
    windowId: "finder" as WindowId,
    onClick: () => toggle("finder"),
  },
  {
    id: "aurora",
    label: "Aurora",
    icon: "lucide:gamepad-2",
    gradient: "bg-gradient-to-b from-rose-300 to-fuchsia-700",
    windowId: "aurora" as WindowId,
    onClick: () => toggle("aurora"),
  },
  {
    id: "cineray",
    label: "CineRay",
    icon: "lucide:ticket",
    gradient: "bg-gradient-to-b from-fuchsia-300 to-violet-700",
    windowId: "cineray" as WindowId,
    onClick: () => toggle("cineray"),
  },
  {
    id: "chat",
    label: "Assistente",
    icon: "lucide:message-circle",
    gradient: "bg-gradient-to-b from-lime-300 to-green-600",
    windowId: "chat" as WindowId,
    onClick: () => open("chat"),
  },
  {
    id: "terminal",
    label: "Terminal",
    icon: "lucide:terminal",
    gradient: "bg-gradient-to-b from-zinc-500 to-zinc-900",
    windowId: "terminal" as WindowId,
    onClick: () => toggle("terminal"),
  },
  {
    id: "notes",
    label: "Notas",
    icon: "lucide:sticky-note",
    gradient: "bg-gradient-to-b from-amber-200 to-yellow-500",
    onClick: () => toggleForm(),
  },
  {
    id: "mail",
    label: "E-mail",
    icon: "lucide:mail",
    gradient: "bg-gradient-to-b from-sky-300 to-blue-600",
    windowId: "mail" as WindowId,
    onClick: () => toggle("mail"),
  },
  {
    id: "github",
    label: "GitHub",
    icon: "mdi:github",
    gradient: "bg-gradient-to-b from-neutral-500 to-neutral-900",
    href: personalInfo.github,
    separator: true,
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    icon: "mdi:linkedin",
    gradient: "bg-gradient-to-b from-sky-400 to-[#005fa3]",
    href: personalInfo.linkedin,
  },
  {
    id: "resume",
    label: "Currículo",
    icon: "lucide:file-text",
    gradient: "bg-gradient-to-b from-rose-300 to-red-600",
    windowId: "resume" as WindowId,
    onClick: () => toggle("resume"),
  },
];
</script>
