<template>
  <div class="ios-status" :class="{ 'ios-status--locked': locked }">
    <time class="ios-status-clock">{{ clock }}</time>
    <div class="ios-island" aria-hidden="true" />
    <div class="ios-status-right">
      <span class="ios-bars" aria-hidden="true">
        <i /><i /><i /><i />
      </span>
      <Icon name="lucide:wifi" class="h-3.5 w-3.5" />
      <span class="ios-battery" aria-hidden="true">
        <span class="ios-battery-level" />
        <span class="ios-battery-tip" />
      </span>
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  locked?: boolean;
}>();

const clock = ref("");

onMounted(() => {
  const update = () => {
    clock.value = new Intl.DateTimeFormat("pt-BR", {
      hour: "numeric",
      minute: "2-digit",
      hour12: false,
    }).format(new Date());
  };
  update();
  const id = setInterval(update, 30000);
  onUnmounted(() => clearInterval(id));
});
</script>
