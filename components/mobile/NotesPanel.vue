<template>
  <div class="space-y-4 pb-8">
    <form class="liquid-glass-light rounded-2xl p-4" @submit.prevent="submit">
      <p class="text-sm font-medium text-white">Deixe um recado</p>
      <p class="mb-3 text-[11px] text-white/45">Aparece no papel de parede.</p>
      <textarea
        v-model="content"
        rows="4"
        maxlength="200"
        placeholder="Escreva algo legal…"
        class="w-full resize-none rounded-xl bg-white/5 px-3 py-2 text-sm text-white outline-none placeholder:text-white/30"
      />
      <input
        v-model="author"
        maxlength="30"
        placeholder="Seu nome (opcional)"
        class="mt-2 w-full rounded-xl bg-white/5 px-3 py-2 text-sm text-white outline-none placeholder:text-white/30"
      />
      <button
        type="submit"
        class="mt-3 w-full rounded-xl bg-amber-300 py-2 text-sm font-semibold text-amber-950 disabled:opacity-40"
        :disabled="!content.trim()"
      >
        Colar na mesa
      </button>
    </form>

    <article
      v-for="note in notes"
      :key="note.id"
      class="rounded-xl px-3 py-3 text-zinc-800"
      :class="colorClass[note.color]"
    >
      <p class="text-sm">{{ note.content }}</p>
      <div class="mt-2 flex items-center justify-between text-[11px] text-zinc-500">
        <span>— {{ note.author }}</span>
        <button type="button" @click="removeNote(note.id)">Remover</button>
      </div>
    </article>
  </div>
</template>

<script setup lang="ts">
const { notes, addNote, removeNote } = useStickyNotes();

const content = ref("");
const author = ref("");

const colorClass: Record<string, string> = {
  yellow: "bg-amber-100",
  pink: "bg-pink-100",
  green: "bg-emerald-100",
  blue: "bg-sky-100",
  purple: "bg-violet-100",
};

const submit = () => {
  const note = addNote({ content: content.value, author: author.value });
  if (!note) return;
  content.value = "";
  author.value = "";
};
</script>
