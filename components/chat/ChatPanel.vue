<template>
  <div class="flex h-full min-h-0 flex-col bg-black/30">
    <div class="border-b border-white/10 px-4 py-3">
      <div class="flex items-start justify-between gap-2">
        <div>
          <p class="text-sm font-semibold text-white">Assistente da Rayane</p>
          <p class="text-[11px] text-white/45">Responde com base no currículo</p>
        </div>
        <button
          type="button"
          class="shrink-0 rounded-full bg-rose-400/20 px-2.5 py-1 text-[11px] font-medium text-rose-100 hover:bg-rose-400/30"
          @click="openResume"
        >
          Currículo
        </button>
      </div>
    </div>

    <div ref="scrollRef" class="min-h-0 flex-1 space-y-3 overflow-y-auto px-4 py-4">
      <div
        v-for="message in messages"
        :key="message.id"
        class="flex"
        :class="message.role === 'user' ? 'justify-end' : 'justify-start'"
      >
        <p
          class="max-w-[85%] whitespace-pre-wrap rounded-2xl px-3 py-2 text-[13px] leading-relaxed"
          :class="
            message.role === 'user'
              ? 'rounded-br-md bg-cyan-300 text-cyan-950'
              : 'rounded-bl-md bg-white/10 text-white/90'
          "
        >
          <template v-for="(part, index) in linkify(message.content)" :key="`${message.id}-${index}`">
            <a
              v-if="part.href"
              :href="part.href"
              class="underline underline-offset-2"
              :class="message.role === 'user' ? 'text-cyan-950' : 'text-cyan-300'"
              @click.prevent="openHref(part.href)"
            >
              {{ part.text }}
            </a>
            <span v-else>{{ part.text }}</span>
          </template>
        </p>
      </div>
      <p v-if="busy" class="text-[12px] text-white/40">Digitando…</p>
    </div>

    <div class="space-y-2 border-t border-white/10 px-3 py-3">
      <div class="flex gap-1.5 overflow-x-auto pb-1">
        <button
          v-for="prompt in CHAT_PROMPTS"
          :key="prompt"
          type="button"
          class="shrink-0 rounded-full border border-white/15 bg-white/5 px-2.5 py-1 text-[11px] text-white/70 hover:border-cyan-400/40 hover:text-cyan-200 disabled:opacity-50"
          :disabled="busy"
          @click="send(prompt)"
        >
          {{ prompt }}
        </button>
      </div>
      <form class="flex items-end gap-2" @submit.prevent="send()">
        <textarea
          v-model="input"
          rows="1"
          placeholder="ex.: fala do Aurora World…"
          class="max-h-24 min-h-[40px] flex-1 resize-none rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-white outline-none placeholder:text-white/30 focus:border-cyan-400/40"
          @keydown.enter.exact.prevent="send()"
        />
        <button
          type="submit"
          class="grid h-10 w-10 place-items-center rounded-xl bg-cyan-300 text-cyan-950 disabled:opacity-40"
          :disabled="busy || !input.trim()"
          aria-label="Enviar"
        >
          <Icon name="lucide:send" class="h-4 w-4" />
        </button>
      </form>
    </div>
  </div>
</template>

<script setup lang="ts">
import { CHAT_PROMPTS } from "~/composables/usePortfolioChat";

const { messages, input, busy, send } = usePortfolioChat();
const { open } = useWindows();

const linkify = (content: string) => {
  const parts: Array<{ text: string; href?: string }> = [];
  const regex = /(https?:\/\/[^\s]+|\/curriculo\.pdf)/g;
  let last = 0;
  let match: RegExpExecArray | null;
  while ((match = regex.exec(content))) {
    if (match.index > last) parts.push({ text: content.slice(last, match.index) });
    parts.push({ text: match[0], href: match[0] });
    last = match.index + match[0].length;
  }
  if (last < content.length) parts.push({ text: content.slice(last) });
  return parts.length ? parts : [{ text: content }];
};

const openResume = () => {
  if (window.innerWidth < 768) {
    window.open("/curriculo.pdf", "_blank", "noopener,noreferrer");
    return;
  }
  open("resume");
};

const openHref = (href: string) => {
  if (href === "/curriculo.pdf") {
    openResume();
    return;
  }
  window.open(href, "_blank", "noopener,noreferrer");
};

const scrollRef = ref<HTMLElement | null>(null);

watch(
  [messages, busy],
  async () => {
    await nextTick();
    if (scrollRef.value) {
      scrollRef.value.scrollTop = scrollRef.value.scrollHeight;
    }
  },
  { deep: true }
);
</script>
