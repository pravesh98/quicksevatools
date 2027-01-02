"use client";

import { useState, useEffect, useCallback } from "react";
import type { ExamId, PyqTopic, PyqQuestion, MainsQuestion } from "./pyqData";
import hiData from "./pyq/hi_translations.json";

export type PyqMedium = "en" | "hi";

const STORAGE_KEY = "quickseva_pyq_medium";
const EVENT_NAME = "quickseva:pyq-medium-change";

export function usePyqMedium(): [PyqMedium, (m: PyqMedium) => void] {
  const [medium, setMediumState] = useState<PyqMedium>("en");

  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const qLang = params.get("lang") || params.get("medium");
    if (qLang === "hi" || qLang === "en") {
      setMediumState(qLang);
      try {
        window.localStorage.setItem(STORAGE_KEY, qLang);
      } catch {
        // ignore storage errors
      }
    } else {
      try {
        const saved = window.localStorage.getItem(STORAGE_KEY);
        if (saved === "hi" || saved === "en") {
          setMediumState(saved);
        }
      } catch {
        // ignore storage errors
      }
    }

    const onSync = (e: Event) => {
      const detail = (e as CustomEvent<PyqMedium>).detail;
      if (detail === "hi" || detail === "en") {
        setMediumState(detail);
      }
    };
    window.addEventListener(EVENT_NAME, onSync);
    return () => window.removeEventListener(EVENT_NAME, onSync);
  }, []);

  const setMedium = useCallback((next: PyqMedium) => {
    setMediumState(next);
    if (typeof window !== "undefined") {
      try {
        window.localStorage.setItem(STORAGE_KEY, next);
      } catch {
        // ignore storage errors
      }
      window.dispatchEvent(new CustomEvent<PyqMedium>(EVENT_NAME, { detail: next }));
    }
  }, []);

  return [medium, setMedium];
}

export const TOPIC_HI_LABELS: Record<PyqTopic, string> = {
  "History & Culture": "इतिहास एवं संस्कृति",
  "Indian Polity": "भारतीय राजव्यवस्था",
  Geography: "भूगोल",
  Economy: "अर्थव्यवस्था",
  "Environment & Ecology": "पर्यावरण एवं पारिस्थितिकी",
  "Science & Tech": "विज्ञान एवं प्रौद्योगिकी",
  "State Special": "राज्य विशेष",
  "Current Affairs": "समसामयिकी",
  "Reading Comprehension": "बोधगम्यता",
  "Quantitative Aptitude": "संख्यात्मक अभियोग्यता",
  "Logical Reasoning": "तार्किक कौशल",
};

export const EXAM_HI_META: Record<
  ExamId,
  { shortName: string; fullName: string; latestCycle: string; description: string }
