"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";

const links = [
  ["Home", "home"],
  ["About", "about"],
  ["Skills", "skills"],
  ["Experience", "experience"],
  ["Projects", "projects"],
] as const;

export function SiteHeader() {
  const [isOpen, setIsOpen] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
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
      if (event.key === "Escape") setIsOpen(false);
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
          <span className="brand-mark">AK<span>.</span></span>
          <span className="brand-name">Abdul Rehman Khan</span>
        </a>
        <motion.button
          className="menu-toggle"
          type="button"
          aria-expanded={isOpen}
          aria-controls="nav-links"
          aria-label={isOpen ? "Close menu" : "Open menu"}
          onClick={() => setIsOpen((open) => !open)}
          whileTap={{ scale: 0.94 }}
        >
          {isOpen ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
        </motion.button>
        <div className={`nav-links${isOpen ? " is-open" : ""}`} id="nav-links">
          {links.map(([label, id]) => (
            <a key={id} href={`#${id}`} onClick={closeMenu} className={active === id ? "is-active" : undefined}>
              {label}
              {active === id && <motion.span className="nav-active-indicator" layoutId="active-nav-indicator" transition={{ type: "spring", stiffness: 420, damping: 34 }} />}
            </a>
          ))}
          <motion.a className="nav-cta" href="#contact" onClick={closeMenu} whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }}>
            Let’s talk <ArrowUpRight size={13} aria-hidden="true" />
          </motion.a>
        </div>
      </nav>
    </header>
  );
}
