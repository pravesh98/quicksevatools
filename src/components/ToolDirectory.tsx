"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { ArrowRight, Search, X } from "lucide-react";
import { TOOLS, DIRECT_TOOLS, TOOL_GROUPS, type ToolGroup, type ToolItem } from "@/lib/siteConfig";

const ACCENT_STYLES: Record<ToolItem["accent"], { border: string; tag: string; link: string }> = {
  teal: {
    border: "border-t-teal-600",
    tag: "text-teal-700 bg-teal-50",
    link: "text-teal-700 group-hover:text-teal-800",
  },
  rose: {
    border: "border-t-rose-600",
    tag: "text-rose-700 bg-rose-50",
    link: "text-rose-700 group-hover:text-rose-800",
  },
  emerald: {
    border: "border-t-emerald-600",
    tag: "text-emerald-700 bg-emerald-50",
    link: "text-emerald-700 group-hover:text-emerald-800",
  },
  sky: {
    border: "border-t-purple-600",
    tag: "text-purple-700 bg-purple-50",
    link: "text-purple-700 group-hover:text-purple-800",
  },
  amber: {
    border: "border-t-amber-600",
    tag: "text-amber-800 bg-amber-50",
    link: "text-amber-700 group-hover:text-amber-800",
  },
  indigo: {
    border: "border-t-indigo-600",
    tag: "text-indigo-700 bg-indigo-50",
    link: "text-indigo-700 group-hover:text-indigo-800",
  },
};

const QUICK_SUGGESTIONS = [
  { label: "HRA Receipt", q: "hra" },
  { label: "Old vs New Tax", q: "tax" },
  { label: "Aadhaar A4 PDF", q: "aadhaar" },
  { label: "SSC 50KB Photo", q: "ssc" },
  { label: "Compress PDF", q: "compress" },
];

function ToolCard({ tool }: { tool: ToolItem }) {
  const style = ACCENT_STYLES[tool.accent];
  return (
    <Link
      href={tool.slug}
      className={`group rounded-xl border border-slate-200 border-t-4 ${style.border} bg-white p-5 sm:p-6 shadow-sm hover:shadow-md transition-all flex flex-col justify-between gap-4`}
    >
      <div className="space-y-2.5">
        <div className="flex items-center justify-between gap-2">
          <span className={`rounded px-2 py-0.5 text-[11px] font-bold ${style.tag}`}>
            {tool.category}
          </span>
        </div>
        <h3 className="text-lg sm:text-xl font-bold text-slate-900 leading-snug">{tool.title}</h3>
        <p className="text-sm text-slate-600 leading-relaxed">{tool.shortDesc}</p>
      </div>

      <div className="space-y-2.5 pt-2 border-t border-slate-100">
        <div className="text-[11px] font-medium text-slate-400">{tool.specs}</div>
        <div className={`text-sm font-bold flex items-center gap-1.5 ${style.link}`}>
          <span>{tool.ctaLabel}</span>
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
        </div>
      </div>
    </Link>
  );
}

