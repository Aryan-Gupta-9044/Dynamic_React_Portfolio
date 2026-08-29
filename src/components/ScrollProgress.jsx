import { useEffect, useRef } from "react";

// Writes directly to the DOM (no React state / re-render) on scroll, guarded
// by requestAnimationFrame so it never runs more than once per frame.
export default function ScrollProgress() {
  const barRef = useRef(null);
  const raf = useRef(null);

  useEffect(() => {
    const update = () => {
      const height = document.documentElement.scrollHeight - window.innerHeight;
      const pct = height > 0 ? (window.scrollY / height) * 100 : 0;
      if (barRef.current) barRef.current.style.width = `${pct}%`;
      raf.current = null;
    };

    const onScroll = () => {
      if (raf.current === null) raf.current = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf.current) cancelAnimationFrame(raf.current);
    };
  }, []);

  return (
    <div className="scroll-progress" aria-hidden="true">
      <div ref={barRef} className="scroll-progress__bar" />
    </div>
  );
}
