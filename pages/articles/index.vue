<template>
  <div>

    <!-- HERO -->
    <section class="mt-16 text-center w-full flex justify-center">
      <!-- Retirei o UContainer daqui -->
      <NuxtImg
        src="/images/minha-foto.jpg"
        alt="Foto da Rayane"
        class="w-72 h-72 sm:w-56 sm:h-56 rounded-full object-cover shadow-lg ring-2 ring-primary/30 transition-transform duration-300 hover:scale-105"
      />
    </section>

    <h1 class="mt-4 text-4xl font-bold tracking-tight text-center">
      Rayane Souza <span class="animate-wave inline-block">👋</span>
    </h1>

    <p class="text-gray-500 dark:text-gray-400 text-center">
      Desenvolvedora Full Stack
    </p>

  </div>
</template>

<style scoped>
@keyframes wave {
  0%, 100% { transform: rotate(0deg); }
  25% { transform: rotate(20deg); }
  75% { transform: rotate(-15deg); }
}

.animate-wave {
  display: inline-block;
  transform-origin: 70% 70%;
  animation: wave 2.5s ease-in-out infinite;
}
</style>