> = {
  upsc: {
    shortName: "UPSC CSE",
    fullName: "यूपीएससी सिविल सेवा परीक्षा (प्रारंभिक एवं मुख्य)",
    latestCycle: "2026 चक्र तक अद्यतन",
    description:
      "यूपीएससी सिविल सेवा प्रारंभिक (GS Paper-I एवं CSAT) तथा मुख्य परीक्षा (GS-I से IV व निबंध) के विषय-वार एवं वर्ष-वार प्रश्न पत्र, आधिकारिक उत्तर कुंजी और प्रिंट करने योग्य A4 PDF सहित।",
  },
  uppcs: {
    shortName: "UPPCS",
    fullName: "यूपीपीएससी सम्मिलित राज्य / प्रवर अधीनस्थ सेवा",
    latestCycle: "2026 चक्र तक अद्यतन",
    description:
      "उत्तर प्रदेश पीसीएस (UPPCS) प्रारंभिक एवं मुख्य परीक्षा (GS-I से GS-VI उत्तर प्रदेश विशेष सहित) के प्रश्न पत्र, अभ्यास मोड और A4 PDF प्रिंट सुविधा के साथ।",
  },
  bpsc: {
    shortName: "BPSC",
    fullName: "बीपीएससी संयुक्त प्रतियोगी परीक्षा (CCE)",
    latestCycle: "71वीं CCE (2025–26) तक अद्यतन",
    description:
      "बिहार लोक सेवा आयोग (BPSC) प्रारंभिक व मुख्य परीक्षा के प्रश्न पत्र — आधुनिक इतिहास, राजव्यवस्था, बिहार विशेष, भूगोल और सामान्य विज्ञान सहित।",
  },
  hcs: {
    shortName: "Haryana PCS",
    fullName: "एचपीएससी हरियाणा सिविल सेवा (HCS)",
    latestCycle: "HCS 2026 चक्र तक अद्यतन",
    description:
      "हरियाणा पीसीएस (HCS) प्रारंभिक एवं मुख्य परीक्षा के पिछले वर्षों के प्रश्न पत्र — सामान्य अध्ययन और हरियाणा विशेष अभ्यास व रिवीजन मोड में।",
  },
  wbcs: {
    shortName: "WBCS",
    fullName: "डब्ल्यूबीपीएससी पश्चिम बंगाल सिविल सेवा (WBCS)",
    latestCycle: "WBCS 2024–26 चक्र तक अद्यतन",
    description:
      "पश्चिम बंगाल पीसीएस (WBCS) प्रारंभिक एवं मुख्य परीक्षा के प्रश्न पत्र — भारतीय राष्ट्रीय आंदोलन, राजव्यवस्था, अर्थव्यवस्था और पश्चिम बंगाल विशेष सहित।",
  },
  jpsc: {
    shortName: "JPSC",
    fullName: "जेपीएससी संयुक्त सिविल सेवा (JPSC CCE)",
    latestCycle: "JPSC 2025 PT अद्यतन",
    description:
      "झारखंड पीसीएस (JPSC) प्रारंभिक परीक्षा के प्रश्न पत्र — सामान्य अध्ययन पेपर-I एवं झारखंड विशेष पेपर-II।",
  },
  rpsc: {
    shortName: "RPSC RAS",
    fullName: "आरपीएससी राजस्थान प्रशासनिक सेवा (RPSC RAS)",
    latestCycle: "RAS 2024 चक्र तक अद्यतन",
    description:
      "राजस्थान पीसीएस (RPSC RAS) प्रारंभिक एवं मुख्य परीक्षा के प्रश्न पत्र — सामान्य ज्ञान व सामान्य विज्ञान सहित।",
  },
  hpas: {
    shortName: "HPAS",
    fullName: "एचपीपीएससी हिमाचल प्रदेश प्रशासनिक सेवा (HPAS)",
    latestCycle: "HPAS 2026 चक्र तक अद्यतन",
    description:
      "हिमाचल प्रदेश पीसीएस (HPAS) प्रारंभिक एवं मुख्य परीक्षा के प्रश्न पत्र — सामान्य अध्ययन और हिमाचल प्रदेश इतिहास, भूगोल व अर्थव्यवस्था सहित।",
  },
};

export interface PrelimsHiEntry {
  question: string;
  options: [string, string, string, string];
  explanation?: string;
}

export interface MainsHiEntry {
  question: string;
  approachHint?: string;
}

const prelimsHiMap = (hiData.prelims || {}) as unknown as Record<string, PrelimsHiEntry>;
const mainsHiMap = (hiData.mains || {}) as unknown as Record<string, MainsHiEntry>;

export function getLocalizedPrelimsQuestion(
  q: PyqQuestion,
  medium: PyqMedium
): {
  question: string;
  options: [string, string, string, string];
  explanation: string;
  topicLabel: string;
  hasHindiText: boolean;
} {
  if (medium === "hi") {
    const hi = prelimsHiMap[q.id];
    if (hi) {
      return {
        question: hi.question,
        options: hi.options,
        explanation: hi.explanation || q.explanation,
        topicLabel: TOPIC_HI_LABELS[q.topic] || q.topic,
        hasHindiText: true,
      };
    }
    return {
      question: q.question,
      options: q.options,
      explanation: q.explanation,
      topicLabel: TOPIC_HI_LABELS[q.topic] || q.topic,
      hasHindiText: false,
    };
  }
  return {
    question: q.question,
    options: q.options,
    explanation: q.explanation,
    topicLabel: q.topic,
    hasHindiText: true,
  };
}

export function getLocalizedMainsQuestion(
  q: MainsQuestion,
  medium: PyqMedium
): {
  question: string;
  approachHint: string;
  hasHindiText: boolean;
} {
  if (medium === "hi") {
    const hi = mainsHiMap[q.id];
    if (hi) {
      return {
        question: hi.question,
        approachHint: hi.approachHint || q.approachHint,
        hasHindiText: true,
      };
    }
    return {
      question: q.question,
      approachHint: q.approachHint,
      hasHindiText: false,
    };
  }
  return {
    question: q.question,
    approachHint: q.approachHint,
    hasHindiText: true,
  };
}
