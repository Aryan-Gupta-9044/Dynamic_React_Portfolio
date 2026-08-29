import { useRef } from "react";

// Attach the returned handlers to any element with the `.spotlight` class
// (see layout.css) to get a subtle cursor-following glow. Pure CSS-variable
// writes on pointer move — no re-render, so it stays cheap even with many
// cards on screen. No-ops harmlessly on touch devices (no pointermove there).
export function useSpotlight() {
  const ref = useRef(null);

  const onPointerMove = (e) => {
    const node = ref.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    node.style.setProperty("--spot-x", `${e.clientX - rect.left}px`);
    node.style.setProperty("--spot-y", `${e.clientY - rect.top}px`);
  };

  const onPointerLeave = () => {
    ref.current?.style.setProperty("--spot-o", "0");
  };
  const onPointerEnter = () => {
    ref.current?.style.setProperty("--spot-o", "1");
  };

  return { ref, onPointerMove, onPointerEnter, onPointerLeave };
}
