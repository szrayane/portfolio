<template>
  <div class="os-root relative h-dvh w-screen overflow-hidden">
    <MacosWallpaper />
    <MacosStickyNotesLayer />
    <MacosLoginSplash />
    <div class="relative z-10 flex h-full flex-col pt-safe">
      <MobileIOSStatusBar />
      <div class="relative min-h-0 flex-1">
        <MobileIOSHome @launch="open = $event" />
        <Transition name="ios-app">
          <MobileIOSAppFrame
            v-if="open"
            :title="titles[open]"
            @close="open = null"
          >
            <div class="h-full overflow-y-auto px-5 py-4">
              <MacosSectionsFinderHero
                v-if="open === 'portfolio'"
                @open-aurora="open = 'aurora'"
                @open-cineray="open = 'cineray'"
                @open-chat="open = 'chat'"
              />
              <div v-if="open === 'portfolio'" class="mt-12 space-y-16 pb-16">
                <MacosSectionsFinderHighlights />
                <MacosSectionsFinderAbout />
                <MacosSectionsFinderExperience />
                <MacosSectionsFinderEducation />
                <MacosSectionsFinderProjects @open-window="open = $event" />
                <MacosSectionsFinderContact />
              </div>
              <MobileAuroraPanel v-else-if="open === 'aurora'" />
              <MobileCinerayPanel v-else-if="open === 'cineray'" />
              <MobileTerminalPanel v-else-if="open === 'terminal'" />
              <MobileNotesPanel v-else-if="open === 'notes'" />
              <div v-else-if="open === 'chat'" class="h-full min-h-[420px] overflow-hidden rounded-2xl">
                <ChatChatPanel />
              </div>
              <MobileResumePanel v-else-if="open === 'resume'" />
              <MobileMailPanel v-else-if="open === 'mail'" />
            </div>
          </MobileIOSAppFrame>
        </Transition>
      </div>
      <div class="flex justify-center pb-2 pb-safe">
        <div class="mb-1 h-1.5 w-28 rounded-full bg-white/40" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
type MobileAppId = "portfolio" | "aurora" | "cineray" | "terminal" | "notes" | "chat" | "resume" | "mail";

const open = ref<MobileAppId | null>(null);

const titles: Record<MobileAppId, string> = {
  portfolio: "Portfólio",
  aurora: "Aurora World",
  cineray: "CineRay",
  terminal: "Terminal",
  notes: "Notas",
  chat: "Assistente",
  resume: "Currículo",
  mail: "E-mail",
};
</script>
