"use client";
import { motion } from "framer-motion";
/** Animated horizontal bars (no chart lib needed). */
export function BreakdownChart({ items }: { items: Array<{ label: string; value: number }> }) {
  return (
    <div className="space-y-4">
      {items.map((item, i) => (
        <div key={item.label}>
          <div className="mb-1 flex justify-between text-xs font-medium text-slate-600 dark:text-slate-300">
            <span>{item.label}</span><span>{item.value}%</span>
          </div>
          <div className="h-2.5 overflow-hidden rounded-full bg-slate-200/70 dark:bg-white/10">
            <motion.div className="h-full rounded-full bg-gradient-to-r from-brand-500 via-purple-500 to-pink-500"
              initial={{ width: 0 }} animate={{ width: `${item.value}%` }}
              transition={{ duration: 0.9, delay: i * 0.15, ease: [0.22, 1, 0.36, 1] }} />
          </div>
        </div>
      ))}
    </div>
  );
}
