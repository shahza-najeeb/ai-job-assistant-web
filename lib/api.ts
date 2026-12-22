import { matchResume } from "./match";
import { DEMO_DOCS } from "./demo-data";
import { sleep } from "./utils";
import type { Citation, MatchResult } from "./types";

const DEMO = process.env.NEXT_PUBLIC_DEMO_MODE !== "false";
const MATCHER = process.env.NEXT_PUBLIC_MATCHER_API_URL ?? "http://localhost:8000";
const RAG = process.env.NEXT_PUBLIC_RAG_API_URL ?? "http://localhost:8001";

/** POST /api/match on ai-resume-matcher, or the in-browser demo engine. */
export async function fetchMatch(resume: string, jd: string): Promise<MatchResult> {
  if (DEMO) { await sleep(900); return matchResume(resume, jd); }
  const res = await fetch(`${MATCHER}/api/match`, {
    method: "POST", headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ resume_text: resume, job_description: jd }),
  });
  if (!res.ok) throw new Error(`Matcher API ${res.status}`);
  const d = await res.json();
  return {
    score: Math.round(d.score), matchedSkills: d.matched_skills ?? [], missingSkills: d.missing_skills ?? [],
    extraSkills: d.extra_skills ?? [], suggestions: d.suggestions ?? [],
    breakdown: { skillCoverage: Math.round((d.skill_coverage ?? 0) * 100), textSimilarity: Math.round((d.similarity ?? 0) * 100) },
  };
}

function demoAnswer(question: string): { answer: string; citations: Citation[] } {
  const words = question.toLowerCase().match(/[a-z]{3,}/g) ?? [];
  const scored = DEMO_DOCS.map((doc) => ({
    doc, hits: words.filter((w) => `${doc.title} ${doc.excerpt}`.toLowerCase().includes(w)).length,
  })).sort((a, b) => b.hits - a.hits);
  const top = scored.filter((s) => s.hits > 0).slice(0, 2);
  if (!top.length) return { answer: "I could not find that in the demo documents. Try asking about leave, onboarding, or remote work.", citations: [] };
  return {
    answer: top.map((s, i) => `${s.doc.excerpt} [${i + 1}]`).join(" "),
    citations: top.map((s) => ({ title: s.doc.title, excerpt: s.doc.excerpt, score: Math.min(0.99, 0.55 + s.hits * 0.12) })),
  };
}

/** Streams an answer token-by-token (demo) — swap for SSE from rag-document-qa in live mode. */
export async function* streamAnswer(question: string): AsyncGenerator<{ text: string; citations?: Citation[] }> {
  if (!DEMO) {
    const res = await fetch(`${RAG}/api/ask`, {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ question, top_k: 4 }),
    });
    if (!res.ok) throw new Error(`RAG API ${res.status}`);
    const d = await res.json();
    yield { text: d.answer, citations: (d.citations ?? []).map((c: { document_title?: string; title?: string; excerpt: string; score: number }) =>
      ({ title: c.document_title ?? c.title ?? "Document", excerpt: c.excerpt, score: c.score })) };
    return;
  }
  const { answer, citations } = demoAnswer(question);
  let shown = "";
  for (const word of answer.split(" ")) { shown += (shown ? " " : "") + word; yield { text: shown }; await sleep(35); }
  yield { text: shown, citations };
}
