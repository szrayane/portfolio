<template>
  <div class="ios-app-frame">
    <header class="ios-nav">
      <button type="button" class="ios-nav-back" @click="$emit('close')">
        <Icon name="lucide:chevron-left" class="h-6 w-6" />
        Início
      </button>
      <p class="ios-nav-title">{{ title }}</p>
      <span class="ios-nav-spacer" />
    </header>
    <div class="ios-app-body">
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
