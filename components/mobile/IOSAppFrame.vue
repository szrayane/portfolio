<template>
  <div class="absolute inset-0 z-20 flex flex-col bg-[#0a0a0f]/95 app-frame-enter">
    <div class="flex items-center justify-between px-4 pb-2 pt-2">
      <button
        type="button"
        class="flex items-center gap-1 text-sm text-cyan-300"
        @click="$emit('close')"
      >
        <Icon name="lucide:chevron-left" class="h-5 w-5" />
        Início
      </button>
      <p class="text-sm font-medium text-white">{{ title }}</p>
      <span class="w-12" />
    </div>
    <div class="min-h-0 flex-1 overflow-hidden">
      <slot />
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  title: string;
}>();

defineEmits<{
  close: [];
}>();
</script>
