<template>
  <div class="flex items-center justify-between px-7 pt-3 text-[15px] font-semibold text-white">
    <time class="min-w-[42px]">{{ clock }}</time>
    <div class="h-[22px] w-[96px] rounded-full bg-black/55" />
    <div class="flex min-w-[42px] items-center justify-end gap-1">
      <Icon name="lucide:signal" class="h-3.5 w-3.5" />
      <Icon name="lucide:wifi" class="h-3.5 w-3.5" />
      <span class="relative h-2.5 w-5 rounded-[3px] border border-white/90">
        <span class="absolute inset-0.5 rounded-[1px] bg-white" />
      </span>
    </div>
  </div>
</template>

<script setup lang="ts">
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
