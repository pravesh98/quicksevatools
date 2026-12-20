"use client";

import { useState, useMemo, useRef, useEffect } from "react";
import { PDFDocument, StandardFonts, rgb } from "pdf-lib";
import {
  Download,
  Calculator,
  Receipt,
  AlertCircle,
  CheckCircle2,
  Eye,
  Calendar,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

const ONES = [
  "",
  "One",
  "Two",
  "Three",
  "Four",
  "Five",
  "Six",
  "Seven",
  "Eight",
  "Nine",
  "Ten",
  "Eleven",
  "Twelve",
  "Thirteen",
  "Fourteen",
  "Fifteen",
  "Sixteen",
  "Seventeen",
  "Eighteen",
  "Nineteen",
];
const TENS = ["", "", "Twenty", "Thirty", "Forty", "Fifty", "Sixty", "Seventy", "Eighty", "Ninety"];

function twoDigitWords(n: number): string {
  if (n < 20) return ONES[n];
  return TENS[Math.floor(n / 10)] + (n % 10 ? " " + ONES[n % 10] : "");
}

function numberToIndianWords(num: number): string {
  const n = Math.floor(Math.max(0, num));
  if (n === 0) return "Zero Rupees Only";
  const crore = Math.floor(n / 10000000);
  const lakh = Math.floor((n % 10000000) / 100000);
  const thousand = Math.floor((n % 100000) / 1000);
  const hundred = Math.floor((n % 1000) / 100);
  const rest = n % 100;

  const parts: string[] = [];
  if (crore) parts.push(`${twoDigitWords(crore)} Crore`);
  if (lakh) parts.push(`${twoDigitWords(lakh)} Lakh`);
  if (thousand) parts.push(`${twoDigitWords(thousand)} Thousand`);
  if (hundred) parts.push(`${ONES[hundred]} Hundred`);
  if (rest) parts.push(twoDigitWords(rest));
  return `${parts.join(" ")} Rupees Only`;
}

const MONTH_NAMES = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const PAN_REGEX = /^[A-Z]{5}[0-9]{4}[A-Z]$/;

function MonthYearSelect({
  id,
  label,
  value,
  onChange,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (ym: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);

  const [yrStr, moStr] = value.split("-");
  const curYear = Number(yrStr) || 2026;
  const curMonth = Number(moStr) || 4;
  const [viewYear, setViewYear] = useState(curYear);

  useEffect(() => {
    setViewYear(curYear);
  }, [curYear]);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, []);

  const displayValue = `${MONTH_NAMES[curMonth - 1] || "Apr"} ${curYear}`;

  return (
    <div ref={wrapRef} className="m-input-field relative">
      <button
        id={id}
        type="button"
        onClick={() => setOpen((v) => !v)}
        className={`w-full text-left flex items-center justify-between border-b-[1.5px] min-h-[46px] pt-5 pb-1.5 px-1 text-[16px] text-slate-900 transition-colors cursor-pointer ${
          open ? "border-purple-600 shadow-[0_1px_0_0_#6d28d9]" : "border-slate-300"
        }`}
      >
        <span>{displayValue}</span>
        <Calendar className="h-4 w-4 text-slate-400 shrink-0" />
      </button>
      <label htmlFor={id} className={open ? "!text-purple-600" : ""}>
        {label}
      </label>

      {open && (
        <div className="absolute left-0 right-0 sm:w-64 top-full mt-1.5 z-30 rounded-2xl border border-slate-200 bg-white p-3.5 shadow-xl space-y-3">
          <div className="flex items-center justify-between">
            <button
              type="button"
              aria-label="Previous year"
              onClick={() => setViewYear((y) => Math.max(2020, y - 1))}
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg hover:bg-slate-100 text-slate-600 cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <span className="text-sm font-bold text-slate-900">{viewYear}</span>
            <button
              type="button"
              aria-label="Next year"
              onClick={() => setViewYear((y) => Math.min(2030, y + 1))}
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg hover:bg-slate-100 text-slate-600 cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>

          <div className="grid grid-cols-3 gap-1.5">
            {MONTH_NAMES.map((m, idx) => {
              const mNum = idx + 1;
              const isSelected = viewYear === curYear && mNum === curMonth;
              return (
                <button
                  key={m}
                  type="button"
                  onClick={() => {
                    onChange(`${viewYear}-${String(mNum).padStart(2, "0")}`);
                    setOpen(false);
                  }}
                  className={`h-9 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                    isSelected
                      ? "bg-purple-600 text-white"
                      : "text-slate-700 hover:bg-purple-50 hover:text-purple-700"
                  }`}
                >
                  {m}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

function getMonthPeriodList(fromYm: string, toYm: string) {
  const [fy, fm] = fromYm.split("-").map(Number);
  const [ty, tm] = toYm.split("-").map(Number);
  if (!fy || !fm || !ty || !tm) return [];

  const start = fy * 12 + (fm - 1);
  const end = ty * 12 + (tm - 1);
  if (end < start) return [];

  const list: { label: string; startDate: string; endDate: string; ym: string }[] = [];
  const count = Math.min(24, end - start + 1);
  for (let i = 0; i < count; i++) {
    const idx = start + i;
    const year = Math.floor(idx / 12);
    const month = idx % 12; // 0-indexed
    const lastDay = new Date(year, month + 1, 0).getDate();
    const mName = MONTH_NAMES[month];
    list.push({
      ym: `${year}-${String(month + 1).padStart(2, "0")}`,
      label: `${mName} ${year}`,
      startDate: `01 ${mName} ${year}`,
      endDate: `${String(lastDay).padStart(2, "0")} ${mName} ${year}`,
    });
  }
  return list;
}

function wrapText(text: string, maxChars: number): string[] {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let current = "";
  for (const w of words) {
    if ((current + " " + w).trim().length <= maxChars) {
      current = (current + " " + w).trim();
    } else {
      if (current) lines.push(current);
      current = w;
    }
  }
  if (current) lines.push(current);
  return lines;
}

const TAB_COPY = {
  receipt: {
    badge: "Section 10(13A) • HR Proof",
    title: "Rent Receipt Generator (Printable A4 PDF)",
    desc: "Create clean monthly or consolidated rent receipts with Indian Rupee amount-in-words, Landlord PAN checks, and ₹1 revenue stamp rules.",
  },
  hra: {
    badge: "Income Tax Rule 2A",
    title: "HRA Tax Exemption Calculator (India)",
    desc: "Calculate your exact tax-exempt and taxable HRA under the Old Tax Regime with Metro (50%) vs Non-Metro (40%) 3-rule breakdown.",
  },
} as const;

export function RentReceiptTool({
  initialTab = "receipt",
  showDynamicHeader = true,
}: {
  initialTab?: "receipt" | "hra";
  showDynamicHeader?: boolean;
}) {
  const [activeTab, setActiveTab] = useState<"receipt" | "hra">(initialTab);

  // Receipt State
  const [tenantName, setTenantName] = useState("Rahul Sharma");
  const [landlordName, setLandlordName] = useState("Suresh Verma");
  const [landlordPan, setLandlordPan] = useState("");
  const [monthlyRent, setMonthlyRent] = useState(22000);
  const [address, setAddress] = useState("Flat 402, Sector 52, Noida 201301");
  const [fromMonth, setFromMonth] = useState("2026-04");
  const [toMonth, setToMonth] = useState("2026-06");
  const [paymentMode, setPaymentMode] = useState<"UPI / Bank" | "Cheque" | "Cash">("UPI / Bank");
  const [txRef, setTxRef] = useState("");
  const [receiptMode, setReceiptMode] = useState<"monthly" | "single">("monthly");
  const [generating, setGenerating] = useState(false);

  // HRA Calculator State
  const [hraPeriod, setHraPeriod] = useState<"monthly" | "annual">("monthly");
  const [basicSalary, setBasicSalary] = useState(60000);
  const [daAmount, setDaAmount] = useState(0);
  const [hraReceived, setHraReceived] = useState(24000);
  const [hraRentPaid, setHraRentPaid] = useState(22000);
  const [isMetro, setIsMetro] = useState(true);

  const periods = useMemo(() => getMonthPeriodList(fromMonth, toMonth), [fromMonth, toMonth]);
  const annualRentEstimate = monthlyRent * 12;
  const needsPan = annualRentEstimate > 100000;
  const panTrimmed = landlordPan.trim().toUpperCase();
  const panInvalid = panTrimmed.length > 0 && !PAN_REGEX.test(panTrimmed);
  const needsRevenueStamp = paymentMode === "Cash" && monthlyRent > 5000;
  const amountWords = useMemo(() => numberToIndianWords(monthlyRent), [monthlyRent]);

  const hraBreakdown = useMemo(() => {
    const mult = hraPeriod === "monthly" ? 1 : 1;
    const salaryPlusDa = Math.max(0, basicSalary + daAmount) * mult;
    const actualHra = Math.max(0, hraReceived) * mult;
    const rentPaid = Math.max(0, hraRentPaid) * mult;

    const rule1 = actualHra;
    const rule2 = (isMetro ? 0.5 : 0.4) * salaryPlusDa;
    const rule3 = Math.max(0, rentPaid - 0.1 * salaryPlusDa);

    const exempt = Math.round(Math.min(rule1, rule2, rule3));
    const taxable = Math.max(0, Math.round(actualHra - exempt));
    const annualExempt = hraPeriod === "monthly" ? exempt * 12 : exempt;
    const annualTaxable = hraPeriod === "monthly" ? taxable * 12 : taxable;

    return {
      rule1: Math.round(rule1),
      rule2: Math.round(rule2),
      rule3: Math.round(rule3),
      exempt,
      taxable,
      annualExempt,
      annualTaxable,
    };
  }, [hraPeriod, basicSalary, daAmount, hraReceived, hraRentPaid, isMetro]);

  const handleDownloadPdf = async () => {
    if (panInvalid) return;
    setGenerating(true);
    try {
      const pdfDoc = await PDFDocument.create();
      const fontBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
      const fontReg = await pdfDoc.embedFont(StandardFonts.Helvetica);

      const items =
        receiptMode === "monthly" && periods.length > 0
          ? periods.map((p, i) => ({
              receiptNo: `RR-${String(i + 1).padStart(3, "0")}`,
              date: p.endDate,
              periodText: `${p.startDate} to ${p.endDate}`,
              amount: monthlyRent,
            }))
          : [
              {
                receiptNo: "RR-001",
                date: periods[periods.length - 1]?.endDate || toMonth,
                periodText:
                  periods.length > 0
                    ? `${periods[0].startDate} to ${periods[periods.length - 1].endDate}`
                    : `${fromMonth} to ${toMonth}`,
                amount: monthlyRent * Math.max(1, periods.length || 1),
              },
            ];

      // Draw 2 receipts per A4 page (595 x 842 pt)
      for (let i = 0; i < items.length; i += 2) {
        const page = pdfDoc.addPage([595, 842]);
        const slots = [items[i], items[i + 1]].filter(Boolean);

        slots.forEach((rec, slotIdx) => {
          const topY = slotIdx === 0 ? 812 : 398;
          const boxHeight = 376;
          const bottomY = topY - boxHeight;

          // Outer card border
          page.drawRectangle({
            x: 30,
            y: bottomY,
            width: 535,
            height: boxHeight,
            borderColor: rgb(0.08, 0.45, 0.72),
            borderWidth: 1.4,
          });

          // Header band
          page.drawRectangle({
            x: 30,
            y: topY - 46,
            width: 535,
            height: 46,
            color: rgb(0.94, 0.97, 1),
          });

          page.drawText("RENT RECEIPT", {
            x: 48,
            y: topY - 30,
            size: 16,
            font: fontBold,
            color: rgb(0.05, 0.12, 0.24),
          });

          page.drawText(`Receipt No: ${rec.receiptNo}   |   Date: ${rec.date}`, {
            x: 315,
            y: topY - 28,
            size: 9.5,
            font: fontBold,
            color: rgb(0.22, 0.3, 0.42),
          });

          const wordsStr = numberToIndianWords(rec.amount);
          const bodyParagraph = `Received with thanks from ${tenantName || "Tenant"}, a sum of Rs. ${rec.amount.toLocaleString(
            "en-IN"
          )}/- (${wordsStr}) towards house rent for the property situated at ${
            address || "Property Address"
          } for the period ${rec.periodText}.`;

          const wrapped = wrapText(bodyParagraph, 78);
          let curY = topY - 76;
          for (const line of wrapped) {
            page.drawText(line, {
              x: 48,
              y: curY,
              size: 10.5,
              font: fontReg,
              color: rgb(0.1, 0.14, 0.22),
            });
            curY -= 18;
          }

          curY -= 14;
          const metaLines = [
            `Landlord Name: ${landlordName || "Landlord"}`,
            `Landlord PAN: ${
              landlordPan.trim()
                ? landlordPan.trim().toUpperCase()
                : "Not Provided (Mandatory if annual rent > Rs. 1,00,000)"
            }`,
            `Payment Mode: ${paymentMode}${txRef.trim() ? ` (Ref: ${txRef.trim()})` : ""}`,
          ];

          for (const m of metaLines) {
            page.drawText(m, {
              x: 48,
              y: curY,
              size: 10,
              font: fontReg,
              color: rgb(0.2, 0.26, 0.35),
            });
            curY -= 18;
          }

          // Revenue stamp box if Cash > 5000
          if (paymentMode === "Cash" && rec.amount > 5000) {
            page.drawRectangle({
              x: 48,
              y: bottomY + 24,
              width: 96,
              height: 52,
              borderColor: rgb(0.55, 0.6, 0.68),
              borderWidth: 1,
            });
            page.drawText("Affix Rs. 1", {
              x: 68,
              y: bottomY + 52,
              size: 8.5,
              font: fontBold,
              color: rgb(0.35, 0.4, 0.48),
            });
            page.drawText("Revenue Stamp", {
              x: 58,
              y: bottomY + 38,
              size: 8.5,
              font: fontReg,
              color: rgb(0.35, 0.4, 0.48),
            });
          }

          // Landlord signature line
          page.drawLine({
            start: { x: 385, y: bottomY + 48 },
            end: { x: 545, y: bottomY + 48 },
            thickness: 1,
            color: rgb(0.4, 0.45, 0.54),
          });
          page.drawText("Signature of Landlord", {
            x: 408,
            y: bottomY + 32,
            size: 9.5,
            font: fontBold,
            color: rgb(0.18, 0.24, 0.32),
          });
        });

        // Cut line between two receipts
        if (slots.length === 2) {
          page.drawText("- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -", {
            x: 40,
            y: 414,
            size: 9,
            font: fontReg,
            color: rgb(0.65, 0.7, 0.76),
          });
        }
      }

      const bytes = await pdfDoc.save();
      const blob = new Blob([new Uint8Array(bytes)], { type: "application/pdf" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `Rent-Receipts-${fromMonth}-to-${toMonth}.pdf`;
      a.click();
      URL.revokeObjectURL(url);
    } finally {
      setGenerating(false);
    }
  };

  const tabCopy = TAB_COPY[activeTab];

  return (
    <div className="space-y-6">
      {showDynamicHeader && (
        <header className="space-y-2.5 max-w-3xl">
          <span className="inline-block rounded-full bg-purple-50 border border-purple-200 px-3 py-1 text-xs font-semibold text-purple-700">
            {tabCopy.badge}
          </span>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 leading-tight">
            {tabCopy.title}
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">{tabCopy.desc}</p>
        </header>
      )}

      {/* Mobile-First Section Switcher */}
      <div className="flex rounded-2xl bg-slate-200/70 p-1.5 w-full sm:max-w-md">
        <button
          type="button"
          onClick={() => setActiveTab("receipt")}
          className={`flex-1 min-h-[44px] inline-flex items-center justify-center gap-2 rounded-xl py-2.5 px-3 text-sm font-semibold transition-all cursor-pointer ${
            activeTab === "receipt"
              ? "bg-white text-purple-700 shadow-sm"
              : "text-slate-600 hover:text-slate-900"
          }`}
        >
          <Receipt className="h-4 w-4 shrink-0" />
          <span>1. Rent Receipts</span>
        </button>
        <button
          type="button"
          onClick={() => setActiveTab("hra")}
          className={`flex-1 min-h-[44px] inline-flex items-center justify-center gap-2 rounded-xl py-2.5 px-3 text-sm font-semibold transition-all cursor-pointer ${
            activeTab === "hra"
              ? "bg-white text-purple-700 shadow-sm"
              : "text-slate-600 hover:text-slate-900"
          }`}
        >
          <Calculator className="h-4 w-4 shrink-0" />
          <span>2. HRA Calculator</span>
        </button>
      </div>

      {/* TAB 1: RENT RECEIPT GENERATOR */}
      {activeTab === "receipt" && (
        <div className="grid gap-8 lg:grid-cols-12 items-start">
          {/* Materialize CSS Form */}
          <div className="lg:col-span-7 m-card p-5 sm:p-7 space-y-5">
            <div className="space-y-1">
              <h2 className="text-xl font-bold text-slate-900">Your Rental Details</h2>
              <p className="text-xs sm:text-sm text-slate-500">
                Fill in your details below to generate separate monthly receipts (2 per A4 page) or a
                consolidated receipt PDF.
              </p>
            </div>

            {/* Mode Chips */}
            <div className="space-y-2">
              <div className="text-xs font-semibold text-slate-600">Receipt Format</div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setReceiptMode("monthly")}
                  className={`m-chip ${receiptMode === "monthly" ? "active" : ""}`}
                >
                  Monthly Receipts ({periods.length || 1} separate)
                </button>
                <button
                  type="button"
                  onClick={() => setReceiptMode("single")}
                  className={`m-chip ${receiptMode === "single" ? "active" : ""}`}
                >
                  Single Consolidated Receipt
                </button>
              </div>
            </div>

            <div className="grid gap-x-5 gap-y-2 sm:grid-cols-2">
              <div className="m-input-field">
                <input
                  id="tenantName"
                  type="text"
                  value={tenantName}
                  onChange={(e) => setTenantName(e.target.value)}
                  placeholder="e.g. Rahul Sharma"
                />
                <label htmlFor="tenantName">Tenant Full Name</label>
              </div>

              <div className="m-input-field">
                <input
                  id="landlordName"
                  type="text"
                  value={landlordName}
                  onChange={(e) => setLandlordName(e.target.value)}
                  placeholder="e.g. Suresh Verma"
                />
                <label htmlFor="landlordName">Landlord Full Name</label>
              </div>

              <div className="m-input-field">
                <input
                  id="monthlyRent"
                  type="number"
                  inputMode="numeric"
                  value={monthlyRent || ""}
                  onChange={(e) => setMonthlyRent(Number(e.target.value) || 0)}
                  placeholder="22000"
                />
                <label htmlFor="monthlyRent">Monthly Rent (₹)</label>
                <span className="m-helper-text">{amountWords}</span>
              </div>

              <div className="m-input-field">
                <input
                  id="landlordPan"
                  type="text"
                  maxLength={10}
                  value={landlordPan}
                  onChange={(e) =>
                    setLandlordPan(e.target.value.replace(/[^a-zA-Z0-9]/g, "").toUpperCase())
                  }
                  placeholder="ABCDE1234F"
                  className={`uppercase ${panInvalid ? "!border-rose-500" : ""}`}
                />
                <label htmlFor="landlordPan" className={panInvalid ? "!text-rose-600" : ""}>
                  Landlord PAN {needsPan ? "(Required > ₹1L/yr)" : "(Optional)"}
                </label>
                {panInvalid && (
                  <span className="m-helper-text !text-rose-600">
                    Enter valid 10-char PAN (e.g. ABCDE1234F)
                  </span>
                )}
              </div>

              <MonthYearSelect
                id="fromMonth"
                label="From Month"
                value={fromMonth}
                onChange={setFromMonth}
              />

              <MonthYearSelect
                id="toMonth"
                label="To Month"
                value={toMonth}
                onChange={setToMonth}
              />
            </div>

            <div className="m-input-field">
              <input
                id="address"
                type="text"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="Flat No, Building, Locality, City, PIN"
              />
              <label htmlFor="address">Rented Property Full Address</label>
            </div>

            <div className="space-y-2 pt-1">
              <div className="text-xs font-semibold text-slate-600">Payment Mode</div>
              <div className="grid grid-cols-3 gap-2">
                {(["UPI / Bank", "Cheque", "Cash"] as const).map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => setPaymentMode(mode)}
                    className={`m-chip !px-2 ${paymentMode === mode ? "active" : ""}`}
                  >
                    {mode}
                  </button>
                ))}
              </div>
            </div>

            {paymentMode !== "Cash" && (
              <div className="m-input-field">
                <input
                  id="txRef"
                  type="text"
                  value={txRef}
                  onChange={(e) => setTxRef(e.target.value)}
                  placeholder="Optional UTR / Cheque No."
                />
                <label htmlFor="txRef">Transaction / UTR / Cheque Reference (Optional)</label>
              </div>
            )}

            {/* Smart Compliance Alerts */}
            {needsPan && !landlordPan.trim() && (
              <div className="flex items-start gap-2.5 rounded-xl bg-amber-50 border border-amber-200 p-3.5 text-xs text-amber-900">
                <AlertCircle className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
                <span>
                  Your annual rent is <strong>₹{annualRentEstimate.toLocaleString("en-IN")}</strong>{" "}
                  (above ₹1,00,000/year). HR and Income Tax require your landlord&apos;s PAN for HRA
                  claims.
                </span>
              </div>
            )}

            {needsRevenueStamp && (
              <div className="flex items-start gap-2.5 rounded-xl bg-purple-50 border border-purple-200 p-3.5 text-xs text-purple-900">
                <CheckCircle2 className="h-4 w-4 text-purple-600 shrink-0 mt-0.5" />
                <span>
                  Since cash rent exceeds ₹5,000, we&apos;ve included a{" "}
                  <strong>₹1 Revenue Stamp</strong> box on each receipt PDF.
                </span>
              </div>
            )}

            <div className="pt-2 flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={handleDownloadPdf}
                disabled={generating || panInvalid}
                className="m-btn w-full sm:w-auto whitespace-nowrap"
              >
                <Download className="h-4 w-4 shrink-0" />
                <span>
                  {generating
                    ? "Preparing PDF..."
                    : receiptMode === "monthly"
                      ? `Download PDF (${periods.length || 1} Receipt${(periods.length || 1) > 1 ? "s" : ""})`
                      : "Download Receipt PDF"}
                </span>
              </button>
            </div>
          </div>

          {/* Live Receipt Preview */}
          <div className="lg:col-span-5 space-y-3">
            <div className="flex items-center gap-2 text-sm font-bold text-slate-800 px-1">
              <Eye className="h-4 w-4 text-purple-600" />
              <span>Live Receipt Preview (Sample #1)</span>
            </div>

            <div className="m-card overflow-hidden border-2 border-purple-600/80">
              <div className="bg-purple-50 px-5 py-3 flex flex-wrap items-center justify-between gap-2 border-b border-purple-100">
                <span className="font-extrabold tracking-wide text-slate-900 text-sm">
                  RENT RECEIPT
                </span>
                <span className="text-xs font-semibold text-slate-600">
                  RR-001 • {periods[0]?.endDate || toMonth}
                </span>
              </div>

              <div className="p-5 space-y-4 text-xs sm:text-sm text-slate-700 leading-relaxed">
                <p>
                  Received with thanks from{" "}
                  <strong className="text-slate-900">{tenantName || "Tenant"}</strong>, a sum of{" "}
                  <strong className="text-slate-900">
                    ₹{monthlyRent.toLocaleString("en-IN")}/-
                  </strong>{" "}
                  <span className="text-slate-500">({amountWords})</span> towards house rent for the
                  property at{" "}
                  <strong className="text-slate-900">{address || "Property Address"}</strong> for the
                  period{" "}
                  <strong className="text-slate-900">
                    {periods[0] ? `${periods[0].startDate} to ${periods[0].endDate}` : `${fromMonth} to ${toMonth}`}
                  </strong>
                  .
                </p>

                <div className="rounded-xl bg-slate-50 p-3.5 space-y-1 text-xs text-slate-600 border border-slate-200">
                  <div>
                    <strong>Landlord:</strong> {landlordName || "Landlord"}
                  </div>
                  <div>
                    <strong>Landlord PAN:</strong>{" "}
                    {landlordPan.trim() ? landlordPan.toUpperCase() : "Not Provided"}
                  </div>
                  <div>
                    <strong>Payment Mode:</strong> {paymentMode}
                    {txRef.trim() ? ` (${txRef.trim()})` : ""}
                  </div>
                </div>

                <div className="flex items-end justify-between pt-3">
                  {needsRevenueStamp ? (
                    <div className="border border-dashed border-slate-400 rounded px-3 py-2 text-[10px] text-center text-slate-500">
                      Affix ₹1
                      <br />
                      Revenue Stamp
                    </div>
                  ) : (
                    <div className="text-[11px] text-emerald-700 font-medium">
                      No revenue stamp needed for {paymentMode === "Cash" ? "≤ ₹5,000" : paymentMode}
                    </div>
                  )}

                  <div className="text-right">
                    <div className="w-32 border-b border-slate-400 mb-1" />
                    <div className="text-[11px] font-semibold text-slate-700">
                      Signature of Landlord
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: HRA EXEMPTION CALCULATOR */}
      {activeTab === "hra" && (
        <div className="grid gap-8 lg:grid-cols-12 items-start">
          <div className="lg:col-span-6 m-card p-5 sm:p-7 space-y-5">
            <div className="space-y-1">
              <h2 className="text-xl font-bold text-slate-900">Calculate Your HRA Tax Exemption</h2>
              <p className="text-xs sm:text-sm text-slate-500">
                Follows Rule 2A of the Indian Income Tax Act (Old Tax Regime).
              </p>
            </div>

            {/* Monthly vs Annual Chips */}
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setHraPeriod("monthly")}
                className={`m-chip ${hraPeriod === "monthly" ? "active" : ""}`}
              >
                Enter Monthly Figures
              </button>
              <button
                type="button"
                onClick={() => setHraPeriod("annual")}
                className={`m-chip ${hraPeriod === "annual" ? "active" : ""}`}
              >
                Enter Annual Figures
              </button>
            </div>

            <div className="grid gap-x-5 gap-y-2 sm:grid-cols-2">
              <div className="m-input-field">
                <input
                  id="basicSalary"
                  type="number"
                  inputMode="numeric"
                  value={basicSalary || ""}
                  onChange={(e) => setBasicSalary(Number(e.target.value) || 0)}
                />
                <label htmlFor="basicSalary">
                  Basic Salary ({hraPeriod === "monthly" ? "₹/month" : "₹/year"})
                </label>
              </div>

              <div className="m-input-field">
                <input
                  id="daAmount"
                  type="number"
                  inputMode="numeric"
                  value={daAmount || ""}
                  onChange={(e) => setDaAmount(Number(e.target.value) || 0)}
                  placeholder="0"
                />
                <label htmlFor="daAmount">Dearness Allowance / DA (₹)</label>
              </div>

              <div className="m-input-field">
                <input
                  id="hraReceived"
                  type="number"
                  inputMode="numeric"
                  value={hraReceived || ""}
                  onChange={(e) => setHraReceived(Number(e.target.value) || 0)}
                />
                <label htmlFor="hraReceived">
                  HRA Received ({hraPeriod === "monthly" ? "₹/month" : "₹/year"})
                </label>
              </div>

              <div className="m-input-field">
                <input
                  id="hraRentPaid"
                  type="number"
                  inputMode="numeric"
                  value={hraRentPaid || ""}
                  onChange={(e) => setHraRentPaid(Number(e.target.value) || 0)}
                />
                <label htmlFor="hraRentPaid">
                  Total Rent Paid ({hraPeriod === "monthly" ? "₹/month" : "₹/year"})
                </label>
              </div>
            </div>

            <div className="space-y-2 pt-1">
              <div className="text-xs font-semibold text-slate-600">Where do you live?</div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setIsMetro(true)}
                  className={`m-chip ${isMetro ? "active" : ""}`}
                >
                  Metro (Delhi, Mumbai, Kolkata, Chennai — 50%)
                </button>
                <button
                  type="button"
                  onClick={() => setIsMetro(false)}
                  className={`m-chip ${!isMetro ? "active" : ""}`}
                >
                  Non-Metro (Other Cities — 40%)
                </button>
              </div>
            </div>
          </div>

          {/* 3-Rule Breakdown */}
          <div className="lg:col-span-6 m-card p-5 sm:p-7 space-y-5">
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-4">
                <div className="text-xs font-semibold text-emerald-800">
                  Tax-Exempt HRA ({hraPeriod === "monthly" ? "Monthly" : "Annual"})
                </div>
                <div className="text-2xl sm:text-3xl font-extrabold text-emerald-900 mt-1">
                  ₹{hraBreakdown.exempt.toLocaleString("en-IN")}
                </div>
                <div className="text-xs text-emerald-700 mt-1">
                  ₹{hraBreakdown.annualExempt.toLocaleString("en-IN")} / year
                </div>
              </div>

              <div className="rounded-xl bg-amber-50 border border-amber-200 p-4">
                <div className="text-xs font-semibold text-amber-800">
                  Taxable HRA ({hraPeriod === "monthly" ? "Monthly" : "Annual"})
                </div>
                <div className="text-2xl sm:text-3xl font-extrabold text-amber-900 mt-1">
                  ₹{hraBreakdown.taxable.toLocaleString("en-IN")}
                </div>
                <div className="text-xs text-amber-700 mt-1">
                  ₹{hraBreakdown.annualTaxable.toLocaleString("en-IN")} / year
                </div>
              </div>
            </div>

            <div className="space-y-2.5">
              <h3 className="text-sm font-bold text-slate-900">
                How It Was Calculated (Lowest of 3 Rules)
              </h3>
              <div className="divide-y divide-slate-100 rounded-xl border border-slate-200 text-xs sm:text-sm">
                {[
                  { label: "1. Actual HRA received from employer", val: hraBreakdown.rule1 },
                  {
                    label: `2. ${isMetro ? "50%" : "40%"} of (Basic + DA)`,
                    val: hraBreakdown.rule2,
                  },
                  { label: "3. Rent paid minus 10% of (Basic + DA)", val: hraBreakdown.rule3 },
                ].map((row) => {
                  const isLowest = row.val === hraBreakdown.exempt;
                  return (
                    <div
                      key={row.label}
                      className={`flex items-center justify-between px-4 py-3 ${
                        isLowest ? "bg-emerald-50/70 font-semibold text-emerald-900" : "text-slate-700"
                      }`}
                    >
                      <span>{row.label}</span>
                      <span>
                        ₹{row.val.toLocaleString("en-IN")}
                        {isLowest ? " (Lowest)" : ""}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            <p className="text-xs text-slate-500 leading-relaxed">
              <strong>Note:</strong> HRA tax exemption is available only under the{" "}
              <strong>Old Tax Regime</strong>. Under the New Tax Regime, HRA received is fully
              taxable.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
