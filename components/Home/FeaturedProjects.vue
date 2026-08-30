<template>
  <section class="mt-16 px-4 max-w-4xl mx-auto">
    <!-- Título da seção -->
    <h2 class="text-xl md:text-2xl font-bold text-lightText dark:text-white mb-6">
      Projetos
    </h2>

    <ul class="space-y-3">
      <li
        v-for="(project, id) in projects"
        :key="id"
        class="flex items-center gap-3 text-lightText-subtle dark:text-white text-sm md:text-sm font-medium border-b border-gray-600 pb-2 hover:text-yellow-400 transition-colors duration-300"
      >
        <a :href="project.url" target="_blank" class="flex items-center gap-2">
          <Icon :icon="project.icon" class="w-4 h-4" />
          <span class="truncate">{{ project.name }}</span>
        </a>
      </li>
    </ul>
  </section>
</template>

<script setup lang="ts">
import { Icon } from '@iconify/vue'

const projects = [
  { name: "Aurora World", url: "https://jogoauroraworld.vercel.app", icon: "lucide:gamepad-2" },
  { name: "CineRay — Ticket Challenge", url: "https://ticket-challenge.vercel.app", icon: "lucide:ticket" },
  { name: "PI — Controle Financeiro", url: "https://github.com/szrayane/PI-student-finance", icon: "mdi:github" },
  { name: "Jogo do Número Secreto", url: "https://github.com/szrayane/jogo-numero-secreto", icon: "mdi:github" },
  { name: "Amigo Secreto", url: "https://github.com/szrayane/amigo-secreto", icon: "mdi:github" },
  { name: "PI — Sistema de Cadastro", url: "https://github.com/szrayane/PI-SistemaCadastro", icon: "mdi:github" },
  { name: "Sistema de Chamados", url: "https://github.com/szrayane/sistema-chamados", icon: "mdi:github" },
  { name: "RPG de Texto", url: "https://github.com/szrayane/jogo_rpg", icon: "mdi:github" },
  { name: "Modo claro / escuro", url: "https://github.com/szrayane/modo_dark_ligth", icon: "mdi:github" },
]
</script>

<style scoped>
ul li a {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

ul li {
  padding: 0.25rem 0;
}

/* Hover com efeito suave */
ul li:hover {
  cursor: pointer;
}
</style>
