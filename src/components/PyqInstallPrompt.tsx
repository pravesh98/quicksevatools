"use client";

import { useEffect, useState } from "react";
import { Download, Smartphone, X } from "lucide-react";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

const DISMISS_KEY = "qs_pyq_install_dismissed";

export function PyqInstallPrompt() {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [isIos, setIsIos] = useState(false);
  const [showIosGuide, setShowIosGuide] = useState(false);
  const [isStandalone, setIsStandalone] = useState(false);
  const [dismissed, setDismissed] = useState(true);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const standalone =
      window.matchMedia("(display-mode: standalone)").matches ||
      (window.navigator as { standalone?: boolean }).standalone === true;
    setIsStandalone(standalone);
    if (standalone) return;

    try {
      setDismissed(window.localStorage.getItem(DISMISS_KEY) === "1");
    } catch {
      setDismissed(false);
    }

    const ua = window.navigator.userAgent;
    const ios = /iPad|iPhone|iPod/.test(ua) && !(window as { MSStream?: unknown }).MSStream;
    setIsIos(ios);

    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("/pyq-sw.js", { scope: "/pyq/" }).catch(() => {});
    }

    const onBeforeInstall = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };

    const onInstalled = () => {
      setDeferredPrompt(null);
      setIsStandalone(true);
    };

    window.addEventListener("beforeinstallprompt", onBeforeInstall);
    window.addEventListener("appinstalled", onInstalled);
    return () => {
      window.removeEventListener("beforeinstallprompt", onBeforeInstall);
      window.removeEventListener("appinstalled", onInstalled);
    };
  }, []);

  if (isStandalone || dismissed || (!deferredPrompt && !isIos)) return null;

  const handleInstall = async () => {
    if (deferredPrompt) {
      await deferredPrompt.prompt();
      const choice = await deferredPrompt.userChoice;
      if (choice.outcome === "accepted") {
        setDeferredPrompt(null);
        setIsStandalone(true);
      }
      return;
    }
    if (isIos) {
      setShowIosGuide((v) => !v);
    }
  };

  const handleDismiss = () => {
    setDismissed(true);
    try {
      window.localStorage.setItem(DISMISS_KEY, "1");
    } catch {}
  };

  return (
    <div className="no-print mx-auto max-w-5xl px-3 sm:px-4 pt-3">
      <div className="flex items-center justify-between gap-2 rounded-xl border border-teal-200 bg-teal-50/90 px-3 py-2 text-xs sm:text-sm text-teal-950">
        <div className="flex items-center gap-2 min-w-0">
          <Smartphone className="w-4 h-4 text-teal-700 shrink-0" />
          <span className="font-medium truncate">
            <strong>SevaExamBank</strong> — Practice &amp; print PYQs offline
          </span>
        </div>
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={handleInstall}
            className="inline-flex items-center gap-1 rounded-lg bg-teal-700 hover:bg-teal-800 text-white font-semibold px-2.5 py-1.5 text-xs whitespace-nowrap transition-colors cursor-pointer"
          >
            <Download className="w-3.5 h-3.5 shrink-0" />
            <span>Install App</span>
          </button>
          <button
            type="button"
            onClick={handleDismiss}
            aria-label="Dismiss install prompt"
            className="p-1.5 rounded-lg text-teal-700 hover:bg-teal-100 cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
      {showIosGuide && (
        <div className="mt-1.5 rounded-xl border border-teal-200 bg-white px-3 py-2 text-xs text-slate-700">
          On iPhone/iPad Safari: tap the <strong>Share</strong> button at the bottom of your browser, then choose{" "}
          <strong>Add to Home Screen</strong> to install just the PYQ Bank.
        </div>
      )}
    </div>
  );
}
