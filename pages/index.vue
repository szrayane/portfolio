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
    "Portfólio interativo no estilo macOS. Destaque: Aurora World, platformer 2D original. Também o CineRay, plataforma de ingressos de cinema.",
});

const mobileQuery = "(max-width: 767px), (hover: none) and (pointer: coarse)";
const isMobile = ref(import.meta.client ? window.matchMedia(mobileQuery).matches : false);

onMounted(() => {
  const media = window.matchMedia(mobileQuery);
  const update = () => {
    isMobile.value = media.matches;
  };
  update();
  media.addEventListener("change", update);
  onUnmounted(() => media.removeEventListener("change", update));
});
</script>
