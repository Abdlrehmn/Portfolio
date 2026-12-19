"use client";

import { memo, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import type { CSSProperties, PointerEvent as ReactPointerEvent } from "react";
import { skills } from "@/data";
import { verifiedSkillLogos, type SkillLogo } from "@/data/skill-logos";

type Variant = "wall" | "strip";

interface VariantConfig {
  rows: number;
  minTilesPerGroup: number; // a group must be wider than the viewport for the loop to be seamless
  secondsPerTile: number[]; // per row; keeps the speed constant whatever the tile count
}

const config: Record<Variant, VariantConfig> = {
  wall: { rows: 3, minTilesPerGroup: 28, secondsPerTile: [2.7, 3.1, 2.9] },
  strip: { rows: 1, minTilesPerGroup: 36, secondsPerTile: [2] },
};

// Only logos whose skill is listed in src/data/skills.ts are shown.
const listedSkills = new Set(skills.flatMap((group) => group.items.map((item) => item.name)));
const visibleLogos = verifiedSkillLogos.filter((logo) => listedSkills.has(logo.skill));

// Bright brand colours (yellow, light blue) need a faint outline to stay visible on light bubbles.
function isPale(hex: string): boolean {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b > 0.5;
}

function splitIntoRows(logos: SkillLogo[], rowCount: number): SkillLogo[][] {
  const size = Math.ceil(logos.length / rowCount);
  return Array.from({ length: rowCount }, (_, row) => logos.slice(row * size, (row + 1) * size)).filter(
    (row) => row.length > 0,
  );
}

interface BubbleProps {
  logo: SkillLogo;
  id: string;
  row: number;
  selected: boolean;
  focusable: boolean; // only one copy of each logo is a tab stop
  onToggle: (id: string, row: number) => void;
}

const Bubble = memo(function Bubble({ logo, id, row, selected, focusable, onToggle }: BubbleProps) {
  const ink = logo.dark ? "var(--bubble-ink)" : logo.hex;

  return (
    <li className="bubble-item">
      <button
        type="button"
        className="bubble-btn"
        data-id={id}
        data-selected={selected ? "true" : undefined}
        data-pale={isPale(logo.hex) ? "" : undefined}
        aria-label={focusable ? logo.name : undefined}
        aria-pressed={focusable ? selected : undefined}
        aria-hidden={focusable ? undefined : true}
        tabIndex={focusable ? 0 : -1}
        onClick={() => onToggle(id, row)}
      >
        <span className="bubble-orb" aria-hidden="true" />
        <svg className="bubble-logo" viewBox="0 0 24 24" fill={ink} role="presentation" focusable="false">
          <path d={logo.path} />
        </svg>
        <span className="bubble-label" aria-hidden="true">
          {logo.name}
        </span>
      </button>
    </li>
  );
});

export function TechnologyBubbles({ variant, decorative = false }: { variant: Variant; decorative?: boolean }) {
  const { rows, minTilesPerGroup, secondsPerTile } = config[variant];
  const rowLogos = useMemo(() => splitIntoRows(visibleLogos, rows), [rows]);
  const [selected, setSelected] = useState<{ id: string; row: number } | null>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const tiltRef = useRef<HTMLElement | null>(null);

  const onToggle = useCallback((id: string, row: number) => {
    setSelected((current) => (current?.id === id ? null : { id, row }));
  }, []);

  // Click outside or Escape dismisses the open name.
  useEffect(() => {
    if (!selected) return;
    const onPointerDown = (event: PointerEvent) => {
      const target = event.target as Element | null;
      if (target && rootRef.current?.contains(target) && target.closest(".bubble-btn")) return;
      setSelected(null);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelected(null);
    };
    document.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selected]);

  // Keep the revealed name inside its row so the edge fade never cuts it off.
  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root || !selected) return;
    const button = Array.from(root.querySelectorAll<HTMLElement>(".bubble-btn")).find(
      (element) => element.dataset.id === selected.id,
    );
    const label = button?.querySelector<HTMLElement>(".bubble-label");
    const row = button?.closest<HTMLElement>(".bubble-row");
    if (!label || !row) return;
    label.style.setProperty("--shift", "0px");
    const rowRect = row.getBoundingClientRect();
    const labelRect = label.getBoundingClientRect();
    const inset = Math.max(20, rowRect.width * 0.06);
    const overLeft = rowRect.left + inset - labelRect.left;
    const overRight = labelRect.right - (rowRect.right - inset);
    const shift = overLeft > 0 ? overLeft : overRight > 0 ? -overRight : 0;
    label.style.setProperty("--shift", `${Math.round(shift)}px`);
  }, [selected]);

  // Pause the marquee while off-screen or in a background tab.
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const observer = new IntersectionObserver(([entry]) => {
      root.toggleAttribute("data-offscreen", !entry.isIntersecting);
    });
    observer.observe(root);
    const onVisibility = () => root.toggleAttribute("data-hidden", document.hidden);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  // Mouse-only 3D tilt: writes CSS variables on the hovered bubble, so React never re-renders.
  const resetTilt = useCallback(() => {
    tiltRef.current?.style.removeProperty("--rx");
    tiltRef.current?.style.removeProperty("--ry");
    tiltRef.current = null;
  }, []);

  const onPointerMove = useCallback(
    (event: ReactPointerEvent<HTMLDivElement>) => {
      if (event.pointerType !== "mouse") return;
      const button = (event.target as Element).closest<HTMLElement>(".bubble-btn");
      if (button !== tiltRef.current) resetTilt();
      if (!button) return;
      const rect = button.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      button.style.setProperty("--ry", `${(x * 30).toFixed(1)}deg`);
      button.style.setProperty("--rx", `${(-y * 30).toFixed(1)}deg`);
      tiltRef.current = button;
    },
    [resetTilt],
  );

  return (
    <div
      ref={rootRef}
      className="bubbles"
      data-variant={variant}
      onPointerMove={onPointerMove}
      onPointerLeave={resetTilt}
    >
      {rowLogos.map((logos, row) => {
        const repeats = Math.max(1, Math.ceil(minTilesPerGroup / logos.length));
        const tileCount = repeats * logos.length;
        const duration = tileCount * (secondsPerTile[row] ?? secondsPerTile[0]);
        const rowStyle = { "--dur": `${duration}s` } as CSSProperties;

        return (
          <div
            key={row}
            className="bubble-row"
            data-reverse={row % 2 === 1 ? "" : undefined}
            data-paused={selected?.row === row ? "" : undefined}
            style={rowStyle}
          >
            <div className="bubble-track">
              {[0, 1].map((group) => (
                <ul
                  key={group}
                  className="bubble-group"
                  // The second copy only makes the loop seamless: keep it out of the accessibility tree.
                  aria-hidden={group === 1 || decorative ? true : undefined}
                  aria-label={group === 0 && !decorative ? `Technologies, row ${row + 1}` : undefined}
                >
                  {Array.from({ length: repeats }, (_, repeat) =>
                    logos.map((logo) => {
                      const id = `${variant}:${row}:${group}:${repeat}:${logo.name}`;
                      return (
                        <Bubble
                          key={id}
                          id={id}
                          row={row}
                          logo={logo}
                          selected={selected?.id === id}
                          focusable={!decorative && group === 0 && repeat === 0}
                          onToggle={onToggle}
                        />
                      );
                    }),
                  )}
                </ul>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
