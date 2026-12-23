"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { profile } from "@/data";
import { MotionLink } from "@/components/ui/motion-link";
import { ThemeToggle } from "@/components/ui/theme-toggle";

const links = [
  ["Home", "home"],
  ["About", "about"],
  ["Skills", "skills"],
  ["Projects", "projects"],
  ["Experience", "experience"],
  ["Process", "process"],
  ["FAQ", "faq"],
] as const;

export function SiteHeader() {
  const [isOpen, setIsOpen] = useState(false);
  const [active, setActive] = useState("home");
  const menuToggleRef = useRef<HTMLButtonElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-38% 0px -52% 0px" },
    );

    document.querySelectorAll("main section[id]").forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        menuToggleRef.current?.focus();
      }
    };

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [isOpen]);

  useEffect(() => {
    document.body.classList.toggle("menu-open", isOpen);
    return () => document.body.classList.remove("menu-open");
  }, [isOpen]);

  const closeMenu = () => setIsOpen(false);

  return (
    <header className="site-header" id="top">
      <nav className="nav shell" aria-label="Main navigation">
        <a className="brand" href="#home" onClick={closeMenu} aria-label="AK — home">
          <span className="brand-mark">
            AK<span>.</span>
          </span>
          <span className="brand-name">{profile.name}</span>
        </a>

        <motion.button
          ref={menuToggleRef}
          className="menu-toggle"
          type="button"
          aria-expanded={isOpen}
          aria-controls="nav-links"
          aria-label={isOpen ? "Close menu" : "Open menu"}
          onClick={() => setIsOpen((open) => !open)}
          whileTap={reduceMotion ? undefined : { scale: 0.94 }}
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              className="menu-toggle-icon"
              key={isOpen ? "close" : "open"}
              initial={reduceMotion ? false : { opacity: 0, rotate: -35, scale: 0.82 }}
              animate={{ opacity: 1, rotate: 0, scale: 1 }}
              exit={reduceMotion ? undefined : { opacity: 0, rotate: 35, scale: 0.82 }}
              transition={{ duration: 0.16, ease: "easeOut" }}
            >
              {isOpen ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
            </motion.span>
          </AnimatePresence>
        </motion.button>

        <div className={`nav-links${isOpen ? " is-open" : ""}`} id="nav-links">
          {links.map(([label, id]) => (
            <a
              key={id}
              href={`#${id}`}
              onClick={closeMenu}
              className={active === id ? "is-active" : undefined}
              aria-current={active === id ? "location" : undefined}
            >
              {label}
              {active === id && (
                <motion.span
                  className="nav-active-indicator"
                  layoutId="active-nav-indicator"
                  transition={{ type: "spring", stiffness: 420, damping: 34 }}
                />
              )}
            </a>
          ))}
          <ThemeToggle />
          <MotionLink
            className="nav-cta"
            href="#contact"
            onClick={closeMenu}
          >
            Let’s talk <ArrowUpRight size={13} aria-hidden="true" />
          </MotionLink>
        </div>
      </nav>
    </header>
  );
}
