import { useEffect, useRef, useState, type ReactNode } from "react";

import { useInView } from "../hooks/useInView";

interface AnimateOnScrollProps {
  /** animate.css class to play, e.g. "animate__fadeInLeftBig". */
  animation: string;
  /** Show the content before the animation first plays. */
  initiallyVisible?: boolean;
  /** Milliseconds to wait after the element scrolls into view. */
  delay?: number;
  /** Animation length in seconds. */
  duration?: number;
  /** How far (px) inside the viewport edge the element must be before it plays. */
  offset?: number;
  children: ReactNode;
}

type Phase = "idle" | "playing" | "done";

/**
 * Plays an animate.css animation each time its content scrolls into view and
 * resets once the content has fully left the screen, so it replays on return.
 */
export default function AnimateOnScroll({
  animation,
  initiallyVisible = false,
  delay = 0,
  duration = 1,
  offset = 150,
  children,
}: AnimateOnScrollProps) {
  const ref = useRef<HTMLDivElement>(null);
  const onScreen = useInView(ref);
  const inTriggerZone = useInView(ref, { rootMargin: `-${offset}px 0px` });
  const [phase, setPhase] = useState<Phase>("idle");

  useEffect(() => {
    if (phase === "idle" && inTriggerZone) {
      const timer = setTimeout(() => setPhase("playing"), delay);
      return () => clearTimeout(timer);
    }
    if (phase === "playing") {
      const timer = setTimeout(() => setPhase("done"), duration * 1000);
      return () => clearTimeout(timer);
    }
    if (phase === "done" && !onScreen) {
      const timer = setTimeout(() => setPhase("idle"), 0);
      return () => clearTimeout(timer);
    }
  }, [phase, inTriggerZone, onScreen, delay, duration]);

  const opacity = phase === "playing" ? undefined : phase === "done" || initiallyVisible ? 1 : 0;

  return (
    <div
      ref={ref}
      className={phase === "playing" ? `animate__animated ${animation}` : "animate__animated"}
      style={{ animationDuration: `${duration}s`, opacity }}
    >
      {children}
    </div>
  );
}
