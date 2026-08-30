<template>
  <MacosWindowChrome
    :on-close="() => close('mail')"
    :on-minimize="() => minimize('mail')"
    :on-maximize="() => maximize('mail')"
    :on-focus="() => focus('mail')"
    :on-pointer-down="onPointerDown"
    :on-pointer-move="onPointerMove"
    :on-pointer-up="onPointerUp"
  >
    <template #title>Nova mensagem</template>

    <form class="flex h-full flex-col bg-[#1c1c1e]" @submit.prevent="send">
      <div class="flex items-center justify-between border-b border-white/10 px-4 py-2">
        <p class="text-[12px] text-white/45">E-mail</p>
        <button
          type="submit"
          class="rounded-md bg-[#0A84FF] px-3 py-1 text-[12px] font-semibold text-white disabled:opacity-40"
          :disabled="!subject.trim() || !body.trim()"
        >
          Enviar
        </button>
      </div>

      <label class="flex items-center gap-3 border-b border-white/10 px-4 py-2 text-[13px]">
        <span class="w-10 text-white/40">Para</span>
        <span class="text-white">{{ personalInfo.email }}</span>
      </label>
      <label class="flex items-center gap-3 border-b border-white/10 px-4 py-2 text-[13px]">
        <span class="w-10 text-white/40">De</span>
        <input
          v-model="from"
          type="email"
          placeholder="voce@email.com"
          class="flex-1 bg-transparent text-white outline-none placeholder:text-white/25"
        />
      </label>
      <label class="flex items-center gap-3 border-b border-white/10 px-4 py-2 text-[13px]">
        <span class="w-10 text-white/40">Ass.</span>
        <input
          v-model="subject"
          type="text"
          placeholder="Oportunidade / oi"
          class="flex-1 bg-transparent text-white outline-none placeholder:text-white/25"
        />
      </label>
      <textarea
        v-model="body"
        placeholder="Escreva uma mensagem…"
        class="min-h-0 flex-1 resize-none bg-transparent px-4 py-3 text-[13px] leading-relaxed text-white outline-none placeholder:text-white/25"
      />
    </form>
  </MacosWindowChrome>
</template>

<script setup lang="ts">
import { personalInfo } from "~/data/portfolio";

const { windows, close, minimize, maximize, focus, move } = useWindows();

const drag = useWindowDrag(
  () => windows.mail.position,
  (position) => move("mail", position),
  () => focus("mail")
);

const { onPointerDown, onPointerMove, onPointerUp } = drag;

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
