"use client";

import { useState, useMemo } from "react";

const LOAN_PRESETS = [
  { id: "home", label: "Home 8.5%", amount: 3500000, rate: 8.5, years: 20 },
  { id: "car", label: "Car 9.2%", amount: 800000, rate: 9.2, years: 5 },
  { id: "personal", label: "Personal 11.5%", amount: 300000, rate: 11.5, years: 3 },
];

export function EmiTool() {
  const [presetId, setPresetId] = useState("home");
  const [principal, setPrincipal] = useState(3500000);
  const [annualRate, setAnnualRate] = useState(8.5);
  const [years, setYears] = useState(20);

  const selectPreset = (id: string) => {
    setPresetId(id);
    const p = LOAN_PRESETS.find((x) => x.id === id);
    if (p) {
      setPrincipal(p.amount);
      setAnnualRate(p.rate);
      setYears(p.years);
    }
  };

  const calc = useMemo(() => {
    const P = Math.max(0, principal);
    const n = Math.max(1, Math.round(years * 12));
    const r = Math.max(0, annualRate) / 12 / 100;

    let emi = 0;
    if (r === 0) {
      emi = P / n;
    } else {
      const pow = Math.pow(1 + r, n);
      emi = (P * r * pow) / (pow - 1);
    }

    const totalPayment = emi * n;
    const totalInterest = Math.max(0, totalPayment - P);
    const principalPct = totalPayment > 0 ? Math.round((P / totalPayment) * 100) : 100;

    return {
      emi: Math.round(emi),
      totalPayment: Math.round(totalPayment),
      totalInterest: Math.round(totalInterest),
      principalPct,
      interestPct: 100 - principalPct,
    };
  }, [principal, annualRate, years]);

  return (
    <div className="grid gap-8 lg:grid-cols-12 items-start">
      <div className="lg:col-span-6 m-card p-5 sm:p-7 space-y-5">
        <div className="space-y-2">
          <div className="text-xs font-semibold text-slate-600">Loan Type</div>
          <div className="grid grid-cols-3 gap-2">
            {LOAN_PRESETS.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => selectPreset(p.id)}
                className={`m-chip !px-2 text-xs ${presetId === p.id ? "active" : ""}`}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>

        <div className="m-input-field">
          <input
            id="loanAmount"
            type="number"
            inputMode="numeric"
            value={principal || ""}
            onChange={(e) => setPrincipal(Number(e.target.value) || 0)}
          />
          <label htmlFor="loanAmount">Loan Amount (₹)</label>
          <span className="m-helper-text">₹{principal.toLocaleString("en-IN")}</span>
        </div>

        <div className="grid gap-x-5 gap-y-2 sm:grid-cols-2">
          <div className="m-input-field">
            <input
              id="interestRate"
              type="number"
              step="0.1"
              inputMode="decimal"
              value={annualRate || ""}
              onChange={(e) => setAnnualRate(Number(e.target.value) || 0)}
            />
            <label htmlFor="interestRate">Interest Rate (% p.a.)</label>
          </div>

          <div className="m-input-field">
            <input
              id="loanTenure"
              type="number"
              inputMode="numeric"
              value={years || ""}
              onChange={(e) => setYears(Math.min(40, Number(e.target.value) || 1))}
            />
            <label htmlFor="loanTenure">Tenure (Years)</label>
          </div>
        </div>
      </div>

      {/* Clean Results Card */}
      <div className="lg:col-span-6 m-card p-5 sm:p-7 space-y-5">
        <div className="rounded-xl bg-purple-50 border border-purple-200 p-4 sm:p-5">
          <div className="text-xs font-semibold text-purple-800">Monthly Loan EMI</div>
          <div className="text-3xl sm:text-4xl font-extrabold text-purple-950 mt-1">
            ₹{calc.emi.toLocaleString("en-IN")}
            <span className="text-sm font-semibold text-purple-700"> / mo</span>
          </div>
        </div>

        {/* Visual Principal vs Interest Bar */}
        <div className="space-y-2">
          <div className="flex justify-between text-xs font-semibold text-slate-600">
            <span>Principal ({calc.principalPct}%)</span>
            <span>Interest ({calc.interestPct}%)</span>
          </div>
          <div className="h-3 w-full rounded-full bg-amber-200 overflow-hidden">
            <div
              className="h-full bg-purple-600 transition-all"
              style={{ width: `${calc.principalPct}%` }}
            />
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-3 text-xs sm:text-sm">
          <div className="rounded-xl bg-slate-50 border border-slate-200 p-3.5">
            <div className="text-slate-500">Principal</div>
            <div className="font-bold text-slate-900 mt-0.5">
              ₹{principal.toLocaleString("en-IN")}
            </div>
          </div>
          <div className="rounded-xl bg-amber-50/70 border border-amber-200 p-3.5">
            <div className="text-amber-800">Total Interest</div>
            <div className="font-bold text-amber-950 mt-0.5">
              ₹{calc.totalInterest.toLocaleString("en-IN")}
            </div>
          </div>
          <div className="rounded-xl bg-slate-50 border border-slate-200 p-3.5">
            <div className="text-slate-500">Total Payable</div>
            <div className="font-bold text-slate-900 mt-0.5">
              ₹{calc.totalPayment.toLocaleString("en-IN")}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
