"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MatchPanel } from "@/components/match/match-panel";
import { ChatPanel } from "@/components/chat/chat-panel";
import { CommandPalette } from "@/components/command-palette";
import { ThemeToggle } from "@/components/theme-toggle";
import { useToast } from "@/components/ui/toast";
import { cn } from "@/lib/utils";

const TABS = [
  { id: "match", label: "🎯 Resume Match" },
  { id: "chat", label: "💬 RAG Chat" },
] as const;
type Tab = (typeof TABS)[number]["id"];

export default function Home() {
  const [tab, setTab] = useState<Tab>("match");
  const toast = useToast();
  const go = (t: Tab) => () => { setTab(t); document.getElementById("workspace")?.scrollIntoView({ behavior: "smooth" }); };
  return (
    <main className="relative min-h-screen overflow-hidden">
      {/* Animated gradient mesh background */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 left-1/4 h-96 w-96 rounded-full bg-indigo-400/30 blur-3xl animate-float" />
        <div className="absolute top-40 right-0 h-96 w-96 rounded-full bg-fuchsia-400/25 blur-3xl animate-float [animation-delay:-3s]" />
        <div className="absolute bottom-0 left-0 h-80 w-80 rounded-full bg-cyan-400/20 blur-3xl" />
      </div>
      <div className="relative mx-auto max-w-6xl px-4 pb-20 sm:px-6">
        <header className="flex items-center justify-between py-5">
          <div className="flex items-center gap-2 font-bold">
            <span className="grid h-9 w-9 place-items-center rounded-2xl bg-gradient-to-br from-brand-600 to-fuchsia-600 text-white shadow-lg">✦</span>
            AI Job Assistant
          </div>
          <div className="flex items-center gap-3">
            <CommandPalette commands={[
              { id: "match", label: "🎯 Open resume matcher", hint: "Tab", run: go("match") },
              { id: "chat", label: "💬 Open RAG chat", hint: "Tab", run: go("chat") },
              { id: "github", label: "⭐ View GitHub profile", hint: "External", run: () => window.open("https://github.com/shahza-najeeb", "_blank") },
              { id: "top", label: "⬆ Back to top", hint: "Scroll", run: () => window.scrollTo({ top: 0, behavior: "smooth" }) },
              { id: "hello", label: "👋 Say hello", hint: "Toast", run: () => toast("Hello! Press ⌘K anytime.") },
            ]} />
            <ThemeToggle />
          </div>
        </header>

        <section className="py-10 text-center sm:py-14">
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
            className="mx-auto max-w-3xl text-4xl font-extrabold tracking-tight sm:text-6xl">
            Match smarter.{" "}
            <span className="animate-gradient-x bg-[linear-gradient(90deg,#6366f1,#a855f7,#ec4899,#6366f1)] bg-[length:200%_auto] bg-clip-text text-transparent">
              Answer with sources.
            </span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.12 }}
            className="mx-auto mt-4 max-w-2xl text-slate-600 dark:text-slate-300">
            An interactive Next.js front end for two AI backends: a resume–job-description matcher
            with an animated score, and a RAG chat that streams cited answers. Demo mode runs fully
            in your browser — press <kbd className="rounded bg-slate-200 px-1.5 py-0.5 text-xs dark:bg-white/10">⌘K</kbd> to explore.
          </motion.p>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}
            className="mt-6 flex flex-wrap justify-center gap-2 text-xs text-slate-500 dark:text-slate-400">
            {["Next.js App Router", "TypeScript", "Tailwind + shadcn-style", "Framer Motion", "TanStack Query", "Zod"].map((t) => (
              <span key={t} className="rounded-full border border-slate-300/60 dark:border-white/10 bg-white/50 dark:bg-white/5 px-3 py-1 backdrop-blur">{t}</span>
            ))}
          </motion.div>
        </section>

        <div id="workspace" className="scroll-mt-6">
          <div role="tablist" aria-label="Workspace" className="mx-auto mb-6 flex w-fit rounded-2xl border border-white/60 dark:border-white/10 bg-white/60 dark:bg-white/5 p-1 backdrop-blur-xl">
            {TABS.map((t) => (
              <button key={t.id} role="tab" aria-selected={tab === t.id} onClick={() => setTab(t.id)}
                className={cn("relative rounded-xl px-4 py-2 text-sm font-medium transition", tab === t.id ? "text-white" : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white")}>
                {tab === t.id && (
                  <motion.span layoutId="tab-pill" className="absolute inset-0 rounded-xl bg-gradient-to-r from-brand-600 to-fuchsia-600 shadow-lg"
                    transition={{ type: "spring", stiffness: 400, damping: 32 }} />
                )}
                <span className="relative">{t.label}</span>
              </button>
            ))}
          </div>
          <AnimatePresence mode="wait">
            <motion.div key={tab} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.3 }}>
              {tab === "match" ? <MatchPanel /> : <ChatPanel />}
            </motion.div>
          </AnimatePresence>
        </div>

        <footer className="mt-14 text-center text-xs text-slate-400">
          Built by <a className="underline hover:text-brand-600" href="https://github.com/shahza-najeeb">Shahza Najeeb</a> ·
          Backends: ai-resume-matcher + rag-document-qa (FastAPI) · Demo data is fictional
        </footer>
      </div>
    </main>
  );
}
