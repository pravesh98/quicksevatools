"use client";

import { useState, useMemo } from "react";
import { PDFDocument, StandardFonts, rgb } from "pdf-lib";
import { Download, Calculator } from "lucide-react";

export function RentReceiptTool() {
  const [tenantName, setTenantName] = useState("Rahul Sharma");
  const [landlordName, setLandlordName] = useState("Suresh Verma");
  const [landlordPan, setLandlordPan] = useState("");
  const [monthlyRent, setMonthlyRent] = useState(22000);
  const [address, setAddress] = useState("Flat 402, Sector 52, Noida, UP 201301");
  const [fromMonth, setFromMonth] = useState("2026-04");
  const [toMonth, setToMonth] = useState("2026-06");
  const [generating, setGenerating] = useState(false);

  // HRA Calculator state
  const [basicSalary, setBasicSalary] = useState(60000);
  const [hraReceived, setHraReceived] = useState(24000);
  const [isMetro, setIsMetro] = useState(true);

  const hraExemption = useMemo(() => {
    const actualHra = Math.max(0, hraReceived);
    const rentOver10Pct = Math.max(0, monthlyRent - 0.1 * basicSalary);
    const pctLimit = (isMetro ? 0.5 : 0.4) * basicSalary;
    return Math.round(Math.min(actualHra, rentOver10Pct, pctLimit));
  }, [basicSalary, hraReceived, monthlyRent, isMetro]);

  const handleDownloadPdf = async () => {
    setGenerating(true);
    try {
      const pdfDoc = await PDFDocument.create();
      const page = pdfDoc.addPage([595, 420]);
      const fontBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
      const fontReg = await pdfDoc.embedFont(StandardFonts.Helvetica);

      page.drawRectangle({
        x: 24,
        y: 24,
        width: 547,
        height: 372,
        borderColor: rgb(0.08, 0.45, 0.72),
        borderWidth: 1.5,
      });

      page.drawText("RENT RECEIPT", {
        x: 44,
        y: 360,
        size: 18,
        font: fontBold,
        color: rgb(0.06, 0.09, 0.16),
      });
      page.drawText(`Period: ${fromMonth} to ${toMonth}`, {
        x: 380,
        y: 362,
        size: 10,
        font: fontReg,
        color: rgb(0.3, 0.35, 0.42),
      });

      const lines = [
        `Received with thanks from ${tenantName || "Tenant"}, a sum of Rs. ${monthlyRent.toLocaleString("en-IN")}/- per month`,
        `towards house rent for the property situated at:`,
        `${address || "Property Address"}`,
        ``,
        `Landlord Name: ${landlordName || "Landlord"}`,
        landlordPan ? `Landlord PAN: ${landlordPan.toUpperCase()}` : `Landlord PAN: Not Applicable (Annual rent <= Rs. 1,00,000 if applicable)`,
        `Payment Mode: Bank Transfer / UPI`,
      ];

      let y = 310;
      for (const line of lines) {
        page.drawText(line, { x: 44, y, size: 11, font: fontReg, color: rgb(0.12, 0.16, 0.23) });
        y -= 24;
      }

      page.drawText("Signature of Landlord", {
        x: 420,
        y: 70,
        size: 10,
        font: fontBold,
        color: rgb(0.2, 0.25, 0.33),
      });
      page.drawText("(Revenue Stamp if cash > Rs. 5,000)", {
        x: 385,
        y: 54,
        size: 8,
        font: fontReg,
        color: rgb(0.45, 0.5, 0.58),
      });

      const bytes = await pdfDoc.save();
      const blob = new Blob([new Uint8Array(bytes)], { type: "application/pdf" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `Rent-Receipt-${fromMonth}-to-${toMonth}.pdf`;
      a.click();
      URL.revokeObjectURL(url);
    } finally {
      setGenerating(false);
    }
  };

  return (
    <div className="grid gap-8 lg:grid-cols-5">
      {/* Receipt Form */}
      <div className="lg:col-span-3 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-4">
        <h2 className="text-lg font-bold text-slate-900">Rent Receipt Details</h2>
        <div className="grid gap-4 sm:grid-cols-2 text-sm">
          <label className="space-y-1">
            <span className="text-xs font-semibold text-slate-600">Tenant Full Name</span>
            <input
              value={tenantName}
              onChange={(e) => setTenantName(e.target.value)}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 focus:border-sky-500 focus:outline-none"
            />
          </label>
          <label className="space-y-1">
            <span className="text-xs font-semibold text-slate-600">Landlord Full Name</span>
            <input
              value={landlordName}
              onChange={(e) => setLandlordName(e.target.value)}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 focus:border-sky-500 focus:outline-none"
            />
          </label>
          <label className="space-y-1">
            <span className="text-xs font-semibold text-slate-600">Monthly Rent (₹)</span>
            <input
              type="number"
              value={monthlyRent}
              onChange={(e) => setMonthlyRent(Number(e.target.value) || 0)}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 focus:border-sky-500 focus:outline-none"
            />
          </label>
          <label className="space-y-1">
            <span className="text-xs font-semibold text-slate-600">Landlord PAN (Required if rent &gt; ₹1L/yr)</span>
            <input
              value={landlordPan}
              placeholder="ABCDE1234F"
              onChange={(e) => setLandlordPan(e.target.value)}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 uppercase focus:border-sky-500 focus:outline-none"
            />
          </label>
          <label className="space-y-1">
            <span className="text-xs font-semibold text-slate-600">From Month</span>
            <input
              type="month"
              value={fromMonth}
              onChange={(e) => setFromMonth(e.target.value)}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 focus:border-sky-500 focus:outline-none"
            />
          </label>
          <label className="space-y-1">
            <span className="text-xs font-semibold text-slate-600">To Month</span>
            <input
              type="month"
              value={toMonth}
              onChange={(e) => setToMonth(e.target.value)}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 focus:border-sky-500 focus:outline-none"
            />
          </label>
        </div>
        <label className="block space-y-1 text-sm">
          <span className="text-xs font-semibold text-slate-600">Rented Property Address</span>
          <input
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            className="w-full rounded-lg border border-slate-300 px-3 py-2 focus:border-sky-500 focus:outline-none"
          />
        </label>

        <button
          type="button"
          onClick={handleDownloadPdf}
          disabled={generating}
          className="inline-flex items-center gap-2 rounded-xl bg-sky-600 hover:bg-sky-700 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors cursor-pointer"
        >
          <Download className="h-4 w-4" />
          <span>{generating ? "Generating PDF..." : "Download Rent Receipt PDF"}</span>
        </button>
      </div>

      {/* HRA Calculator */}
      <div className="lg:col-span-2 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-4">
        <div className="flex items-center gap-2">
          <Calculator className="h-5 w-5 text-sky-600" />
          <h2 className="text-lg font-bold text-slate-900">HRA Exemption Estimator</h2>
        </div>
        <div className="space-y-3 text-sm">
          <label className="block space-y-1">
            <span className="text-xs font-semibold text-slate-600">Monthly Basic + DA (₹)</span>
            <input
              type="number"
              value={basicSalary}
              onChange={(e) => setBasicSalary(Number(e.target.value) || 0)}
              className="w-full rounded-lg border border-slate-300 px-3 py-2"
            />
          </label>
          <label className="block space-y-1">
            <span className="text-xs font-semibold text-slate-600">Monthly HRA Received (₹)</span>
            <input
              type="number"
              value={hraReceived}
              onChange={(e) => setHraReceived(Number(e.target.value) || 0)}
              className="w-full rounded-lg border border-slate-300 px-3 py-2"
            />
          </label>
          <label className="flex items-center gap-2 text-xs font-medium text-slate-700 pt-1">
            <input
              type="checkbox"
              checked={isMetro}
              onChange={(e) => setIsMetro(e.target.checked)}
              className="rounded border-slate-300 text-sky-600"
            />
            <span>Metro City (Delhi, Mumbai, Kolkata, Chennai — 50% limit)</span>
          </label>
        </div>

        <div className="rounded-xl bg-sky-50 border border-sky-200 p-4 space-y-1">
          <div className="text-xs font-semibold text-sky-800">Estimated Monthly Tax-Exempt HRA</div>
          <div className="text-2xl font-extrabold text-sky-900">
            ₹{hraExemption.toLocaleString("en-IN")} / mo
          </div>
          <div className="text-xs text-sky-700">
            ₹{(hraExemption * 12).toLocaleString("en-IN")} / year
          </div>
        </div>
      </div>
    </div>
  );
}
