"use client";

import { useState, useMemo } from "react";

export function SipTool() {
  const [mode, setMode] = useState<"sip" | "lumpsum">("sip");
  const [amount, setAmount] = useState(10000);
  const [rate, setRate] = useState(12);
  const [years, setYears] = useState(10);

  const calc = useMemo(() => {
    const P = Math.max(0, amount);
    const y = Math.max(1, years);
    const annualR = Math.max(0, rate) / 100;

    let invested = 0;
    let totalValue = 0;

    if (mode === "sip") {
      const n = y * 12;
      const i = annualR / 12;
      invested = P * n;
      if (i === 0) {
        totalValue = invested;
      } else {
        totalValue = P * ((Math.pow(1 + i, n) - 1) / i) * (1 + i);
      }
    } else {
      invested = P;
      totalValue = P * Math.pow(1 + annualR, y);
    }

    const estReturns = Math.max(0, totalValue - invested);
    const investedPct = totalValue > 0 ? Math.round((invested / totalValue) * 100) : 100;

    return {
      invested: Math.round(invested),
      estReturns: Math.round(estReturns),
      totalValue: Math.round(totalValue),
      investedPct,
      returnsPct: 100 - investedPct,
    };
  }, [mode, amount, rate, years]);

  return (
    <div className="grid gap-8 lg:grid-cols-12 items-start">
      <div className="lg:col-span-6 m-card p-5 sm:p-7 space-y-5">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => {
              setMode("sip");
              setAmount(10000);
            }}
            className={`m-chip ${mode === "sip" ? "active" : ""}`}
          >
            Monthly SIP
          </button>
          <button
            type="button"
            onClick={() => {
              setMode("lumpsum");
              setAmount(100000);
            }}
            className={`m-chip ${mode === "lumpsum" ? "active" : ""}`}
          >
            One-Time Lumpsum
          </button>
        </div>

        <div className="m-input-field">
          <input
            id="sipAmount"
            type="number"
            inputMode="numeric"
            value={amount || ""}
            onChange={(e) => setAmount(Number(e.target.value) || 0)}
          />
          <label htmlFor="sipAmount">
            {mode === "sip" ? "Monthly SIP Amount (₹)" : "Lumpsum Investment (₹)"}
          </label>
          <span className="m-helper-text">₹{amount.toLocaleString("en-IN")}</span>
        </div>

        <div className="grid gap-x-5 gap-y-2 sm:grid-cols-2">
          <div className="m-input-field">
            <input
              id="sipRate"
              type="number"
              step="0.5"
              inputMode="decimal"
              value={rate || ""}
              onChange={(e) => setRate(Number(e.target.value) || 0)}
            />
            <label htmlFor="sipRate">Expected Return (% p.a.)</label>
          </div>

          <div className="m-input-field">
            <input
              id="sipYears"
              type="number"
              inputMode="numeric"
              value={years || ""}
              onChange={(e) => setYears(Math.min(50, Number(e.target.value) || 1))}
            />
            <label htmlFor="sipYears">Time Period (Years)</label>
          </div>
        </div>
      </div>

      {/* Results Card */}
      <div className="lg:col-span-6 m-card p-5 sm:p-7 space-y-5">
        <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-4 sm:p-5">
          <div className="text-xs font-semibold text-emerald-800">Estimated Future Value</div>
          <div className="text-3xl sm:text-4xl font-extrabold text-emerald-950 mt-1">
            ₹{calc.totalValue.toLocaleString("en-IN")}
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex justify-between text-xs font-semibold text-slate-600">
            <span>Invested ({calc.investedPct}%)</span>
            <span>Est. Returns ({calc.returnsPct}%)</span>
          </div>
          <div className="h-3 w-full rounded-full bg-emerald-500 overflow-hidden">
            <div
              className="h-full bg-slate-400 transition-all"
              style={{ width: `${calc.investedPct}%` }}
            />
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 text-xs sm:text-sm">
          <div className="rounded-xl bg-slate-50 border border-slate-200 p-3.5">
            <div className="text-slate-500">Total Invested</div>
            <div className="font-bold text-slate-900 mt-0.5">
              ₹{calc.invested.toLocaleString("en-IN")}
            </div>
          </div>
          <div className="rounded-xl bg-emerald-50/70 border border-emerald-200 p-3.5">
            <div className="text-emerald-800">Wealth Gained</div>
            <div className="font-bold text-emerald-950 mt-0.5">
              ₹{calc.estReturns.toLocaleString("en-IN")}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
