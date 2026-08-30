<template>
  <form class="space-y-3 pb-10" @submit.prevent="send">
    <p class="text-sm text-white/55">Envie um e-mail para a Rayane pelo seu app de e-mail.</p>
    <label class="block">
      <span class="mb-1 block text-[11px] uppercase tracking-wide text-white/35">Para</span>
      <p class="rounded-xl bg-white/5 px-3 py-2 text-sm text-white">{{ personalInfo.email }}</p>
    </label>
    <label class="block">
      <span class="mb-1 block text-[11px] uppercase tracking-wide text-white/35">De</span>
      <input
        v-model="from"
        type="email"
        placeholder="voce@email.com"
        class="w-full rounded-xl bg-white/5 px-3 py-2 text-sm text-white outline-none placeholder:text-white/30"
      />
    </label>
    <label class="block">
      <span class="mb-1 block text-[11px] uppercase tracking-wide text-white/35">Assunto</span>
      <input
        v-model="subject"
        type="text"
        class="w-full rounded-xl bg-white/5 px-3 py-2 text-sm text-white outline-none"
      />
    </label>
    <textarea
      v-model="body"
      rows="6"
      placeholder="Escreva uma mensagem…"
      class="w-full rounded-xl bg-white/5 px-3 py-2 text-sm text-white outline-none placeholder:text-white/30"
    />
    <button
      type="submit"
      class="w-full rounded-xl bg-[#0A84FF] py-2.5 text-sm font-semibold text-white disabled:opacity-40"
      :disabled="!subject.trim() || !body.trim()"
    >
      Enviar
    </button>
  </form>
</template>

<script setup lang="ts">
import { personalInfo } from "~/data/portfolio";

const from = ref("");
const subject = ref("Olá pelo seu portfólio");
const body = ref("");

const send = () => {
  const params = new URLSearchParams();
  params.set("subject", subject.value.trim());
  const extra = from.value.trim() ? `\n\n— ${from.value.trim()}` : "";
  params.set("body", `${body.value.trim()}${extra}`);
  window.location.href = `mailto:${personalInfo.email}?${params.toString()}`;
};
</script>
