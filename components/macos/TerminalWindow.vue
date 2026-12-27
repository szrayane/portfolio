<template>
  <MacosWindowChrome
    title="rayane@portfolio — zsh"
    chrome-class="liquid-glass-heavy"
    :on-close="() => close('terminal')"
    :on-minimize="() => minimize('terminal')"
    :on-maximize="() => maximize('terminal')"
    :on-focus="() => focus('terminal')"
    :on-pointer-down="onPointerDown"
    :on-pointer-move="onPointerMove"
    :on-pointer-up="onPointerUp"
  >
    <div
      ref="scrollRef"
      class="h-full overflow-y-auto bg-black/70 px-4 py-3 font-mono text-[13px] leading-relaxed text-zinc-200"
      @click="focusInput"
    >
      <p class="text-cyan-300">Rayane Souza — terminal do portfólio</p>
      <p class="mt-1 text-white/40">Clique num comando ou digite abaixo.</p>
      <div class="mb-3 mt-3 flex flex-wrap gap-1.5">
        <button
          v-for="item in commandList"
          :key="item.name"
          type="button"
          class="rounded-md border border-white/10 bg-white/5 px-2 py-1 text-[12px] text-cyan-300 transition-colors hover:border-cyan-400/40 hover:bg-cyan-400/10"
          @click="runNamed(item.name)"
        >
          {{ item.name }}
        </button>
      </div>

      <div v-for="(line, index) in lines" :key="index" class="whitespace-pre-wrap">
        <p v-if="line.type === 'input'" class="text-white">
          <span class="text-cyan-400">➜</span> {{ line.text }}
        </p>
        <p v-else class="text-zinc-300">{{ line.text }}</p>
      </div>

      <form class="mt-1 flex items-center gap-2" @submit.prevent="runCommand">
        <span class="text-cyan-400">➜</span>
        <input
          ref="inputRef"
          v-model="command"
          type="text"
          autocomplete="off"
          spellcheck="false"
          class="w-full bg-transparent text-white outline-none"
          aria-label="Comando do terminal"
        />
      </form>
    </div>
  </MacosWindowChrome>
</template>

<script setup lang="ts">
import { additionalProjects, experience, highlights, personalInfo, projects, skillCategories } from "~/data/portfolio";

const { windows, close, minimize, maximize, focus, open, move } = useWindows();

const drag = useWindowDrag(
  () => windows.terminal.position,
  (position) => move("terminal", position),
  () => focus("terminal")
);

const { onPointerDown, onPointerMove, onPointerUp } = drag;

const command = ref("");
const inputRef = ref<HTMLInputElement | null>(null);
const scrollRef = ref<HTMLElement | null>(null);
const lines = ref<{ type: "input" | "output"; text: string }[]>([]);

const commandList = [
  { name: "quemsou" },
  { name: "destaques" },
  { name: "experiencia" },
  { name: "projetos" },
  { name: "aurora" },
  { name: "cineray" },
  { name: "habilidades" },
  { name: "contato" },
  { name: "abrir" },
  { name: "limpar" },
];

const commands: Record<string, () => string> = {
  ajuda: () => commandList.map((item) => `  ${item.name}`).join("\n"),
  help: () => commandList.map((item) => `  ${item.name}`).join("\n"),
  quemsou: () =>
    `${personalInfo.fullName}\n${personalInfo.title}\n${personalInfo.summary}`,
  whoami: () =>
    `${personalInfo.fullName}\n${personalInfo.title}\n${personalInfo.summary}`,
  destaques: () =>
    highlights.map((item) => `${item.title} — ${item.place}\n${item.detail}`).join("\n\n"),
  highlights: () =>
    highlights.map((item) => `${item.title} — ${item.place}\n${item.detail}`).join("\n\n"),
  experiencia: () =>
    experience
      .map((job) => `${job.company} — ${job.role}\n${job.period}\n${job.highlights.join("\n")}`)
      .join("\n\n"),
  experience: () =>
    experience
      .map((job) => `${job.company} — ${job.role}\n${job.period}\n${job.highlights.join("\n")}`)
      .join("\n\n"),
  projetos: () =>
    projects.map((project) => `${project.name} — ${project.tagline}`).join("\n"),
  projects: () =>
    projects.map((project) => `${project.name} — ${project.tagline}`).join("\n"),
  aurora: () => {
    const project = projects.find((item) => item.name === "Aurora World")!;
    return [
      `${project.name} · ${project.tagline}`,
      project.description,
      `App    ${project.live}`,
      `Código ${project.github}`,
      project.stats,
    ].join("\n");
  },
  cineray: () => {
    const project = projects.find((item) => item.name === "CineRay")!;
    return [
      `${project.name} · ${project.tagline}`,
      project.description,
      `App    ${project.live}`,
      `Código ${project.github}`,
      project.stats,
    ].join("\n");
  },
  habilidades: () =>
    skillCategories.map((category) => `${category.name}: ${category.items.join(", ")}`).join("\n"),
  skills: () =>
    skillCategories.map((category) => `${category.name}: ${category.items.join(", ")}`).join("\n"),
  contato: () =>
    `GitHub   ${personalInfo.github}\nLinkedIn ${personalInfo.linkedin}`,
  contact: () =>
    `GitHub   ${personalInfo.github}\nLinkedIn ${personalInfo.linkedin}`,
  ls: () => additionalProjects.map((project) => project.name).join("  ") + "  Aurora World  CineRay",
};

const execute = (raw: string) => {
  const value = raw.toLowerCase();
  if (!raw) return;
  lines.value.push({ type: "input", text: raw });

  if (value === "limpar" || value === "clear") {
    lines.value = [];
  } else if (value === "abrir" || value === "open" || value === "open aurora" || value === "abrir aurora") {
    open("aurora");
    lines.value.push({ type: "output", text: "Abrindo o Aurora World…" });
  } else if (value === "open cineray" || value === "abrir cineray") {
    open("cineray");
    lines.value.push({ type: "output", text: "Abrindo o CineRay…" });
  } else if (commands[value]) {
    lines.value.push({ type: "output", text: commands[value]() });
  } else {
    lines.value.push({ type: "output", text: `comando não encontrado: ${raw}` });
  }

  nextTick(() => {
    if (scrollRef.value) scrollRef.value.scrollTop = scrollRef.value.scrollHeight;
  });
};

const runCommand = () => {
  const raw = command.value.trim();
  execute(raw);
  command.value = "";
};

const runNamed = (name: string) => {
  execute(name);
};

const focusInput = () => inputRef.value?.focus();

onMounted(() => {
  nextTick(focusInput);
});
</script>
