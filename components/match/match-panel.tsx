"use client";
import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { AnimatePresence, motion } from "framer-motion";
import { z } from "zod";
import { fetchMatch } from "@/lib/api";
import { SAMPLE_JD, SAMPLE_RESUME } from "@/lib/demo-data";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { ScoreGauge } from "@/components/score-gauge";
import { BreakdownChart } from "@/components/breakdown-chart";
import { useToast } from "@/components/ui/toast";

const schema = z.object({
  resume: z.string().trim().min(40, "Paste at least 40 characters of resume text."),
  jd: z.string().trim().min(40, "Paste at least 40 characters of job description."),
});

function TextArea({ label, value, onChange, error }: { label: string; value: string; onChange: (v: string) => void; error?: string }) {
  return (
    <label className="block">
      <span className="mb-1.5 flex justify-between text-sm font-medium">{label}
        <span className="text-xs font-normal text-slate-400">{value.length} chars</span></span>
      <textarea value={value} onChange={(e) => onChange(e.target.value)} rows={8} aria-invalid={!!error}
        className="w-full resize-y rounded-2xl border border-slate-300/70 dark:border-white/10 bg-white/80 dark:bg-white/5 p-3 text-sm outline-none transition focus:border-brand-500 focus:ring-4 focus:ring-brand-500/15" />
      {error && <span className="mt-1 block text-xs text-rose-600 dark:text-rose-400">{error}</span>}
    </label>
  );
}

export function MatchPanel() {
  const [resume, setResume] = useState(SAMPLE_RESUME);
  const [jd, setJd] = useState(SAMPLE_JD);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const toast = useToast();
  const mutation = useMutation({
    mutationFn: () => fetchMatch(resume, jd),
    onSuccess: (r) => toast(`Match scored: ${r.score}/100`),
    onError: () => toast("Could not reach the matcher API — is it running?"),
  });
  const submit = () => {
    const parsed = schema.safeParse({ resume, jd });
    if (!parsed.success) {
      setErrors(Object.fromEntries(parsed.error.issues.map((i) => [i.path[0], i.message])));
      return;
    }
    setErrors({}); mutation.mutate();
  };
  const result = mutation.data;
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <Card className="space-y-4 p-6">
        <TextArea label="Your resume" value={resume} onChange={setResume} error={errors.resume} />
        <TextArea label="Job description" value={jd} onChange={setJd} error={errors.jd} />
        <div className="flex flex-wrap gap-3">
          <Button onClick={submit} disabled={mutation.isPending}>
            {mutation.isPending ? "Analysing…" : "✦ Analyse match"}
          </Button>
          <Button variant="outline" onClick={() => { setResume(SAMPLE_RESUME); setJd(SAMPLE_JD); toast("Sample loaded"); }}>
            Load sample
          </Button>
        </div>
      </Card>
      <Card className="p-6" aria-live="polite">
        <AnimatePresence mode="wait">
          {mutation.isPending ? (
            <motion.div key="loading" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-4">
              <Skeleton className="mx-auto h-36 w-56" /><Skeleton className="h-4 w-full" /><Skeleton className="h-4 w-2/3" /><Skeleton className="h-24 w-full" />
              <p className="text-center text-sm text-slate-500">Extracting skills and scoring…</p>
            </motion.div>
          ) : result ? (
            <motion.div key="result" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
              <ScoreGauge score={result.score} />
              <BreakdownChart items={[
                { label: "Skill coverage (60% weight)", value: result.breakdown.skillCoverage },
                { label: "Text similarity (40% weight)", value: result.breakdown.textSimilarity },
              ]} />
              <div>
                <h3 className="mb-2 text-sm font-semibold">Matched skills</h3>
                <div className="flex flex-wrap gap-1.5">{result.matchedSkills.map((s) => <Badge key={s} tone="green">✓ {s}</Badge>)}</div>
              </div>
              <div>
                <h3 className="mb-2 text-sm font-semibold">Missing skills</h3>
                <div className="flex flex-wrap gap-1.5">
                  {result.missingSkills.length ? result.missingSkills.map((s) => <Badge key={s} tone="rose">{s}</Badge>) : <Badge tone="green">None 🎉</Badge>}
                </div>
              </div>
              <ul className="space-y-1.5 text-sm text-slate-600 dark:text-slate-300">
                {result.suggestions.map((s) => <li key={s}>💡 {s}</li>)}
              </ul>
            </motion.div>
          ) : (
            <motion.div key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex h-full min-h-64 flex-col items-center justify-center text-center">
              <div className="animate-float text-5xl" aria-hidden>🎯</div>
              <p className="mt-3 max-w-xs text-sm text-slate-500">Paste a resume and job description, then analyse to see your animated match score and skill gaps.</p>
            </motion.div>
          )}
        </AnimatePresence>
      </Card>
    </div>
  );
}