export function ToolDirectory() {
  const [query, setQuery] = useState("");
  const [activeGroup, setActiveGroup] = useState<"All" | ToolGroup>("All");
  const [focused, setFocused] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return TOOLS.filter((t) => {
      const matchesGroup = activeGroup === "All" || t.group === activeGroup;
      if (!matchesGroup) return false;
      if (!q) return true;
      return (
        t.title.toLowerCase().includes(q) ||
        t.shortDesc.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q) ||
        t.keywords.some((k) => k.includes(q))
      );
    });
  }, [query, activeGroup]);

  const suggestions = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    const all = [
      ...DIRECT_TOOLS,
      ...TOOLS.map((t) => ({ slug: t.slug, title: t.title, specs: t.specs, keywords: t.keywords })),
    ];
    const seen = new Set<string>();
    return all
      .filter((t) => {
        if (seen.has(t.slug)) return false;
        const match =
          t.title.toLowerCase().includes(q) || t.keywords.some((k) => k.includes(q));
        if (match) seen.add(t.slug);
        return match;
      })
      .slice(0, 5);
  }, [query]);

  const showGrouped = activeGroup === "All" && !query.trim();

  return (
    <section className="space-y-6">
      {/* Clean Search + Smart Suggestions + Category Filter */}
      <div className="m-card p-4 sm:p-6 space-y-4">
        <div className="relative">
          <div className="m-input-field !mt-0 !mb-0">
            <Search className="h-4 w-4 text-slate-400 absolute left-1 bottom-3.5 pointer-events-none" />
            <input
              id="toolSearch"
              type="text"
              value={query}
              onFocus={() => setFocused(true)}
              onBlur={() => setTimeout(() => setFocused(false), 150)}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Type a task like HRA, Aadhaar, SSC 50KB, tax, PDF..."
              aria-label="Search helpers"
              className="!pl-7 !pr-10"
            />
            <label htmlFor="toolSearch" className="!left-7">
              Find What You Need
            </label>
            {query && (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => setQuery("")}
                className="absolute right-0 bottom-1.5 inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 hover:text-slate-700"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          {/* Smart Live Suggestions Dropdown */}
          {focused && suggestions.length > 0 && (
            <div className="absolute left-0 right-0 top-full z-20 mt-1 rounded-xl border border-slate-200 bg-white shadow-lg divide-y divide-slate-100 overflow-hidden">
              {suggestions.map((item) => (
                <Link
                  key={item.slug}
                  href={item.slug}
                  className="flex items-center justify-between gap-3 px-4 py-3 hover:bg-purple-50/70 transition-colors"
                >
                  <div className="min-w-0">
                    <div className="text-sm font-bold text-slate-900 truncate">{item.title}</div>
                    <div className="text-xs text-slate-500 truncate">{item.specs}</div>
                  </div>
                  <ArrowRight className="h-4 w-4 text-purple-600 shrink-0" />
                </Link>
              ))}
            </div>
          )}
        </div>

        {/* Popular Quick Suggestions (1-Tap on Mobile) */}
        {!query && (
          <div className="flex flex-wrap items-center gap-1.5 text-xs">
            <span className="text-slate-400 font-medium mr-1">Popular:</span>
            {QUICK_SUGGESTIONS.map((s) => (
              <button
                key={s.q}
                type="button"
                onClick={() => setQuery(s.q)}
                className="rounded-md bg-slate-100 hover:bg-purple-50 hover:text-purple-700 px-2.5 py-1 font-medium text-slate-600 transition-colors cursor-pointer"
              >
                {s.label}
              </button>
            ))}
          </div>
        )}

        <div className="flex flex-wrap gap-2 pt-1">
          <button
            type="button"
            onClick={() => setActiveGroup("All")}
            className={`m-chip ${activeGroup === "All" ? "active" : ""}`}
          >
            All ({TOOLS.length})
          </button>
          {TOOL_GROUPS.map((g) => (
            <button
              key={g}
              type="button"
              onClick={() => setActiveGroup(g)}
              className={`m-chip ${activeGroup === g ? "active" : ""}`}
            >
              {g}
            </button>
          ))}
        </div>
      </div>

      {/* Grouped View (Default) or Filtered Grid */}
      {showGrouped ? (
        <div className="space-y-8">
          {TOOL_GROUPS.map((group) => {
            const items = TOOLS.filter((t) => t.group === group);
            return (
              <div key={group} className="space-y-3">
                <h2 className="text-base sm:text-lg font-extrabold text-slate-800 tracking-tight px-0.5">
                  {group}
                </h2>
                <div className="grid gap-5 sm:grid-cols-2">
                  {items.map((tool) => (
                    <ToolCard key={tool.slug} tool={tool} />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      ) : filtered.length > 0 ? (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((tool) => (
            <ToolCard key={tool.slug} tool={tool} />
          ))}
        </div>
      ) : (
        <div className="m-card p-8 text-center space-y-3">
          <p className="text-sm text-slate-600">
            No matching helper found for <strong>&ldquo;{query}&rdquo;</strong>.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setActiveGroup("All");
            }}
            className="m-chip active"
          >
            Show All Helpers
          </button>
        </div>
      )}
    </section>
  );
}
