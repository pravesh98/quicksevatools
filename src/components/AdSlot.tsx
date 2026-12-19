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
  label = "Advertisement",
  className = "",
}: {
  slotId: string;
  format?: "auto" | "horizontal" | "rectangle";
  label?: string;
  className?: string;
}) {
  const pubId = SITE_CONFIG.adsenseClientId.trim();

  useEffect(() => {
    if (!pubId || !slotId) return;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {
      // Ignore duplicate push in dev strict mode
    }
  }, [pubId, slotId]);

  if (!pubId) {
    // Clean, unobtrusive placeholder until AdSense Publisher ID is added in siteConfig.ts
    return (
      <div
        className={`rounded-xl border border-dashed border-slate-200 bg-slate-50/80 px-4 py-3 text-center text-[11px] text-slate-400 ${className}`}
      >
        {label} Slot (Configure <code className="text-slate-500">adsenseClientId</code> in{" "}
        <code className="text-slate-500">src/lib/siteConfig.ts</code>)
      </div>
    );
  }

  return (
    <div className={`overflow-hidden text-center ${className}`}>
      <ins
        className="adsbygoogle"
        style={{ display: "block" }}
        data-ad-client={pubId}
        data-ad-slot={slotId}
        data-ad-format={format}
        data-full-width-responsive="true"
      />
    </div>
  );
}
