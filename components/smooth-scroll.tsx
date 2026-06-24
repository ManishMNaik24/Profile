"use client";

import Lenis from "lenis";
import { useEffect } from "react";

declare global {
  interface Window {
    portfolioLenis?: Lenis;
  }
}

export function SmoothScroll() {
  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (reduceMotion.matches) {
      return;
    }

    const lenis = new Lenis({
      duration: 2.2,
      easing: (t) => 1 - Math.pow(1 - t, 5),
      lerp: 0.045,
      smoothWheel: true,
      syncTouch: true,
      wheelMultiplier: 0.52,
      touchMultiplier: 0.8,
      infinite: false,
    });

    window.portfolioLenis = lenis;

    let frame = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    };

    frame = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(frame);
      window.portfolioLenis = undefined;
      lenis.destroy();
    };
  }, []);

  return null;
}
