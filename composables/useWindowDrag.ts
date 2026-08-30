export function useWindowDrag(
  getPosition: () => { x: number; y: number },
  onMove: (position: { x: number; y: number }) => void,
  onStart?: () => void
) {
  const dragging = ref(false);
  const offset = { x: 0, y: 0 };

  const onPointerDown = (event: PointerEvent) => {
    const target = event.target as HTMLElement;
    if (target.closest("button, a, input, textarea, select")) return;
    dragging.value = true;
    offset.x = event.clientX - getPosition().x;
    offset.y = event.clientY - getPosition().y;
    onStart?.();
    (event.currentTarget as HTMLElement).setPointerCapture?.(event.pointerId);
  };

  const onPointerMove = (event: PointerEvent) => {
    if (!dragging.value) return;
    onMove({
      x: event.clientX - offset.x,
      y: Math.max(28, event.clientY - offset.y),
    });
  };

  const onPointerUp = () => {
    dragging.value = false;
  };

  return {
    dragging,
    onPointerDown,
    onPointerMove,
    onPointerUp,
  };
}
