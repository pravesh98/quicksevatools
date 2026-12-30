#!/usr/bin/env node
/**
 * Automatically fetches the latest Civil Services (Prelims & Mains) official PDFs
 * from upsc.gov.in and updates src/data/officialPapers.json.
 * Also checks official State PCS portals for availability.
 */

import fs from "node:fs";
import path from "node:path";

const OUT_PATH = path.resolve(process.cwd(), "src/data/officialPapers.json");
const UPSC_URLS = [
  "https://www.upsc.gov.in/examinations/previous-question-papers",
  "https://www.upsc.gov.in/archived-exam-documents/question-papers/",
];

const STATE_PORTALS = [
  { examId: "uppcs", url: "https://uppsc.up.nic.in" },
  { examId: "bpsc", url: "https://bpsc.bihar.gov.in" },
  { examId: "hcs", url: "https://hpsc.gov.in" },
  { examId: "wbcs", url: "https://psc.wb.gov.in" },
  { examId: "hpas", url: "https://hppsc.hp.gov.in" },
];

function mapMainsPaper(title) {
  const t = title.toLowerCase();
  if (t.includes("essay")) return "Essay";
  if (t.includes("paper - iv") || t.includes("paper-iv")) return "GS-IV";
  if (t.includes("paper - iii") || t.includes("paper-iii")) return "GS-III";
  if (t.includes("paper - ii") || t.includes("paper-ii")) return "GS-II";
  if (t.includes("paper - i") || t.includes("paper-i")) return "GS-I";
  return null;
}

function formatShortPdfLabel(isPrelims, title, paper, url = "") {
  const lower = `${title} ${url}`.toLowerCase();
  if (isPrelims) {
    if (
      lower.includes("paper - ii") ||
      lower.includes("paper-ii") ||
      lower.includes("paper ii") ||
      lower.includes("gs-ii") ||
      lower.includes("csat")
    ) {
      return "CSAT (Paper-II) PDF";
    }
    return "GS Paper-I PDF";
  }
  return paper ? `${paper} Official PDF` : "Official Paper PDF";
}

async function fetchUpscOfficialPdfs() {
  const byUrl = new Map();

  for (const targetUrl of UPSC_URLS) {
    const res = await fetch(targetUrl, {
      headers: {
        "User-Agent": "Mozilla/5.0",
        Accept: "text/html,application/xhtml+xml",
      },
    });
    if (!res.ok) {
      console.warn(`UPSC fetch warning for ${targetUrl}: ${res.status}`);
      continue;
    }
    const html = await res.text();
    const unescaped = html.replace(/\\"/g, '"');

    const examRegex =
      /"examName":"([^"]*Civil Services[^"]*)","year":"(\d{4})","documents":\[(.*?)\]/g;
    let match;
    while ((match = examRegex.exec(unescaped)) !== null) {
      const examName = match[1];
      const year = Number(match[2]);
      const docsChunk = match[3];
      const isPrelims = examName.toLowerCase().includes("preliminary");
      const isMains = examName.toLowerCase().includes("main");
      if (!isPrelims && !isMains) continue;

      const docRegex = /"title":"([^"]+)".*?"url":"([^"]+\.pdf)"/g;
      let docMatch;
      while ((docMatch = docRegex.exec(docsChunk)) !== null) {
        const title = docMatch[1].trim();
        const url = docMatch[2].trim();
        const lower = title.toLowerCase();
        if (
          !lower.includes("general studies") &&
          !lower.includes("essay") &&
          !lower.includes("csat")
        ) {
          continue;
        }
        const paper = isMains ? mapMainsPaper(title) : undefined;
        if (!byUrl.has(url)) {
          byUrl.set(url, {
            examId: "upsc",
            stage: isPrelims ? "prelims" : "mains",
            year,
            ...(paper ? { paper } : {}),
            label: formatShortPdfLabel(isPrelims, title, paper, url),
            url,
          });
        }
      }
    }
  }
  return Array.from(byUrl.values()).sort((a, b) => b.year - a.year);
}

async function checkStatePortals() {
  const statuses = [];
  for (const portal of STATE_PORTALS) {
    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 8000);
      const res = await fetch(portal.url, {
        method: "HEAD",
        signal: controller.signal,
        headers: { "User-Agent": "Mozilla/5.0" },
      });
      clearTimeout(timeout);
      statuses.push({ examId: portal.examId, url: portal.url, ok: res.ok, status: res.status });
    } catch {
      statuses.push({ examId: portal.examId, url: portal.url, ok: false, status: 0 });
    }
  }
  return statuses;
}

async function main() {
  const existing = fs.existsSync(OUT_PATH)
    ? JSON.parse(fs.readFileSync(OUT_PATH, "utf8"))
    : { upscPdfs: [], statePortalChecks: [] };

  let upscPdfs = existing.upscPdfs || [];
  try {
    const fresh = await fetchUpscOfficialPdfs();
    if (fresh.length > 0) {
      upscPdfs = fresh;
      console.log(`Synced ${fresh.length} official UPSC PDF entries.`);
    } else {
      console.warn("No UPSC PDF entries parsed; keeping existing list.");
    }
  } catch (err) {
    console.warn("UPSC sync warning:", err.message);
  }

  const statePortalChecks = await checkStatePortals();
  const payload = {
    lastSyncedAt: new Date().toISOString().slice(0, 10),
    upscPdfs,
    statePortalChecks,
  };

  fs.mkdirSync(path.dirname(OUT_PATH), { recursive: true });
  fs.writeFileSync(OUT_PATH, JSON.stringify(payload, null, 2) + "\n", "utf8");
  console.log(`Wrote ${OUT_PATH}`);
}

main();
