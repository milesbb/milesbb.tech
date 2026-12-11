import { useEffect, useEffectEvent } from "react";

/**
 * Calls `onChange` once on mount and then at most once per animation frame
 * while the window scrolls or resizes. The listener is passive, so it never
 * blocks scrolling.
 */
export function useWindowScroll(onChange: () => void): void {
  const notify = useEffectEvent(onChange);

  useEffect(() => {
    let frame = 0;
    const schedule = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        notify();
      });
    };

    notify();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);
}
