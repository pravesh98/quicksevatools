"use client";

import { useEffect } from "react";
import { SITE_CONFIG } from "@/lib/siteConfig";

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

export function AdSlot({
  slotId,
  format = "auto",
  className = "",
}: {
  slotId: string;
  format?: "auto" | "horizontal" | "rectangle";
  label?: string;
  className?: string;
}) {
  const pubId = SITE_CONFIG.adsenseClientId.trim();
  const cleanSlot = slotId.trim();

  useEffect(() => {
    if (!pubId || !cleanSlot) return;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {
      // Ignore duplicate push in dev strict mode
    }
  }, [pubId, cleanSlot]);

  if (!pubId || !cleanSlot) {
    return null;
  }

  return (
    <aside
      aria-label="Advertisement"
      className={`my-6 rounded-xl border border-slate-200/70 bg-slate-50/60 px-3 py-2 text-center overflow-hidden min-h-[90px] flex flex-col justify-center ${className}`}
    >
      <span className="text-[10px] uppercase tracking-wider text-slate-400 mb-1">
        Advertisement
      </span>
      <ins
        className="adsbygoogle"
        style={{ display: "block" }}
        data-ad-client={pubId}
        data-ad-slot={cleanSlot}
        data-ad-format={format}
        data-full-width-responsive="true"
      />
    </aside>
  );
}
