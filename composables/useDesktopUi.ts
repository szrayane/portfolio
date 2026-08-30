const spotlightOpen = ref(false);
const shortcutsOpen = ref(false);
const bootDone = ref(false);
const bouncingId = ref<string | null>(null);

export function useDesktopUi() {
  const openSpotlight = () => {
    shortcutsOpen.value = false;
    spotlightOpen.value = true;
  };

  const closeSpotlight = () => {
    spotlightOpen.value = false;
  };

  const toggleSpotlight = () => {
    spotlightOpen.value = !spotlightOpen.value;
    if (spotlightOpen.value) shortcutsOpen.value = false;
  };

  const openShortcuts = () => {
    spotlightOpen.value = false;
    shortcutsOpen.value = true;
  };

  const closeShortcuts = () => {
    shortcutsOpen.value = false;
  };

  const toggleShortcuts = () => {
    shortcutsOpen.value = !shortcutsOpen.value;
    if (shortcutsOpen.value) spotlightOpen.value = false;
  };

  const finishBoot = () => {
    bootDone.value = true;
  };

  const bounceDock = (id: string) => {
    bouncingId.value = id;
    window.setTimeout(() => {
      if (bouncingId.value === id) bouncingId.value = null;
    }, 620);
  };

  return {
    spotlightOpen,
    shortcutsOpen,
    bootDone,
    bouncingId,
    bounceDock,
    openSpotlight,
    closeSpotlight,
    toggleSpotlight,
    openShortcuts,
    closeShortcuts,
    toggleShortcuts,
    finishBoot,
  };
}
