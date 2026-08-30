<template>
  <MacosWindowChrome
    title="Rayane Souza — Portfólio"
    :on-close="() => close('finder')"
    :on-minimize="() => minimize('finder')"
    :on-maximize="() => maximize('finder')"
    :on-focus="() => focus('finder')"
    :on-pointer-down="onPointerDown"
    :on-pointer-move="onPointerMove"
    :on-pointer-up="onPointerUp"
  >
    <template #sidebar>
      <MacosFinderSidebar :active-section="activeSection" @navigate="handleNavigate" />
    </template>
    <div ref="contentRef" class="h-full overflow-y-auto px-6 py-8 md:px-10">
      <div class="mx-auto flex max-w-3xl flex-col gap-20">
        <MacosSectionsFinderHero
          @open-aurora="open('aurora')"
          @open-cineray="open('cineray')"
          @open-chat="open('chat')"
        />
        <MacosSectionsFinderHighlights />
        <MacosSectionsFinderAbout />
        <MacosSectionsFinderExperience />
        <MacosSectionsFinderEducation />
        <MacosSectionsFinderProjects @open-window="open" />
        <MacosSectionsFinderContact />
      </div>
    </div>
  </MacosWindowChrome>
</template>

<script setup lang="ts">
const { windows, close, minimize, maximize, focus, open, move } = useWindows();

const contentRef = ref<HTMLElement | null>(null);
const activeSection = ref("hero");
const sectionIds = ["hero", "highlights", "about", "experience", "education", "projects", "contact"];

const drag = useWindowDrag(
  () => windows.finder.position,
  (position) => move("finder", position),
  () => focus("finder")
);

const { onPointerDown, onPointerMove, onPointerUp } = drag;

const handleNavigate = (id: string) => {
  const el = document.getElementById(`finder-${id}`);
  el?.scrollIntoView({ behavior: "smooth", block: "start" });
};

onMounted(() => {
  const container = contentRef.value;
  if (!container) return;

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          activeSection.value = entry.target.id.replace("finder-", "");
        }
      }
    },
    {
      root: container,
      rootMargin: "-20% 0px -60% 0px",
      threshold: 0,
    }
  );

  sectionIds.forEach((id) => {
    const el = document.getElementById(`finder-${id}`);
    if (el) observer.observe(el);
  });

  onUnmounted(() => observer.disconnect());
});
</script>
