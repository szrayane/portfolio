<template>
  <div class="pointer-events-none absolute inset-0 z-[3] overflow-hidden">
    <article
      v-for="note in notes"
      :key="note.id"
      class="pointer-events-auto absolute w-44 select-none rounded-sm border px-3 pb-3 pt-4 shadow-lg"
      :class="colorClass[note.color]"
      :style="{
        left: `${note.x}%`,
        top: `${note.y}%`,
        transform: `rotate(${note.rotation}deg)`,
      }"
      @pointerdown="startDrag($event, note)"
    >
      <span
        class="absolute left-1/2 top-0 h-3 w-10 -translate-x-1/2 -translate-y-1/2 rounded-sm opacity-80"
        :class="tapeClass[note.color]"
      />
      <p
        class="min-h-[72px] text-[13px] leading-snug text-zinc-800"
        style="font-family: 'Segoe Print', 'Bradley Hand', cursive"
      >
        {{ note.content }}
      </p>
      <div class="mt-2 flex items-center justify-between gap-2 text-[10px] text-zinc-500">
        <span class="truncate">— {{ note.author }}</span>
        <button
          type="button"
          class="rounded px-1 text-zinc-400 hover:bg-black/5 hover:text-zinc-700"
          aria-label="Remover recado"
          @pointerdown.stop
          @click="removeNote(note.id)"
        >
          ✕
        </button>
      </div>
    </article>
  </div>
</template>

<script setup lang="ts">
import type { StickyNote } from "~/composables/useStickyNotes";

const { notes, moveNote, removeNote } = useStickyNotes();

const colorClass: Record<string, string> = {
  yellow: "border-amber-200 bg-amber-100",
  pink: "border-pink-200 bg-pink-100",
  green: "border-emerald-200 bg-emerald-100",
  blue: "border-sky-200 bg-sky-100",
  purple: "border-violet-200 bg-violet-100",
};

const tapeClass: Record<string, string> = {
  yellow: "bg-amber-300",
  pink: "bg-pink-300",
  green: "bg-emerald-300",
  blue: "bg-sky-300",
  purple: "bg-violet-300",
};

const startDrag = (event: PointerEvent, note: StickyNote) => {
  const target = event.target as HTMLElement;
  if (target.closest("button")) return;

  const host = (event.currentTarget as HTMLElement).parentElement;
  if (!host) return;

  const startX = event.clientX;
  const startY = event.clientY;
  const originX = note.x;
  const originY = note.y;

  const onMove = (moveEvent: PointerEvent) => {
    const rect = host.getBoundingClientRect();
    const dx = ((moveEvent.clientX - startX) / rect.width) * 100;
    const dy = ((moveEvent.clientY - startY) / rect.height) * 100;
    moveNote(note.id, { x: originX + dx, y: originY + dy });
  };

  const onUp = () => {
    window.removeEventListener("pointermove", onMove);
    window.removeEventListener("pointerup", onUp);
  };

  window.addEventListener("pointermove", onMove);
  window.addEventListener("pointerup", onUp);
};
</script>
