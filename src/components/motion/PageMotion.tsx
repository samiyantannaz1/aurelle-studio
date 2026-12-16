
"use client";

import { useEffect } from "react";
import Lenis from "lenis";

export default function PageMotion() {
  useEffect(() => {
    const mediaQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    if (mediaQuery.matches) return;

    const lenis = new Lenis({
      autoRaf: true,
      smoothWheel: true,
      syncTouch: false,
    });

    document.documentElement.classList.add("js-motion");

    const revealElements = document.querySelectorAll<HTMLElement>(
      "[data-reveal]"
    );

    if (!("IntersectionObserver" in window)) {
      document.documentElement.classList.remove("js-motion");

      return () => {
        lenis.destroy();
      };
    }

    const observer = new IntersectionObserver(
      (entries, currentObserver) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const element = entry.target as HTMLElement;

            element.classList.add("is-revealed");
            currentObserver.unobserve(element);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -40px 0px",
      }
    );

    revealElements.forEach((element) => {
      observer.observe(element);
    });

    return () => {
      observer.disconnect();
      lenis.destroy();
      document.documentElement.classList.remove("js-motion");
    };
  }, []);

  return null;
}
