<template>
  <div>
    <ClientOnly>
      <MacosDesktop v-if="!isMobile" />
      <MobileIOS v-else />
      <template #fallback>
        <div class="os-root os-wallpaper flex h-dvh items-center justify-center">
          <p class="text-sm text-white/60">Carregando a mesa…</p>
        </div>
      </template>
    </ClientOnly>
  </div>
</template>

<script setup lang="ts">
definePageMeta({
  layout: "os",
});

useSeoMeta({
  title: "Rayane Souza — Portfólio",
  description:
    "Portfólio interativo no estilo macOS. Desenvolvedora back-end com o CineRay, plataforma de ingressos de cinema feita para o Ticket Challenge.",
});

const isMobile = ref(false);

onMounted(() => {
  const media = window.matchMedia("(max-width: 767px)");
  const update = () => {
    isMobile.value = media.matches;
  };
  update();
  media.addEventListener("change", update);
  onUnmounted(() => media.removeEventListener("change", update));
});
</script>
