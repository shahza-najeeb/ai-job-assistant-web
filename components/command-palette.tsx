"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

export interface Command { id: string; label: string; hint: string; run: () => void }

/** cmdk-style palette: Cmd/Ctrl+K, fuzzy filter, arrow keys, Enter, Esc. */
export function CommandPalette({ commands }: { commands: Command[] }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const filtered = useMemo(
    () => commands.filter((c) => c.label.toLowerCase().includes(query.toLowerCase())), [commands, query]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); setOpen((o) => !o); }
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  useEffect(() => { if (open) { setQuery(""); setActive(0); setTimeout(() => inputRef.current?.focus(), 30); } }, [open ]);

  const choose = (cmd?: Command) => { if (cmd) { setOpen(false); cmd.run(); } };
  return (
    <>
      <button onClick={() => setOpen(true)} aria-label="Open command palette"
        className="hidden sm:inline-flex items-center gap-2 rounded-xl border border-slate-300/70 dark:border-white/15 bg-white/60 dark:bg-white/5 px-3 py-1.5 text-xs text-slate-500 backdrop-blur transition hover:border-brand-500">
        Search actions <kbd className="rounded bg-slate-200 dark:bg-white/10 px-1.5 py-0.5 font-sans">⌘K</kbd>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div className="fixed inset-0 z-50 flex items-start justify-center bg-slate-950/40 p-4 pt-[15vh] backdrop-blur-sm"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(false)}>
            <motion.div role="dialog" aria-modal="true" aria-label="Command palette" onClick={(e) => e.stopPropagation()}
              initial={{ opacity: 0, scale: 0.96, y: -8 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.96 }}
              transition={{ type: "spring", stiffness: 400, damping: 30 }}
              className="w-full max-w-lg overflow-hidden rounded-3xl border border-white/50 dark:border-white/10 bg-white/90 dark:bg-slate-900/90 shadow-2xl backdrop-blur-xl">
              <input ref={inputRef} value={query} onChange={(e) => { setQuery(e.target.value); setActive(0); }}
                placeholder="Type a command…" aria-label="Filter commands"
                onKeyDown={(e) => {
                  if (e.key === "ArrowDown") { e.preventDefault(); setActive((a) => Math.min(a + 1, filtered.length - 1)); }
                  if (e.key === "ArrowUp") { e.preventDefault(); setActive((a) => Math.max(a - 1, 0)); }
                  if (e.key === "Enter") choose(filtered[active]);
                }}
                className="w-full border-b border-slate-200 dark:border-white/10 bg-transparent px-5 py-4 text-sm outline-none" />
              <ul className="max-h-72 overflow-y-auto p-2">
                {filtered.map((cmd, i) => (
                  <li key={cmd.id}>
                    <button onClick={() => choose(cmd)} onMouseEnter={() => setActive(i)}
                      className={`flex w-full items-center justify-between rounded-2xl px-3 py-2.5 text-left text-sm transition ${i === active ? "bg-brand-500/10 text-brand-700 dark:text-indigo-200" : ""}`}>
                      <span>{cmd.label}</span><span className="text-xs text-slate-400">{cmd.hint}</span>
                    </button>
                  </li>
                ))}
                {!filtered.length && <li className="px-3 py-6 text-center text-sm text-slate-400">No matching actions</li>}
              </ul>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
