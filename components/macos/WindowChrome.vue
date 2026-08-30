<template>
  <div
    class="os-chrome liquid-glass flex h-full w-full flex-col overflow-hidden rounded-[10px]"
    :class="chromeClass"
    :style="style"
    @pointerdown="onFocus"
  >
    <header
      class="flex h-[28px] shrink-0 cursor-grab items-center px-3 active:cursor-grabbing"
      @pointerdown="onPointerDown"
      @pointermove="onPointerMove"
      @pointerup="onPointerUp"
    >
      <div class="flex w-14 items-center gap-[8px]">
        <button
          type="button"
          class="os-traffic os-traffic-close"
          aria-label="Fechar"
          @pointerdown.stop
          @click="onClose"
        >
          <span class="os-traffic-glyph">×</span>
        </button>
        <button
          type="button"
          class="os-traffic os-traffic-min"
          aria-label="Minimizar"
          @pointerdown.stop
          @click="onMinimize"
        >
          <span class="os-traffic-glyph">−</span>
        </button>
        <button
          type="button"
          class="os-traffic os-traffic-max"
          aria-label="Maximizar"
          @pointerdown.stop
          @click="onMaximize"
        >
          <span class="os-traffic-glyph">+</span>
        </button>
      </div>
      <div class="min-w-0 flex-1 text-center text-[13px] font-medium tracking-tight text-white/70">
        <slot name="title">{{ title }}</slot>
      </div>
      <div class="w-14" />
    </header>
    <div class="flex min-h-0 flex-1">
      <slot name="sidebar" />
      <div class="min-w-0 flex-1 overflow-hidden">
        <slot />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  title?: string;
  chromeClass?: string;
  style?: Record<string, string>;
  onClose?: () => void;
  onMinimize?: () => void;
  onMaximize?: () => void;
  onFocus?: () => void;
  onPointerDown?: (event: PointerEvent) => void;
  onPointerMove?: (event: PointerEvent) => void;
  onPointerUp?: (event: PointerEvent) => void;
}>();
</script>
