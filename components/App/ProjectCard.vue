<template>
  <NuxtLink
    class="flex items-end gap-4 group p-2 -m-2 rounded-lg"
    :class="project.featured ? 'ring-1 ring-cyan-400/40 bg-cyan-400/5 rounded-xl px-3 py-3' : ''"
    :to="project.url"
    target="_blank"
    external
  >
    <div class="max-w-sm">
      <p
        v-if="project.featured"
        class="mb-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-cyan-500"
      >
        Destaque
      </p>
      <h3 class="text-sm font-medium group-hover:text-primary-600">
        {{ project.name }}
      </h3>
      <p class="text-gray-400 text-sm">{{ project.description }}</p>
    </div>
    <div
      class="flex-1 border-b border-dashed border-gray-300 dark:border-gray-800 group-hover:border-gray-700"
    ></div>
<UAvatar
  :src="project.thumbnail"
  size="md"
  :alt="project.name"
/>


  </NuxtLink>
</template>

<script setup>
defineProps({
  project: {
    type: Object,
    required: true,
  },
});
</script>
