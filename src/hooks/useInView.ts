import { useEffect, useState, type RefObject } from "react";

/**
 * Tracks whether an element intersects the viewport, optionally shrunk or
 * grown by `rootMargin` (same syntax as CSS margin, e.g. "-150px 0px").
 * With `once`, the result latches to true the first time the element is seen.
 */
export function useInView(
  ref: RefObject<Element | null>,
  { rootMargin = "0px", once = false }: { rootMargin?: string; once?: boolean } = {},
): boolean {
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        const latest = entries.at(-1);
        if (!latest) return;
        setInView(latest.isIntersecting);
        if (once && latest.isIntersecting) observer.disconnect();
      },
      { rootMargin },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [ref, rootMargin, once]);

  return inView;
}
