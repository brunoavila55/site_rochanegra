import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

export function startScroll() {
  gsap.registerPlugin(ScrollTrigger);
  const media = gsap.matchMedia();
  media.add(
    {
      motion: "(prefers-reduced-motion:no-preference)",
      desktop: "(min-width: 961px) and (pointer:fine)",
    },
    (ctx) => {
      if (!ctx.conditions?.motion) return;
      const desktop = ctx.conditions.desktop;
      const smooth = desktop
        ? new Lenis({
            anchors: false,
            autoRaf: true,
            lerp: 0.115,
            allowNestedScroll: true,
          })
        : null;
      smooth?.on("scroll", ScrollTrigger.update);
      // Intercept local anchors so native fragment jumps never race the animated scroll.
      function navigate(e: MouseEvent) {
        if (
          !smooth ||
          e.defaultPrevented ||
          e.button !== 0 ||
          e.altKey ||
          e.metaKey ||
          e.ctrlKey ||
          e.shiftKey ||
          !(e.target instanceof Element)
        )
          return;
        const link = e.target.closest<HTMLAnchorElement>('a[href^="#"]');
        if (!link || !link.hash) return;
        const target = document.getElementById(link.hash.slice(1));
        if (!target) return;
        e.preventDefault();
        if (location.hash !== link.hash) history.pushState(null, "", link.hash);
        // Native focus scrolling can move the page before Lenis processes the next frame.
        const top = target.getBoundingClientRect().top + window.scrollY;
        const margin =
          parseFloat(getComputedStyle(target).scrollMarginTop) || 0;
        smooth.scrollTo(top - margin, {
          duration: 1.05,
          onComplete: () => {
            target.tabIndex = -1;
            target.focus({ preventScroll: true });
          },
        });
      }
      document.addEventListener("click", navigate);
      const hero = document.querySelector<HTMLElement>(".hero")!;
      function pan(e: PointerEvent) {
        hero.style.setProperty(
          "--pan",
          (e.clientX / innerWidth - 0.5) * 1.12 + "%",
        );
        hero.style.setProperty(
          "--tilt",
          (e.clientY / innerHeight - 0.5) * 1.12 + "%",
        );
      }
      if (desktop) {
        hero.addEventListener("pointermove", pan);
        for (const [target, yPercent] of [
          [".camera", 21],
          [".dust", 32],
          [".hero-copy", 8],
        ] as const) {
          gsap.to(target, {
            yPercent,
            ease: "none",
            scrollTrigger: {
              trigger: hero,
              start: "top top",
              end: "bottom top",
              scrub: true,
            },
          });
        }
        gsap.to(".library img", {
          yPercent: 12,
          ease: "none",
          scrollTrigger: {
            trigger: ".library",
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });
      }
      document.querySelectorAll("[data-reveal]").forEach((group) => {
        gsap.from(group.children, {
          opacity: 0,
          y: desktop ? 24 : 10,
          duration: 0.76,
          stagger: 0.095,
          ease: "power2.out",
          scrollTrigger: { trigger: group, start: "top 95%", once: true },
        });
      });
      document.querySelectorAll("[data-mask]").forEach((img) => {
        gsap.from(img, {
          clipPath: "inset(0 0 100% 0)",
          duration: 1.15,
          ease: "power3.out",
          scrollTrigger: { trigger: img, start: "top 92%", once: true },
        });
      });
      return () => {
        document.removeEventListener("click", navigate);
        smooth?.destroy();
        hero.removeEventListener("pointermove", pan);
      };
    },
  );
  return () => media.revert();
}
