"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDownToLine, Check, Monitor, Smartphone } from "lucide-react";
import { Reveal } from "@/components/animations/reveal";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed"; platform: string }>;
}

type DevicePlatform = "ios" | "android" | "desktop";

function isStandalone() {
  return (
    window.matchMedia("(display-mode: standalone)").matches ||
    ("standalone" in navigator && navigator.standalone === true)
  );
}

export function InstallPortfolioSection() {
  const reduceMotion = useReducedMotion();
  const [installPrompt, setInstallPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [installed, setInstalled] = useState(false);
  const [platform, setPlatform] = useState<DevicePlatform>("desktop");
  const [showGuide, setShowGuide] = useState(false);
  const [status, setStatus] = useState("");

  useEffect(() => {
    const userAgent = navigator.userAgent;
    const isAppleMobile = /iPhone|iPad|iPod/i.test(userAgent) ||
      (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
    const nextPlatform: DevicePlatform = isAppleMobile
      ? "ios"
      : /Android/i.test(userAgent)
        ? "android"
        : "desktop";
    setPlatform(nextPlatform);
    setInstalled(isStandalone());
    setShowGuide(nextPlatform === "ios" && !isStandalone());

    const captureInstallPrompt = (event: Event) => {
      event.preventDefault();
      setInstallPrompt(event as BeforeInstallPromptEvent);
    };
    const markInstalled = () => {
      setInstalled(true);
      setInstallPrompt(null);
      setShowGuide(false);
      setStatus("Portfolio installed. You can open it from your device.");
    };

    window.addEventListener("beforeinstallprompt", captureInstallPrompt);
    window.addEventListener("appinstalled", markInstalled);

    if ("serviceWorker" in navigator) {
      void navigator.serviceWorker.register("/sw.js", { scope: "/" }).catch(() => {
        // Installation remains available even when service workers are blocked.
      });
    }

    return () => {
      window.removeEventListener("beforeinstallprompt", captureInstallPrompt);
      window.removeEventListener("appinstalled", markInstalled);
    };
  }, []);

  async function handleInstall() {
    if (installed) return;

    if (platform === "ios") {
      setShowGuide((current) => !current);
      return;
    }

    if (!installPrompt) {
      setShowGuide((current) => !current);
      return;
    }

    try {
      await installPrompt.prompt();
      const choice = await installPrompt.userChoice;
      setInstallPrompt(null);
      if (choice.outcome === "accepted") {
        setInstalled(true);
        setShowGuide(false);
        setStatus("Portfolio installed. You can open it from your device.");
      } else {
        setStatus("Installation was dismissed. You can try again from your browser menu.");
      }
    } catch {
      setInstallPrompt(null);
      setShowGuide(true);
      setStatus("Your browser couldn’t open the install prompt. Use the browser menu to install this site.");
    }
  }

  const instructions = platform === "ios"
    ? "In Safari, tap Share, then choose Add to Home Screen."
    : platform === "android"
      ? "If the install prompt is unavailable, open your browser menu and choose Install app or Add to Home screen."
      : "In a supported browser, open the menu and choose Install app or Install this site as an app.";

  return (
    <section className="install-section section" aria-labelledby="install-title">
      <Reveal className="shell">
        <div className="install-card">
          <div className="install-decoration install-decoration-one" aria-hidden="true" />
          <div className="install-decoration install-decoration-two" aria-hidden="true" />

          <div className="install-copy">
            <p className="eyebrow">A LITTLE MORE PORTABLE</p>
            <h2 id="install-title">Take My Portfolio With You</h2>
            <p className="install-description">
              Install my portfolio on your device for a convenient, app-like experience.
            </p>

            <motion.button
              className="install-button"
              type="button"
              onClick={handleInstall}
              disabled={installed}
              whileHover={reduceMotion || installed ? undefined : { y: -3, scale: 1.025 }}
              whileTap={reduceMotion || installed ? undefined : { scale: 0.97 }}
              aria-expanded={showGuide}
              aria-controls="install-help"
            >
              {installed ? <Check size={17} aria-hidden="true" /> : (
                <ArrowDownToLine className="install-button-icon" size={17} aria-hidden="true" />
              )}
              {installed ? "Portfolio Installed" : "Install Portfolio"}
            </motion.button>

            <p className="install-platforms">
              <span><Monitor size={14} aria-hidden="true" /> Desktop</span>
              <span><Smartphone size={14} aria-hidden="true" /> Mobile &amp; tablet</span>
            </p>

            <div className="install-feedback" id="install-help" aria-live="polite">
              {showGuide && !installed && <p>{instructions}</p>}
              {status && <p>{status}</p>}
            </div>
          </div>

          <div className="install-art" aria-hidden="true">
            <div className="install-orbit install-orbit-one" />
            <div className="install-orbit install-orbit-two" />
            <div className="install-app-icon">
              <span>AK<span>.</span></span>
              <i />
            </div>
            <span className="install-art-label">YOUR PORTFOLIO, READY</span>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
