<template>
  <div class="font-mono text-[13px] leading-relaxed text-zinc-200">
    <p class="text-cyan-300">Rayane Souza — terminal do portfólio</p>
    <p class="mb-4 text-white/40">quemsou · experiencia · projetos · cineray · habilidades · contato</p>
    <pre class="whitespace-pre-wrap text-zinc-300">{{ output }}</pre>
  </div>
</template>

<script setup lang="ts">
import { personalInfo, projects } from "~/data/portfolio";

const project = projects[0];

const output = `${personalInfo.fullName}
${personalInfo.title}

${personalInfo.summary}

--- destaques ---
CineRay no ar · PagBank Java · #ElasTech · Docker + CI/CD

--- destaque ---
${project.name} · ${project.tagline}
${project.live}
${project.github}

GitHub   ${personalInfo.github}
LinkedIn ${personalInfo.linkedin}`;
</script>
