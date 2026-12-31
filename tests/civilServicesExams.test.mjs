import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const ts = require("typescript");

function loadCivilServicesModule() {
  const tsSource = fs.readFileSync(path.resolve("src/data/civilServicesExams.ts"), "utf8");
  const { outputText } = ts.transpileModule(tsSource, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  });
  const mod = { exports: {} };
  const fn = new vm.Script(outputText, { filename: "civilServicesExams.js" });
  fn.runInNewContext({ module: mod, exports: mod.exports });
  return mod.exports;
}

const cse = loadCivilServicesModule();

test("All 7 examinations are present with required official metadata", () => {
  assert.equal(cse.CIVIL_SERVICES_EXAMS.length, 7);
  for (const exam of cse.CIVIL_SERVICES_EXAMS) {
    assert.ok(exam.examId);
    assert.ok(exam.slug);
    assert.ok(exam.fullName);
    assert.ok(exam.aliases.length > 0);
    assert.ok(exam.officialSources.commissionUrl.startsWith("https://"));
    assert.ok(exam.officialSources.lastVerifiedAt);
    assert.ok(exam.prelimsPapers.length >= 1);
    assert.ok(exam.mainsPapers.length >= 4);
  }
});

test("Paper-wise marks, qualifying exclusions, and final merit calculations are exact", () => {
  const expectations = {
    "upsc-cse": { preTotal: 400, preMerit: 200, mainsWritten: 2350, mainsExcluded: 600, mainsMerit: 1750, interview: 275, finalMerit: 2025 },
    "uppsc-pcs": { preTotal: 400, preMerit: 200, mainsWritten: 1500, mainsExcluded: 0, mainsMerit: 1500, interview: 100, finalMerit: 1600 },
    "haryana-hcs": { preTotal: 200, preMerit: 100, mainsWritten: 600, mainsExcluded: 0, mainsMerit: 600, interview: 75, finalMerit: 675 },
    "wbcs": { preTotal: 200, preMerit: 200, mainsWritten: 1600, mainsExcluded: 0, mainsMerit: 1600, interview: 200, finalMerit: 1800 },
    "jharkhand-jpsc": { preTotal: 400, preMerit: 400, mainsWritten: 1050, mainsExcluded: 100, mainsMerit: 950, interview: 100, finalMerit: 1050 },
    "bpsc-cce": { preTotal: 150, preMerit: 150, mainsWritten: 1100, mainsExcluded: 200, mainsMerit: 900, interview: 120, finalMerit: 1020 },
    "rajasthan-ras": { preTotal: 200, preMerit: 200, mainsWritten: 800, mainsExcluded: 0, mainsMerit: 800, interview: 100, finalMerit: 900 },
  };

  for (const [slug, exp] of Object.entries(expectations)) {
    const exam = cse.findExamBySlugOrAlias(slug);
    assert.ok(exam, `Exam ${slug} not found`);
    assert.equal(cse.computePrelimsTotalMarks(exam), exp.preTotal, `${slug} preTotal`);
    assert.equal(cse.computePrelimsMeritMarks(exam), exp.preMerit, `${slug} preMerit`);
    assert.equal(cse.computeMainsWrittenTotalMarks(exam), exp.mainsWritten, `${slug} mainsWritten`);
    assert.equal(cse.computeMainsQualifyingExcludedMarks(exam), exp.mainsExcluded, `${slug} mainsExcluded`);
    assert.equal(cse.computeMainsMeritMarks(exam), exp.mainsMerit, `${slug} mainsMerit`);
    assert.equal(exam.interviewMarks, exp.interview, `${slug} interview`);
    assert.equal(cse.computeFinalMeritMarks(exam), exp.finalMerit, `${slug} finalMerit`);
  }
});

test("All search aliases resolve to their canonical examination slug", () => {
  const aliasCases = [
    ["ias", "upsc-cse"],
    ["IAS Exam", "upsc-cse"],
    ["uppcs", "uppsc-pcs"],
    ["UP PCS", "uppsc-pcs"],
    ["hcs", "haryana-hcs"],
    ["HPSC PCS", "haryana-hcs"],
    ["wbpcs", "wbcs"],
    ["jpsc", "jharkhand-jpsc"],
    ["Bihar PCS", "bpsc-cce"],
    ["ras", "rajasthan-ras"],
    ["RPSC RAS", "rajasthan-ras"],
  ];

  for (const [alias, expectedSlug] of aliasCases) {
    const found = cse.findExamBySlugOrAlias(alias);
    assert.ok(found, `Alias "${alias}" did not resolve`);
    assert.equal(found.slug, expectedSlug, `Alias "${alias}" resolved to ${found.slug}`);
  }
});

test("Common syllabus matrix covers all 12 core subjects", () => {
  assert.equal(cse.COMMON_SYLLABUS_MATRIX.length, 12);
});

test("Built static pages exist for all 7 canonical exams, stages, compare, and aliases", () => {
  const outDir = path.resolve("out/civil-services-exams");
  if (!fs.existsSync(outDir)) return;
  const requiredPaths = [
    "index.html",
    "compare/index.html",
    "upsc-cse/index.html",
    "upsc-cse/prelims/index.html",
    "upsc-cse/mains/index.html",
    "upsc-cse/interview/index.html",
    "uppsc-pcs/index.html",
    "haryana-hcs/index.html",
    "wbcs/index.html",
    "jharkhand-jpsc/index.html",
    "bpsc-cce/index.html",
    "rajasthan-ras/index.html",
    "ias/index.html",
    "uppcs/index.html",
    "hcs/index.html",
    "wbpcs/index.html",
    "jpsc/index.html",
    "bpsc/index.html",
    "ras/index.html",
  ];
  for (const rel of requiredPaths) {
    assert.ok(fs.existsSync(path.join(outDir, rel)), `Missing built file: ${rel}`);
  }
});
