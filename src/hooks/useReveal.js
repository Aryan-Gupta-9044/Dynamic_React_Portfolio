import { useEffect, useRef, useState } from "react";

// Reveals content on scroll-into-view via IntersectionObserver. Also
// includes a safety-net timeout that force-reveals content regardless —
// on some mobile browsers, dynamic viewport-height changes (address bar
// show/hide) can invalidate an IntersectionObserver's cached root bounds
// and cause it to never fire, which would otherwise leave a whole section
// permanently stuck at opacity:0 while still occupying its layout space
// (looks like the section vanished, when it's actually just invisible).
// Content must never depend on JS succeeding to become visible.
export function useReveal(threshold = 0.1) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    // Already on-screen at mount (e.g. deep link, fast scroll) — show
    // immediately rather than waiting on the observer's first callback.
    const rect = node.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold, rootMargin: "0px 0px -5% 0px" }
    );
    observer.observe(node);

    const fallback = setTimeout(() => setVisible(true), 2500);

    return () => {
      observer.disconnect();
      clearTimeout(fallback);
    };
  }, [threshold]);

  return [ref, visible];
}
