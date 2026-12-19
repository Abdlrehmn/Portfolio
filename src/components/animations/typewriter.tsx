"use client";

import { useEffect, useState } from "react";

interface TypewriterProps {
  phrases: readonly string[];
  className?: string;
}

/**
 * Types and deletes rotating phrases. The first phrase is rendered on the server
 * and stays static when reduced motion is requested, so content is always visible.
 */
export function Typewriter({ phrases, className }: TypewriterProps) {
  const [text, setText] = useState(phrases[0] ?? "");

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || phrases.length < 2) return;

    let index = 0;
    let length = phrases[0].length;
    let deleting = true;
    let timer = 0;

    const tick = () => {
      const phrase = phrases[index];
      length += deleting ? -1 : 1;
      setText(phrase.slice(0, length));

      let delay = deleting ? 38 : 72;
      if (!deleting && length === phrase.length) {
        deleting = true;
        delay = 1700;
      } else if (deleting && length === 0) {
        deleting = false;
        index = (index + 1) % phrases.length;
        delay = 320;
      }
      timer = window.setTimeout(tick, delay);
    };

    timer = window.setTimeout(tick, 1900);
    return () => window.clearTimeout(timer);
  }, [phrases]);

  return (
    <span className={className}>
      <span aria-hidden="true">{text}</span>
      <span className="sr-only">{phrases.join(", ")}</span>
      <span className="typewriter-caret" aria-hidden="true" />
    </span>
  );
}
