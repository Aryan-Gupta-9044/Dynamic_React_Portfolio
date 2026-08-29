import { useEffect } from "react";

// Sets --cursor-x/--cursor-y on :root as the pointer moves, so the fixed
// SiteBackground layer (and anything else) can react to it with pure CSS.
// Skipped entirely on coarse-pointer (touch) devices and reduced-motion.
export default function CursorGlow() {
  useEffect(() => {
    const isTouch = window.matchMedia("(pointer: coarse)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (isTouch || reduced) return;

    const root = document.documentElement;
    let raf = null;
    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;

    const apply = () => {
      root.style.setProperty("--cursor-x", `${x}px`);
      root.style.setProperty("--cursor-y", `${y}px`);
      raf = null;
    };

    const onMove = (e) => {
      x = e.clientX;
      y = e.clientY;
      if (!raf) raf = requestAnimationFrame(apply);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return null;
}
