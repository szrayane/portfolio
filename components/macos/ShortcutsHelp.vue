<template>
  <Teleport to="body">
    <div
      v-if="shortcutsOpen"
      class="fixed inset-0 z-[95] flex items-center justify-center bg-black/40 px-4 backdrop-blur-sm"
      @click.self="closeShortcuts"
    >
      <div class="liquid-glass-heavy w-full max-w-md rounded-2xl p-5">
        <div class="mb-4 flex items-center justify-between">
          <p class="text-sm font-semibold text-white">Atalhos</p>
          <button type="button" class="text-white/40 hover:text-white" @click="closeShortcuts">
            ✕
          </button>
        </div>
        <ul class="space-y-2 text-sm text-white/75">
          <li class="flex justify-between">
            <span>Busca</span>
            <kbd class="rounded bg-white/10 px-2 py-0.5 text-[11px] text-white/60">Ctrl K</kbd>
          </li>
          <li class="flex justify-between">
            <span>Terminal</span>
            <kbd class="rounded bg-white/10 px-2 py-0.5 text-[11px] text-white/60">`</kbd>
          </li>
          <li class="flex justify-between">
            <span>Nova nota</span>
            <kbd class="rounded bg-white/10 px-2 py-0.5 text-[11px] text-white/60">N</kbd>
          </li>
          <li class="flex justify-between">
            <span>Assistente</span>
            <kbd class="rounded bg-white/10 px-2 py-0.5 text-[11px] text-white/60">A</kbd>
          </li>
          <li class="flex justify-between">
            <span>E-mail</span>
            <kbd class="rounded bg-white/10 px-2 py-0.5 text-[11px] text-white/60">M</kbd>
          </li>
          <li class="flex justify-between">
            <span>Esta ajuda</span>
            <kbd class="rounded bg-white/10 px-2 py-0.5 text-[11px] text-white/60">?</kbd>
          </li>
        </ul>
      </div>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
const { shortcutsOpen, closeShortcuts } = useDesktopUi();
</script>
