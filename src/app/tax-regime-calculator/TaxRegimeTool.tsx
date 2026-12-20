"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { CheckCircle2, ArrowRight } from "lucide-react";

function computeNewRegimeTax(grossSalary: number) {
  const stdDed = Math.min(grossSalary, 75000);
  const taxable = Math.max(0, grossSalary - stdDed);

  // FY 2025-26 / 2026-27 New Regime Slabs
  let tax = 0;
  const slabs = [
    { limit: 400000, rate: 0 },
    { limit: 800000, rate: 0.05 },
    { limit: 1200000, rate: 0.1 },
    { limit: 1600000, rate: 0.15 },
    { limit: 2000000, rate: 0.2 },
    { limit: 2400000, rate: 0.25 },
    { limit: Infinity, rate: 0.3 },
  ];

  let prev = 0;
  for (const s of slabs) {
    if (taxable > prev) {
      const amt = Math.min(taxable, s.limit) - prev;
      tax += amt * s.rate;
      prev = s.limit;
    }
  }

  // Section 87A rebate under New Regime: zero tax if taxable income <= 12,00,000
  if (taxable <= 1200000) {
    tax = 0;
  } else if (taxable < 1275000) {
    // Marginal relief near 12L threshold
    const excess = taxable - 1200000;
    if (tax > excess) tax = excess;
  }

  const cess = Math.round(tax * 0.04);
  const totalTax = Math.round(tax + cess);
  return { stdDed, taxable: Math.round(taxable), baseTax: Math.round(tax), cess, totalTax };
}

function computeOldRegimeTax(
  grossSalary: number,
  hraExempt: number,
  sec80C: number,
  sec80D: number,
  nps80CCD: number
) {
  const stdDed = Math.min(grossSalary, 50000);
  const totalDeductions =
    stdDed +
    Math.max(0, hraExempt) +
    Math.min(150000, Math.max(0, sec80C)) +
    Math.min(100000, Math.max(0, sec80D)) +
    Math.min(50000, Math.max(0, nps80CCD));

  const taxable = Math.max(0, grossSalary - totalDeductions);

  let tax = 0;
  if (taxable > 250000) tax += Math.min(250000, taxable - 250000) * 0.05;
  if (taxable > 500000) tax += Math.min(500000, taxable - 500000) * 0.2;
  if (taxable > 1000000) tax += (taxable - 1000000) * 0.3;

  // Section 87A rebate under Old Regime: taxable <= 5,00,000
  if (taxable <= 500000) {
    tax = 0;
  }

  const cess = Math.round(tax * 0.04);
  const totalTax = Math.round(tax + cess);
  return {
    totalDeductions: Math.round(totalDeductions),
    taxable: Math.round(taxable),
    baseTax: Math.round(tax),
    cess,
    totalTax,
  };
}

