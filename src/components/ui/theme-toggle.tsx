"use client";

import { useEffect, useSyncExternalStore } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Moon, Sun } from "lucide-react";

type Theme = "light" | "dark";

const storageKey = "portfolio-theme";

function readSavedTheme(): Theme | null {
  try {
    const saved = window.localStorage.getItem(storageKey);
    return saved === "light" || saved === "dark" ? saved : null;
  } catch {
    return null;
  }
}

function applyTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;
  const background = window.getComputedStyle(document.documentElement).getPropertyValue("--background").trim();
  document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]').forEach((meta) => {
    meta.content = background;
  });
}

// The theme lives on <html data-theme>. Reading it through useSyncExternalStore keeps the
// server render ("light") and the first client render identical, then switches to the real value.
function subscribeToTheme(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
}

const getTheme = (): Theme => (document.documentElement.dataset.theme === "dark" ? "dark" : "light");
const getServerTheme = (): Theme => "light";
const subscribeNever = () => () => {};

export function ThemeToggle() {
  const theme = useSyncExternalStore(subscribeToTheme, getTheme, getServerTheme);
  const ready = useSyncExternalStore(subscribeNever, () => true, () => false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const syncTheme = (event: StorageEvent) => {
      if (event.key !== storageKey) return;
      const saved = event.newValue === "light" || event.newValue === "dark" ? event.newValue : null;
      const nextTheme = saved ?? (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
      applyTheme(nextTheme);
    };

    const systemPreference = window.matchMedia("(prefers-color-scheme: dark)");
    const syncSystemPreference = (event: MediaQueryListEvent) => {
      if (readSavedTheme()) return;
      const nextTheme = event.matches ? "dark" : "light";
      applyTheme(nextTheme);
    };

    window.addEventListener("storage", syncTheme);
    systemPreference.addEventListener("change", syncSystemPreference);
    return () => {
      window.removeEventListener("storage", syncTheme);
      systemPreference.removeEventListener("change", syncSystemPreference);
    };
  }, []);

  function toggleTheme() {
    const nextTheme: Theme = theme === "dark" ? "light" : "dark";
    applyTheme(nextTheme);

    try {
      window.localStorage.setItem(storageKey, nextTheme);
    } catch {
      // Keep the in-page toggle working when browser storage is unavailable.
    }
  }

  return (
    <motion.button
      className="theme-toggle"
      type="button"
      aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
      aria-pressed={theme === "dark"}
      data-ready={ready ? "true" : "false"}
      onClick={toggleTheme}
      whileTap={reduceMotion ? undefined : { scale: 0.96 }}
    >
      <span className="theme-toggle-icons" aria-hidden="true">
        <Sun size={15} />
        <Moon size={15} />
      </span>
      <motion.span
        className="theme-toggle-indicator"
        aria-hidden="true"
        initial={false}
        animate={{ x: theme === "dark" ? 25 : 0 }}
        transition={reduceMotion ? { duration: 0 } : { type: "spring", stiffness: 440, damping: 34 }}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            className="theme-toggle-symbol"
            key={theme}
            initial={reduceMotion ? false : { opacity: 0, rotate: -35, scale: 0.7 }}
            animate={{ opacity: 1, rotate: 0, scale: 1 }}
            exit={reduceMotion ? undefined : { opacity: 0, rotate: 35, scale: 0.7 }}
            transition={{ duration: reduceMotion ? 0 : 0.18, ease: "easeOut" }}
          >
            {theme === "dark" ? <Moon size={13} /> : <Sun size={13} />}
          </motion.span>
        </AnimatePresence>
      </motion.span>
    </motion.button>
  );
}
