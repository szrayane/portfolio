<template>
  <div class="text-center bg-lightBg dark:bg-black min-h-screen px-4">
    <!-- Foto -->
<NuxtImg
  src="/avatar2.jpeg"
  alt="Rayane Silva de Souza"
  width="112"
  height="112"
  quality="100"
  format="webp"
  class="ring-2 border ring-gray-200 border-gray-300 dark:ring-white/10 dark:border-gray-800 hover:ring-4 transition-all duration-300 bg-gray-200 dark:bg-gray-900 rounded-full mx-auto object-cover"
  priority
/>

<!-- Nome com gradiente animado -->
    <h1 class="text-2xl md:text-3xl font-bold mt-4 text-lightText dark:text-white">
      Oi, eu sou a
      <span class="gradient-text">Rayane</span> 👋
    </h1>

    <!-- Descrição compacta com espaçamento -->
    <p class="text-lightText dark:text-white text-xs md:text-sm mt-4">
      Sou formada em Análise e Desenvolvimento de Sistemas no SENAC desde junho de 2026, apaixonada por tecnologia e por resolver problemas 💻✨.
      Fiz um bootcamp intensivo focado em Java, com projetos reais usando Spring Boot, APIs REST, testes unitários e integração com banco de dados.
    </p>

    <p class="text-lightText dark:text-white text-xs md:text-sm mt-4">
      Tenho experiência com Java, C#, Python, SQL, MySQL, Git, GitHub, Docker e
      conceitos de Machine Learning. Também tenho inglês intermediário e sigo
      melhorando a comunicação e o vocabulário técnico.
    </p>

    <!-- Seção de Experiência -->
    <section class="mt-20 text-left max-w-4xl mx-auto">
      <h2 class="text-xl md:text-2xl font-bold text-lightText dark:text-white mb-6">Experiência</h2>

      <div class="mb-6">
        <div class="flex flex-col md:flex-row md:items-center md:justify-between">
          <h3 class="text-xl md:text-2xl font-bold text-lightText dark:text-white">Bootcamp Java</h3>
          <span class="text-lightText-subtle dark:text-gray-400 md:text-sm">Programa intensivo</span>
        </div>
        <p class="mt-3 text-lightText dark:text-white text-xs md:text-sm">
          Bootcamp intensivo focado em Java, com projetos reais usando Spring Boot, APIs REST, testes unitários e integração com banco de dados.
        </p>
        <ul class="mt-3 text-lightText-subtle dark:text-gray-400 list-disc list-inside space-y-1 text-xs md:text-sm">
          <li>Construí APIs REST com Spring Boot e integração com banco.</li>
          <li>Escrevi testes unitários e pratiquei resolução de problemas de back-end.</li>
          <li>Usei fluxos de Git com foco em qualidade de código.</li>
        </ul>
      </div>
    </section>

    <!-- Seção de Tecnologias -->
    <section class="mt-20">
      <h2 class="text-xl md:text-2xl font-bold text-lightText dark:text-white text-center mb-8">Tecnologias e habilidades</h2>

      <div class="flex flex-wrap justify-center gap-4">
        <span class="skill-badge">Java</span>
        <span class="skill-badge">C#</span>
        <span class="skill-badge">Python</span>
        <span class="skill-badge">SQL</span>
        <span class="skill-badge">MySQL</span>
        <span class="skill-badge">Git</span>
        <span class="skill-badge">GitHub</span>
        <span class="skill-badge">Docker</span>
        <span class="skill-badge">Spring Boot</span>
        <span class="skill-badge">Machine Learning</span>
      </div>
    </section>
  </div>
</template>

<script setup>
</script>

<style scoped>
.gradient-text {
  background: linear-gradient(90deg, #14b8a6, #06b6d4, #3b82f6, #8b5cf6, #14b8a6);
  background-size: 200% auto;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  animation: gradient-animation 3s linear infinite;
  font-weight: 900;
}

@keyframes gradient-animation {
  0% { background-position: 0% center; }
  100% { background-position: 200% center; }
}

.skill-badge {
  @apply inline-block px-4 py-2 rounded-full bg-teal-500 text-white font-semibold text-sm transition-transform duration-300 hover:scale-105;
}
</style>
