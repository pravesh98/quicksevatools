"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Search,
  X,
  Receipt,
  Scale,
  Calculator,
  TrendingUp,
  FileText,
  Image as ImageIcon,
  Crop,
  SlidersHorizontal,
} from "lucide-react";
import { TOOLS, DIRECT_TOOLS, TOOL_GROUPS, type ToolGroup, type ToolItem } from "@/lib/siteConfig";

const ICON_MAP: Record<string, typeof Receipt> = {
  "/rent-receipt-generator/": Receipt,
  "/tax-regime-calculator/": Scale,
  "/emi-calculator/": Calculator,
  "/sip-calculator/": TrendingUp,
  "/pdf-tools/": FileText,
  "/image-to-pdf/": ImageIcon,
  "/exam-photo-resizer/": Crop,
  "/social-resizer/": SlidersHorizontal,
};

function ToolCard({ tool }: { tool: ToolItem }) {
  const Icon = ICON_MAP[tool.slug] || FileText;
  return (
    <Link
      href={tool.slug}
      className="group rounded-2xl border border-slate-200/90 bg-white p-5 hover:border-purple-400 hover:shadow-md transition-all flex items-start gap-4"
    >
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-purple-50 text-purple-700 border border-purple-100 group-hover:bg-purple-600 group-hover:text-white transition-colors">
        <Icon className="h-5 w-5" />
      </span>
      <div className="min-w-0 flex-1 space-y-1">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-base font-bold text-slate-900 group-hover:text-purple-700 transition-colors truncate">
            {tool.title}
          </h3>
          <ArrowRight className="h-4 w-4 text-slate-300 group-hover:text-purple-600 group-hover:translate-x-0.5 transition-all shrink-0" />
        </div>
        <p className="text-xs sm:text-sm text-slate-500 leading-relaxed line-clamp-2">
          {tool.shortDesc}
        </p>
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
      {/* Sleek Single Search + Category Tabs */}
      <div className="space-y-3">
        <div className="relative">
          <Search className="h-4 w-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            id="toolSearch"
            type="text"
            value={query}
            onFocus={() => setFocused(true)}
            onBlur={() => setTimeout(() => setFocused(false), 150)}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search tools (Rent Receipt, EMI, SIP, Aadhaar PDF, SSC 50KB)..."
            aria-label="Search tools"
            className="w-full h-12 rounded-2xl border border-slate-200 bg-white pl-11 pr-10 text-sm sm:text-base text-slate-900 placeholder:text-slate-400 shadow-sm focus:border-purple-600 focus:outline-none focus:ring-2 focus:ring-purple-100 transition-all"
          />
          {query && (
            <button
              type="button"
              aria-label="Clear search"
              onClick={() => setQuery("")}
              className="absolute right-2 top-1/2 -translate-y-1/2 inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 hover:text-slate-700"
            >
              <X className="h-4 w-4" />
            </button>
          )}

          {focused && suggestions.length > 0 && (
            <div className="absolute left-0 right-0 top-full z-20 mt-1.5 rounded-2xl border border-slate-200 bg-white shadow-xl divide-y divide-slate-100 overflow-hidden">
              {suggestions.map((item) => (
                <Link
                  key={item.slug}
                  href={item.slug}
                  className="flex items-center justify-between gap-3 px-4 py-3 hover:bg-purple-50/70 transition-colors"
                >
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-slate-900 truncate">{item.title}</div>
                    <div className="text-xs text-slate-500 truncate">{item.specs}</div>
                  </div>
                  <ArrowRight className="h-4 w-4 text-purple-600 shrink-0" />
                </Link>
              ))}
            </div>
          )}
        </div>

        {/* Clean Single-Row Scrollable Category Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
          {(["All", ...TOOL_GROUPS] as const).map((g) => {
            const active = activeGroup === g;
            return (
              <button
                key={g}
                type="button"
                onClick={() => setActiveGroup(g)}
                className={`shrink-0 rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                  active
                    ? "bg-slate-900 text-white"
                    : "bg-white border border-slate-200 text-slate-600 hover:text-slate-900 hover:border-slate-300"
                }`}
              >
                {g}
              </button>
            );
          })}
        </div>
      </div>

      {/* Grouped View or Filtered Grid */}
      {showGrouped ? (
        <div className="space-y-7">
          {TOOL_GROUPS.map((group) => {
            const items = TOOLS.filter((t) => t.group === group);
            return (
              <div key={group} className="space-y-3">
                <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400 px-1">
                  {group}
                </h2>
                <div className="grid gap-3.5 sm:grid-cols-2">
                  {items.map((tool) => (
                    <ToolCard key={tool.slug} tool={tool} />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      ) : filtered.length > 0 ? (
        <div className="grid gap-3.5 sm:grid-cols-2">
          {filtered.map((tool) => (
            <ToolCard key={tool.slug} tool={tool} />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center space-y-3">
          <p className="text-sm text-slate-600">
            No matching tool found for <strong>&ldquo;{query}&rdquo;</strong>.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setActiveGroup("All");
            }}
            className="rounded-full bg-purple-50 text-purple-700 px-4 py-2 text-xs font-semibold"
          >
            Show All Tools
          </button>
        </div>
      )}
    </section>
  );
}
