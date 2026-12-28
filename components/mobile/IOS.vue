<template>
  <div class="os-root ios-phone relative h-dvh w-screen overflow-hidden">
    <MacosWallpaper />

    <div
      v-show="bootDone"
      class="ios-home-layer"
      :class="{ 'ios-home-recede': !!open }"
    >
      <MobileIOSHome @launch="open = $event" />
    </div>

    <Transition name="ios-app">
      <MobileIOSAppFrame
        v-if="open"
        :title="titles[open]"
        @close="open = null"
      >
        <div v-if="open === 'aurora'" class="h-full min-h-0 overflow-hidden">
          <MobileAuroraPanel />
        </div>
        <div v-else-if="open === 'resume'" class="flex h-full min-h-0 flex-col overflow-hidden px-3 pb-8 pt-3">
          <MobileResumePanel />
        </div>
        <div v-else class="h-full overflow-y-auto px-5 pb-10 pt-4">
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
          <MobileCinerayPanel v-else-if="open === 'cineray'" />
          <MobileTerminalPanel v-else-if="open === 'terminal'" />
          <MobileNotesPanel v-else-if="open === 'notes'" />
          <div v-else-if="open === 'chat'" class="h-full min-h-[420px] overflow-hidden rounded-[22px]">
            <ChatChatPanel />
          </div>
          <MobileMailPanel v-else-if="open === 'mail'" />
        </div>
      </MobileIOSAppFrame>
    </Transition>

    <MobileIOSStatusBar :locked="!bootDone" />
    <MobileIOSLockScreen />

    <button
      type="button"
      class="ios-home-indicator"
      :aria-label="open ? 'Voltar ao início' : 'Início'"
      @click="goHome"
    />
  </div>
</template>

<script setup lang="ts">
type MobileAppId = "portfolio" | "aurora" | "cineray" | "terminal" | "notes" | "chat" | "resume" | "mail";

const { bootDone, finishBoot } = useDesktopUi();
const open = ref<MobileAppId | null>(null);

const goHome = () => {
  if (!bootDone.value) {
    finishBoot();
    return;
  }
  open.value = null;
};

const titles: Record<MobileAppId, string> = {
  portfolio: "Arquivos",
  aurora: "Aurora World",
  cineray: "CineRay",
  terminal: "Terminal",
  notes: "Notas",
  chat: "Mensagens",
  resume: "Currículo",
  mail: "Mail",
};
</script>
