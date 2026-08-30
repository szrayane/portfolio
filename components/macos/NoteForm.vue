<template>
  <Teleport to="body">
    <div
      v-if="showForm"
      class="fixed inset-0 z-[90] flex items-center justify-center bg-black/25 px-4 backdrop-blur-sm"
      @click.self="closeForm"
    >
      <form
        class="w-full max-w-xs rounded-sm border px-4 pb-4 pt-5 shadow-2xl"
        :class="colorClass[color]"
        @submit.prevent="submit"
      >
        <div class="mb-3 flex items-start justify-between">
          <div>
            <p class="text-sm font-semibold text-zinc-800">Deixe um recado</p>
            <p class="text-[11px] text-zinc-500">Fica no papel de parede.</p>
          </div>
          <button
            type="button"
            class="text-zinc-400 hover:text-zinc-700"
            aria-label="Fechar"
            @click="closeForm"
          >
            ✕
          </button>
        </div>

        <textarea
          v-model="content"
          rows="4"
          maxlength="200"
          placeholder="Escreva algo legal…"
          class="w-full resize-none bg-transparent text-sm text-zinc-800 outline-none placeholder:text-zinc-400"
          style="font-family: 'Segoe Print', 'Bradley Hand', cursive"
        />
        <p class="mb-2 text-right text-[10px] text-zinc-400">{{ content.length }}/200</p>

        <input
          v-model="author"
          maxlength="30"
          placeholder="Seu nome (opcional)"
          class="mb-3 w-full rounded bg-white/50 px-2 py-1.5 text-sm text-zinc-700 outline-none placeholder:text-zinc-400"
        />

        <div class="mb-4 flex gap-2">
          <button
            v-for="option in colors"
            :key="option"
            type="button"
            class="h-6 w-6 rounded-full transition"
            :class="[
              dotClass[option],
              color === option ? 'scale-110 ring-2 ring-zinc-500 ring-offset-1' : 'hover:scale-110',
            ]"
            :aria-label="option"
            @click="color = option"
          />
        </div>

        <button
          type="submit"
          class="w-full rounded bg-zinc-800 py-2 text-sm font-medium text-white disabled:opacity-40"
          :disabled="!content.trim()"
        >
          Colar na mesa
        </button>
      </form>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
import type { NoteColor } from "~/composables/useStickyNotes";

const { showForm, addNote, closeForm } = useStickyNotes();

const content = ref("");
const author = ref("");
const color = ref<NoteColor>("yellow");
const colors: NoteColor[] = ["yellow", "pink", "green", "blue", "purple"];

const colorClass: Record<NoteColor, string> = {
  yellow: "border-amber-200 bg-amber-100",
  pink: "border-pink-200 bg-pink-100",
  green: "border-emerald-200 bg-emerald-100",
  blue: "border-sky-200 bg-sky-100",
  purple: "border-violet-200 bg-violet-100",
};

const dotClass: Record<NoteColor, string> = {
  yellow: "bg-amber-300",
  pink: "bg-pink-300",
  green: "bg-emerald-300",
  blue: "bg-sky-300",
  purple: "bg-violet-300",
};

const submit = () => {
  const note = addNote({
    content: content.value,
    author: author.value,
    color: color.value,
  });
  if (!note) return;
  content.value = "";
  author.value = "";
  closeForm();
};
</script>
