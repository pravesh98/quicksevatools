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

  useEffect(() => {
    if (!pubId || !slotId) return;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {
      // Ignore duplicate push in dev strict mode
    }
  }, [pubId, slotId]);

  // Keep pages clean & SEO-first until AdSense Publisher ID is configured in siteConfig.ts
  if (!pubId) {
    return null;
  }

  return (
    <div className={`overflow-hidden text-center my-4 ${className}`}>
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