export function TaxRegimeTool() {
  const [annualSalary, setAnnualSalary] = useState(1500000);
  const [hraExempt, setHraExempt] = useState(180000);
  const [sec80C, setSec80C] = useState(150000);
  const [sec80D, setSec80D] = useState(25000);
  const [nps80CCD, setNps80CCD] = useState(0);

  const result = useMemo(() => {
    const newR = computeNewRegimeTax(annualSalary);
    const oldR = computeOldRegimeTax(annualSalary, hraExempt, sec80C, sec80D, nps80CCD);
    const diff = oldR.totalTax - newR.totalTax;
    const better = diff > 0 ? "new" : diff < 0 ? "old" : "tie";
    return { newR, oldR, diff: Math.abs(diff), better };
  }, [annualSalary, hraExempt, sec80C, sec80D, nps80CCD]);

  return (
    <div className="grid gap-8 lg:grid-cols-12 items-start">
      {/* Inputs */}
      <div className="lg:col-span-6 m-card p-5 sm:p-7 space-y-5">
        <div className="space-y-1">
          <h2 className="text-xl font-bold text-slate-900">Salary &amp; Deductions</h2>
          <p className="text-xs sm:text-sm text-slate-500">
            Enter annual figures in ₹ to compare tax liability under both regimes.
          </p>
        </div>

        <div className="m-input-field">
          <input
            id="annualSalary"
            type="number"
            inputMode="numeric"
            value={annualSalary || ""}
            onChange={(e) => setAnnualSalary(Number(e.target.value) || 0)}
          />
          <label htmlFor="annualSalary">Annual Gross Salary (₹ / year)</label>
          <span className="m-helper-text">₹{annualSalary.toLocaleString("en-IN")} per year</span>
        </div>

        <div className="pt-2 border-t border-slate-100 space-y-3">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-700">
            <span>Old Regime Deductions (Optional)</span>
            <Link href="/rent-receipt-generator/" className="text-purple-700 hover:underline">
              Check your HRA →
            </Link>
          </div>

          <div className="grid gap-x-5 gap-y-2 sm:grid-cols-2">
            <div className="m-input-field">
              <input
                id="hraExempt"
                type="number"
                inputMode="numeric"
                value={hraExempt || ""}
                onChange={(e) => setHraExempt(Number(e.target.value) || 0)}
              />
              <label htmlFor="hraExempt">HRA Exemption (₹ / yr)</label>
            </div>

            <div className="m-input-field">
              <input
                id="sec80C"
                type="number"
                inputMode="numeric"
                value={sec80C || ""}
                onChange={(e) => setSec80C(Number(e.target.value) || 0)}
              />
              <label htmlFor="sec80C">80C (PF/PPF/ELSS, max ₹1.5L)</label>
            </div>

            <div className="m-input-field">
              <input
                id="sec80D"
                type="number"
                inputMode="numeric"
                value={sec80D || ""}
                onChange={(e) => setSec80D(Number(e.target.value) || 0)}
              />
              <label htmlFor="sec80D">80D Health Insurance (₹)</label>
            </div>

            <div className="m-input-field">
              <input
                id="nps80CCD"
                type="number"
                inputMode="numeric"
                value={nps80CCD || ""}
                onChange={(e) => setNps80CCD(Number(e.target.value) || 0)}
              />
              <label htmlFor="nps80CCD">80CCD(1B) NPS (max ₹50k)</label>
            </div>
          </div>
        </div>
      </div>

      {/* Verdict & Comparison */}
      <div className="lg:col-span-6 space-y-5">
        <div
          className={`rounded-2xl border p-5 sm:p-6 space-y-2 ${
            result.better === "new"
              ? "bg-emerald-50 border-emerald-200"
              : result.better === "old"
                ? "bg-purple-50 border-purple-200"
                : "bg-slate-50 border-slate-200"
          }`}
        >
          <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
            <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0" />
            <span>
              {result.better === "new"
                ? `New Tax Regime saves you ₹${result.diff.toLocaleString("en-IN")} per year`
                : result.better === "old"
                  ? `Old Tax Regime saves you ₹${result.diff.toLocaleString("en-IN")} per year`
                  : "Both regimes result in the exact same tax"}
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-600">
            Estimated monthly in-hand (before PF/PT):{" "}
            <strong className="text-slate-900">
              ₹
              {Math.round(
                (annualSalary - Math.min(result.newR.totalTax, result.oldR.totalTax)) / 12
              ).toLocaleString("en-IN")}
              /mo
            </strong>
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div
            className={`m-card p-5 space-y-3 ${
              result.better === "new" ? "ring-2 ring-emerald-500" : ""
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-sm font-bold text-slate-900">New Regime</span>
              {result.better === "new" && (
                <span className="rounded bg-emerald-100 px-2 py-0.5 text-[11px] font-bold text-emerald-800">
                  Better
                </span>
              )}
            </div>
            <div className="text-2xl font-extrabold text-slate-900">
              ₹{result.newR.totalTax.toLocaleString("en-IN")}
            </div>
            <div className="text-xs text-slate-500 space-y-1 border-t border-slate-100 pt-2">
              <div>Standard Deduction: ₹{result.newR.stdDed.toLocaleString("en-IN")}</div>
              <div>Taxable Income: ₹{result.newR.taxable.toLocaleString("en-IN")}</div>
              <div>4% Cess Included: ₹{result.newR.cess.toLocaleString("en-IN")}</div>
            </div>
          </div>

          <div
            className={`m-card p-5 space-y-3 ${
              result.better === "old" ? "ring-2 ring-purple-500" : ""
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-sm font-bold text-slate-900">Old Regime</span>
              {result.better === "old" && (
                <span className="rounded bg-purple-100 px-2 py-0.5 text-[11px] font-bold text-purple-800">
                  Better
                </span>
              )}
            </div>
            <div className="text-2xl font-extrabold text-slate-900">
              ₹{result.oldR.totalTax.toLocaleString("en-IN")}
            </div>
            <div className="text-xs text-slate-500 space-y-1 border-t border-slate-100 pt-2">
              <div>Total Deductions: ₹{result.oldR.totalDeductions.toLocaleString("en-IN")}</div>
              <div>Taxable Income: ₹{result.oldR.taxable.toLocaleString("en-IN")}</div>
              <div>4% Cess Included: ₹{result.oldR.cess.toLocaleString("en-IN")}</div>
            </div>
          </div>
        </div>

        <Link
          href="/rent-receipt-generator/"
          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-purple-700 hover:underline"
        >
          <span>Need rent receipts for Old Regime HRA proof? Create them here</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
