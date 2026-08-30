<template>
  <span class="ios-app-icon" :class="`ios-app-icon--${name}`" aria-hidden="true">
    <span v-if="name === 'portfolio'" class="ios-art">
      <span class="ios-folder-tab" />
      <span class="ios-folder-body" />
    </span>

    <span v-else-if="name === 'aurora'" class="ios-art">
      <span class="ios-aurora-star">★</span>
    </span>

    <span v-else-if="name === 'cineray'" class="ios-art">
      <span class="ios-ticket">
        <span class="ios-ticket-notch ios-ticket-notch--l" />
        <span class="ios-ticket-notch ios-ticket-notch--r" />
        <span class="ios-ticket-star">★</span>
      </span>
    </span>

    <span v-else-if="name === 'chat'" class="ios-art">
      <span class="ios-bubble ios-bubble--back" />
      <span class="ios-bubble ios-bubble--front" />
    </span>

    <span v-else-if="name === 'resume'" class="ios-art">
      <span class="ios-page">
        <span class="ios-page-fold" />
        <span class="ios-page-line" />
        <span class="ios-page-line ios-page-line--short" />
        <span class="ios-page-line" />
      </span>
    </span>

    <span v-else-if="name === 'terminal'" class="ios-art ios-term">
      <span class="ios-term-dots">
        <i /><i /><i />
      </span>
      <span class="ios-term-prompt">❯_</span>
    </span>

    <span v-else-if="name === 'notes'" class="ios-art ios-notes">
      <span class="ios-notes-bar" />
      <span class="ios-notes-line" />
      <span class="ios-notes-line" />
      <span class="ios-notes-line ios-notes-line--short" />
    </span>

    <span v-else-if="name === 'github'" class="ios-art">
      <Icon name="mdi:github" class="h-8 w-8 text-white" />
    </span>

    <span v-else-if="name === 'linkedin'" class="ios-art">
      <span class="ios-in">in</span>
    </span>

    <span v-else-if="name === 'mail'" class="ios-art">
      <span class="ios-mail-stamp" />
    </span>
  </span>
</template>

<script setup lang="ts">
defineProps<{
  name: "portfolio" | "aurora" | "cineray" | "chat" | "resume" | "terminal" | "notes" | "github" | "linkedin" | "mail";
}>();
</script>
