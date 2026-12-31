"use client";

import type { PyqMedium } from "@/data/pyqI18n";

interface PyqMediumToggleProps {
  medium: PyqMedium;
  onChange: (next: PyqMedium) => void;
}

export function PyqMediumToggle({ medium, onChange }: PyqMediumToggleProps) {
  return (
    <div
      role="group"
      aria-label="Select Medium / माध्यम चुनें"
      className="inline-flex items-center rounded-xl border border-slate-200 bg-slate-50 p-0.5 text-[11px] font-bold shrink-0"
    >
      <button
        type="button"
        onClick={() => onChange("en")}
        className={`px-2.5 py-1 rounded-lg transition-colors cursor-pointer ${
          medium === "en"
            ? "bg-slate-900 text-white shadow-2xs"
            : "text-slate-600 hover:text-slate-900"
        }`}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => onChange("hi")}
        className={`px-2.5 py-1 rounded-lg transition-colors cursor-pointer ${
          medium === "hi"
            ? "bg-teal-700 text-white shadow-2xs"
            : "text-slate-600 hover:text-slate-900"
        }`}
      >
        हिन्दी
      </button>
    </div>
  );
}
