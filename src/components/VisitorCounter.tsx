"use client";

import { useEffect, useState } from "react";
import { Users } from "lucide-react";

const HIT_URL = "https://abacus.jasoncameron.dev/hit/quicksevatool.com/visits";
const GET_URL = "https://abacus.jasoncameron.dev/get/quicksevatool.com/visits";

export function VisitorCounter() {
  const [count, setCount] = useState<number | null>(null);

  useEffect(() => {
    let active = true;
    const loadCount = async () => {
      try {
        const alreadyCounted = sessionStorage.getItem("qs_visit_counted");
        const cachedVal = sessionStorage.getItem("qs_visit_val");
        if (alreadyCounted && cachedVal) {
          const parsed = Number(cachedVal);
          if (!isNaN(parsed) && parsed > 0) {
            if (active) setCount(parsed);
            return;
          }
        }

        const res = await fetch(alreadyCounted ? GET_URL : HIT_URL);
        if (!res.ok) return;
        const data = (await res.json()) as { value?: number };
        if (typeof data.value === "number" && data.value > 0) {
          sessionStorage.setItem("qs_visit_counted", "1");
          sessionStorage.setItem("qs_visit_val", String(data.value));
          if (active) setCount(data.value);
        }
      } catch {
        // Hide gracefully if blocked by ad-blocker or offline
      }
    };
    loadCount();
    return () => {
      active = false;
    };
  }, []);

  if (count === null) return null;

  return (
    <div className="inline-flex items-center gap-1.5 rounded-full border border-slate-200/80 bg-slate-100/70 px-3 py-1 text-xs font-medium text-slate-500">
      <Users className="h-3.5 w-3.5 text-slate-400" />
      <span>{count.toLocaleString("en-IN")} visitors so far</span>
    </div>
  );
}
