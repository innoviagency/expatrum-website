import { useLayoutEffect } from "react";
import { useLocation } from "@/lib/site-navigation";

const STAGGER_TARGETS = [
  "h1",
  "h2",
  ".grid > article",
  ".grid > a",
  ".grid > div.rounded-xl",
  ".grid > div.rounded-2xl",
  ".flex.flex-col > div.rounded-xl",
  ".flex.flex-col > div.rounded-2xl",
].join(", ");

export default function MotionOrchestrator() {
  const { pathname } = useLocation();

  useLayoutEffect(() => {
    const main = document.querySelector<HTMLElement>("main");
    if (!main) return;

    const sections = Array.from(main.querySelectorAll<HTMLElement>("section"));
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    sections.forEach((section) => {
      section.dataset.motionSection = "true";

      const staggerTargets = Array.from(
        section.querySelectorAll<HTMLElement>(STAGGER_TARGETS),
      ).slice(0, 16);

      staggerTargets.forEach((target, index) => {
        target.dataset.motionItem = "true";
        target.style.setProperty("--motion-delay", `${Math.min(index * 70, 560)}ms`);

        if (
          target.matches(
            ".grid > article, .grid > a, .grid > div.rounded-xl, .grid > div.rounded-2xl",
          )
        ) {
          target.dataset.motionCard = "true";
        }
      });
    });

    main.classList.add("exp-motion-ready");

    if (reducedMotion) {
      sections.forEach((section) => {
        section.dataset.motionVisible = "true";
      });
      return;
    }

    const reveal = (section: HTMLElement) => {
      section.dataset.motionVisible = "true";
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          reveal(entry.target as HTMLElement);
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.08 },
    );

    sections.forEach((section) => {
      const bounds = section.getBoundingClientRect();
      if (bounds.top < window.innerHeight * 0.88 && bounds.bottom > 0) {
        reveal(section);
      } else {
        observer.observe(section);
      }
    });

    return () => {
      observer.disconnect();
      main.classList.remove("exp-motion-ready");
      sections.forEach((section) => {
        delete section.dataset.motionSection;
        delete section.dataset.motionVisible;
        section.querySelectorAll<HTMLElement>("[data-motion-item]").forEach((target) => {
          delete target.dataset.motionItem;
          delete target.dataset.motionCard;
          target.style.removeProperty("--motion-delay");
        });
      });
    };
  }, [pathname]);

  return null;
}
