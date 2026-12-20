"use client";
import { useEffect } from "react";
export function Scroll() {
  useEffect(() => {
    const desktop = matchMedia(
      "(min-width: 961px) and (pointer:fine) and (prefers-reduced-motion:no-preference)",
    );
    let cleanup: (() => void) | undefined;
    function configure() {
      cleanup?.();
      if (desktop.matches) {
        let cancelled = false;
        let stop: (() => void) | undefined;
        import("./desktop").then(({ startScroll }) => {
          if (!cancelled) stop = startScroll();
        });
        cleanup = () => {
          cancelled = true;
          stop?.();
        };
      } else {
        const observer = new IntersectionObserver((entries) =>
          entries.forEach(({ target, isIntersecting }) => {
            if (!isIntersecting) return;
            target.classList.add("entered");
            observer.unobserve(target);
          }),
        );
        document
          .querySelectorAll("[data-reveal],[data-mask]")
          .forEach((el) => observer.observe(el));
        cleanup = () => observer.disconnect();
      }
    }
    configure();
    desktop.addEventListener("change", configure);
    return () => {
      cleanup?.();
      desktop.removeEventListener("change", configure);
    };
  }, []);
  return null;
}
