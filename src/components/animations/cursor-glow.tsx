"use client";

import { useEffect, useRef } from "react";

const TILT_CARDS = ".project-card, .service-card, .portrait-card";
const MAGNETS = ".button, .hero-github-shortcut";

/**
 * Pointer-driven depth for fine pointers: a soft glow, a spotlight and 3D tilt on cards, magnetic buttons
 * and a parallax tilt of the hero artwork. Everything is written as CSS variables (no React renders) and does
 * nothing on touch devices or when reduced motion is requested.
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
    let card: HTMLElement | null = null;
    let magnet: HTMLElement | null = null;
    let hero: HTMLElement | null = null;

    const clear = (element: HTMLElement | null, ...names: string[]) => {
      names.forEach((name) => element?.style.removeProperty(name));
    };
    const normalized = (rect: DOMRect) => [(x - rect.left) / rect.width - 0.5, (y - rect.top) / rect.height - 0.5];

    const paint = () => {
      frame = 0;
      glow.style.transform = `translate3d(${x - 260}px, ${y - 260}px, 0)`;
      glow.style.opacity = "1";
      const element = target instanceof Element ? target : null;

      // card spotlight + tilt
      const nextCard = element?.closest<HTMLElement>(TILT_CARDS) ?? null;
      if (nextCard !== card) clear(card, "--nx", "--ny");
      card = nextCard;
      if (card) {
        const rect = card.getBoundingClientRect();
        const [nx, ny] = normalized(rect);
        card.style.setProperty("--mx", `${x - rect.left}px`);
        card.style.setProperty("--my", `${y - rect.top}px`);
        card.style.setProperty("--nx", nx.toFixed(3));
        card.style.setProperty("--ny", ny.toFixed(3));
      }

      // magnetic buttons
      const nextMagnet = element?.closest<HTMLElement>(MAGNETS) ?? null;
      if (nextMagnet !== magnet) clear(magnet, "--bx", "--by");
      magnet = nextMagnet;
      if (magnet) {
        const [bx, by] = normalized(magnet.getBoundingClientRect());
        magnet.style.setProperty("--bx", bx.toFixed(3));
        magnet.style.setProperty("--by", by.toFixed(3));
      }

      // hero artwork parallax
      const nextHero = element?.closest<HTMLElement>(".hero") ?? null;
      if (nextHero !== hero) clear(hero, "--hx", "--hy");
      hero = nextHero;
      if (hero) {
        const [hx, hy] = normalized(hero.getBoundingClientRect());
        hero.style.setProperty("--hx", (hx * 2).toFixed(3));
        hero.style.setProperty("--hy", (hy * 2).toFixed(3));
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
      clear(card, "--nx", "--ny");
      clear(magnet, "--bx", "--by");
      clear(hero, "--hx", "--hy");
      card = magnet = hero = null;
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
