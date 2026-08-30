<template>
  <main class="min-h-screen">
    <AppHeader class="mb-12" title="Projetos" :description="description" />
    <div class="space-y-4">
      <AppProjectCard
        v-for="(project, id) in projects"
        :key="id"
        :project="project"
      />
    </div>
  </main>
</template>

<script setup>
const description =
  "Ao longo dos anos fiz vários projetos, e estes são os que mais tenho orgulho. Muitos são de código aberto: se algo te interessar, veja o código e contribua se tiver ideias.";
useSeoMeta({
  title: "Projetos | Rayane Souza",
  description,
});

const { data: projects } = await useAsyncData("projects-all", () =>
  queryContent("/projects").find()
);
</script>
