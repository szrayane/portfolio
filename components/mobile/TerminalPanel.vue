<template>
  <div class="font-mono text-[13px] leading-relaxed text-zinc-200">
    <p class="text-cyan-300">Rayane Souza — terminal do portfólio</p>
    <p class="mb-4 text-white/40">quemsou · experiencia · projetos · aurora · cineray · habilidades · contato</p>
    <pre class="whitespace-pre-wrap text-zinc-300">{{ output }}</pre>
  </div>
</template>

<script setup lang="ts">
import { personalInfo, projects } from "~/data/portfolio";

const aurora = projects.find((item) => item.name === "Aurora World")!;
const cineray = projects.find((item) => item.name === "CineRay")!;

const output = `${personalInfo.fullName}
${personalInfo.title}

${personalInfo.summary}

--- destaques ---
Aurora World · CineRay no ar · PagBank Java · #ElasTech

--- destaque ---
${aurora.name} · ${aurora.tagline}
${aurora.live}
${aurora.github}

${cineray.name} · ${cineray.tagline}
${cineray.live}
${cineray.github}

GitHub   ${personalInfo.github}
LinkedIn ${personalInfo.linkedin}`;
</script>
