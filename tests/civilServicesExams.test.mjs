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
    upsc: { preTotal: 400, preMerit: 200, mainsWritten: 2350, mainsExcluded: 600, mainsMerit: 1750, interview: 275, finalMerit: 2025 },
    uppsc: { preTotal: 400, preMerit: 200, mainsWritten: 1500, mainsExcluded: 0, mainsMerit: 1500, interview: 100, finalMerit: 1600 },
    hpsc: { preTotal: 200, preMerit: 100, mainsWritten: 600, mainsExcluded: 0, mainsMerit: 600, interview: 75, finalMerit: 675 },
    wbcs: { preTotal: 200, preMerit: 200, mainsWritten: 1600, mainsExcluded: 0, mainsMerit: 1600, interview: 200, finalMerit: 1800 },
    jpsc: { preTotal: 400, preMerit: 400, mainsWritten: 1050, mainsExcluded: 100, mainsMerit: 950, interview: 100, finalMerit: 1050 },
    bpsc: { preTotal: 150, preMerit: 150, mainsWritten: 1100, mainsExcluded: 200, mainsMerit: 900, interview: 120, finalMerit: 1020 },
    rpsc: { preTotal: 200, preMerit: 200, mainsWritten: 800, mainsExcluded: 0, mainsMerit: 800, interview: 100, finalMerit: 900 },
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
    ["ias", "upsc"],
    ["IAS Exam", "upsc"],
    ["upsc-cse", "upsc"],
    ["uppcs", "uppsc"],
    ["UP PCS", "uppsc"],
    ["hcs", "hpsc"],
    ["HPSC PCS", "hpsc"],
    ["wbpcs", "wbcs"],
    ["jpsc", "jpsc"],
    ["Bihar PCS", "bpsc"],
    ["ras", "rpsc"],
    ["RPSC RAS", "rpsc"],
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
    "common-syllabus/index.html",
    "upsc/index.html",
    "upsc/prelims/index.html",
    "upsc/mains/index.html",
    "upsc/interview/index.html",
    "upsc/syllabus/index.html",
    "upsc/exam-pattern/index.html",
    "upsc/pyq/index.html",
    "upsc/pyq/prelims/2025/gs-1/index.html",
    "upsc/pyq/prelims/2025/csat/index.html",
    "uppsc/index.html",
    "hpsc/index.html",
    "wbcs/index.html",
    "jpsc/index.html",
    "bpsc/index.html",
    "rpsc/index.html",
    "ias/index.html",
    "uppcs/index.html",
    "hcs/index.html",
    "wbpcs/index.html",
    "ras/index.html",
  ];
  for (const rel of requiredPaths) {
    assert.ok(fs.existsSync(path.join(outDir, rel)), `Missing built file: ${rel}`);
  }
});
