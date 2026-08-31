<template>
  <Teleport to="body">
    <div
      v-if="spotlightOpen"
      class="fixed inset-0 z-[95] flex items-start justify-center bg-black/40 px-4 pt-[14vh] backdrop-blur-sm"
      @click.self="closeSpotlight"
    >
      <div class="liquid-glass-heavy w-full max-w-xl overflow-hidden rounded-2xl">
        <div class="flex items-center gap-2 border-b border-white/10 px-4 py-3">
          <Icon name="lucide:search" class="h-4 w-4 text-white/40" />
          <input
            ref="inputRef"
            v-model="query"
            type="text"
            placeholder="Buscar projeto, experiência, contato…"
            class="w-full bg-transparent text-sm text-white outline-none placeholder:text-white/35"
            @keydown.esc="closeSpotlight"
            @keydown.enter.prevent="run(filtered[0])"
          />
          <kbd class="rounded bg-white/10 px-1.5 py-0.5 text-[10px] text-white/40">esc</kbd>
        </div>
        <ul class="max-h-80 overflow-y-auto py-2">
          <li v-if="!filtered.length" class="px-4 py-6 text-center text-sm text-white/40">
            Nada encontrado.
          </li>
          <li v-for="item in filtered" :key="item.id">
            <button
              type="button"
              class="flex w-full items-center gap-3 px-4 py-2.5 text-left hover:bg-white/10"
              @click="run(item)"
            >
              <span
                class="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br text-white"
                :class="item.gradient"
              >
                <Icon :name="item.icon" class="h-4 w-4" />
              </span>
              <span>
                <span class="block text-sm text-white">{{ item.label }}</span>
                <span class="block text-[11px] text-white/40">{{ item.hint }}</span>
              </span>
            </button>
          </li>
        </ul>
      </div>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
import { personalInfo } from "~/data/portfolio";

const { spotlightOpen, closeSpotlight } = useDesktopUi();
const { open } = useWindows();
const { openForm } = useStickyNotes();

const query = ref("");
const inputRef = ref<HTMLInputElement | null>(null);

const items = [
  { id: "aurora", label: "Aurora World", hint: "Projeto em destaque · jogo no ar", icon: "lucide:gamepad-2", gradient: "from-rose-400 to-fuchsia-700", action: () => open("aurora") },
  { id: "cineray", label: "CineRay", hint: "Ticket Challenge · app no ar", icon: "lucide:ticket", gradient: "from-fuchsia-400 to-violet-700", action: () => open("cineray") },
  { id: "chat", label: "Assistente", hint: "Perguntar sobre o portfólio", icon: "lucide:message-circle", gradient: "from-green-400 to-emerald-600", action: () => open("chat") },
  { id: "mail", label: "E-mail", hint: "Escrever para a Rayane", icon: "lucide:mail", gradient: "from-sky-400 to-blue-600", action: () => open("mail") },
  { id: "terminal", label: "Terminal", hint: "Abrir o terminal", icon: "lucide:terminal", gradient: "from-zinc-600 to-zinc-800", action: () => open("terminal") },
  { id: "notes", label: "Notas", hint: "Deixar um recado", icon: "lucide:sticky-note", gradient: "from-amber-400 to-yellow-500", action: () => openForm() },
  { id: "highlights", label: "Destaques", hint: "O que mais chama atenção", icon: "lucide:sparkles", gradient: "from-rose-400 to-pink-600", action: () => scrollFinder("highlights") },
  { id: "projects", label: "Projetos", hint: "Ir para trabalhos selecionados", icon: "lucide:folder-open", gradient: "from-blue-400 to-blue-600", action: () => scrollFinder("projects") },
  { id: "experience", label: "Experiência", hint: "Bootcamp e projetos", icon: "lucide:briefcase", gradient: "from-orange-400 to-amber-600", action: () => scrollFinder("experience") },
  { id: "education", label: "Formação", hint: "SENAC, bootcamp e inglês", icon: "lucide:graduation-cap", gradient: "from-violet-400 to-purple-700", action: () => scrollFinder("education") },
  { id: "contact", label: "Contato", hint: "GitHub e LinkedIn", icon: "lucide:mail", gradient: "from-sky-400 to-blue-600", action: () => scrollFinder("contact") },
  { id: "resume", label: "Currículo", hint: "Abrir o PDF", icon: "lucide:file-text", gradient: "from-rose-400 to-red-600", action: () => open("resume") },
  { id: "github", label: "GitHub", hint: "szrayane", icon: "mdi:github", gradient: "from-neutral-600 to-neutral-800", href: personalInfo.github },
  { id: "linkedin", label: "LinkedIn", hint: "rayane-souza-dev", icon: "mdi:linkedin", gradient: "from-[#0077B5] to-[#005fa3]", href: personalInfo.linkedin },
];

const filtered = computed(() => {
  const q = query.value.trim().toLowerCase();
  if (!q) return items;
  return items.filter(
    (item) =>
      item.label.toLowerCase().includes(q) || item.hint.toLowerCase().includes(q)
  );
});

const scrollFinder = (id: string) => {
  open("finder");
  nextTick(() => {
    document.getElementById(`finder-${id}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
  });
};

const run = (item?: (typeof items)[number]) => {
  if (!item) return;
  if (item.href) {
    window.open(item.href, "_blank", "noopener,noreferrer");
  } else {
    item.action?.();
  }
  closeSpotlight();
  query.value = "";
};

watch(spotlightOpen, (openState) => {
  if (!openState) return;
  nextTick(() => inputRef.value?.focus());
});
</script>
