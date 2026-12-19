"use client";

import { useEffect, useRef } from "react";

/**
 * Decorative pointer-following glow plus a spotlight effect on cards.
 * Does nothing on touch devices or when reduced motion is requested.
 */
export function CursorGlow() {
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const glow = glowRef.current;
    if (!finePointer || reduceMotion || !glow) return;

    let frame = 0;
    let x = 0;
    let y = 0;
    let target: EventTarget | null = null;

    const paint = () => {
      frame = 0;
      glow.style.transform = `translate3d(${x - 260}px, ${y - 260}px, 0)`;
      glow.style.opacity = "1";

      if (target instanceof Element) {
        const card = target.closest<HTMLElement>(".project-card, .service-card, .contact-card");
        if (card) {
          const rect = card.getBoundingClientRect();
          card.style.setProperty("--mx", `${x - rect.left}px`);
          card.style.setProperty("--my", `${y - rect.top}px`);
        }
      }
    };

    const onMove = (event: PointerEvent) => {
      x = event.clientX;
      y = event.clientY;
      target = event.target;
      if (!frame) frame = window.requestAnimationFrame(paint);
    };
    const onLeave = () => {
      glow.style.opacity = "0";
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return <div ref={glowRef} className="cursor-glow" aria-hidden="true" />;
}
