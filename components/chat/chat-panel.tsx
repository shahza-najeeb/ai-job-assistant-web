"use client";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { streamAnswer } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { ChatMessage } from "@/lib/types";

const SUGGESTIONS = ["How many leave days do I get?", "What happens during onboarding?", "Can I work fully remote?"];

export function ChatPanel() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: "welcome", role: "assistant", content: "Ask me about the demo company documents — answers stream in with citations, like a real RAG system." },
  ]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  useEffect(() => { scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" }); }, [messages]);

  async function ask(question: string) {
    const q = question.trim();
    if (!q || busy) return;
    setInput(""); setBusy(true);
    const answerId = crypto.randomUUID();
    setMessages((m) => [...m,
      { id: crypto.randomUUID(), role: "user", content: q },
      { id: answerId, role: "assistant", content: "" }]);
    try {
      for await (const chunk of streamAnswer(q))
        setMessages((m) => m.map((msg) => msg.id === answerId ? { ...msg, content: chunk.text, citations: chunk.citations ?? msg.citations } : msg));
    } catch {
      setMessages((m) => m.map((msg) => msg.id === answerId ? { ...msg, content: "Could not reach the RAG API — is it running?" } : msg));
    } finally { setBusy(false); }
  }

  return (
    <Card className="flex h-[560px] flex-col p-0 overflow-hidden">
      <div ref={scrollRef} className="flex-1 space-y-4 overflow-y-auto p-5" aria-live="polite">
        <AnimatePresence initial={false}>
          {messages.map((msg) => (
            <motion.div key={msg.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
              className={msg.role === "user" ? "flex justify-end" : "flex justify-start"}>
              <div className={msg.role === "user"
                ? "max-w-[80%] rounded-3xl rounded-br-lg bg-gradient-to-r from-brand-600 to-fuchsia-600 px-4 py-2.5 text-sm text-white shadow-lg"
                : "max-w-[85%] rounded-3xl rounded-bl-lg bg-slate-100 dark:bg-white/10 px-4 py-2.5 text-sm"}>
                <p className="whitespace-pre-wrap">
                  {msg.content || <span className="inline-flex gap-1" aria-label="Thinking">
                    {[0, 1, 2].map((i) => <motion.span key={i} className="h-1.5 w-1.5 rounded-full bg-slate-400"
                      animate={{ opacity: [0.25, 1, 0.25] }} transition={{ repeat: Infinity, duration: 1, delay: i * 0.18 }} />)}
                  </span>}
                  {busy && msg.role === "assistant" && msg.content && <span className="ml-0.5 animate-pulse">▍</span>}
                </p>
                {msg.citations && msg.citations.length > 0 && (
                  <div className="mt-3 space-y-2 border-t border-slate-200 dark:border-white/10 pt-2">
                    {msg.citations.map((c, i) => (
                      <div key={i} className="text-xs text-slate-500 dark:text-slate-400">
                        <Badge tone="indigo">[{i + 1}] {c.title} · {Math.round(c.score * 100)}%</Badge>
                        <p className="mt-1 italic">“{c.excerpt}”</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
      <div className="border-t border-slate-200/70 dark:border-white/10 p-4">
        <div className="mb-3 flex flex-wrap gap-2">
          {SUGGESTIONS.map((s) => (
            <button key={s} onClick={() => ask(s)} disabled={busy}
              className="rounded-full border border-slate-300/70 dark:border-white/15 px-3 py-1 text-xs transition hover:border-brand-500 hover:text-brand-600 dark:hover:text-indigo-300 disabled:opacity-50">
              {s}
            </button>
          ))}
        </div>
        <form className="flex gap-2" onSubmit={(e) => { e.preventDefault(); ask(input); }}>
          <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="Ask about the documents…"
            aria-label="Ask a question"
            className="flex-1 rounded-xl border border-slate-300/70 dark:border-white/10 bg-white/80 dark:bg-white/5 px-3 py-2 text-sm outline-none transition focus:border-brand-500 focus:ring-4 focus:ring-brand-500/15" />
          <Button type="submit" disabled={busy || !input.trim()}>{busy ? "…" : "Ask →"}</Button>
        </form>
      </div>
    </Card>
  );
}
