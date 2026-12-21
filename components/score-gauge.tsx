"use client";
import { motion, useSpring, useTransform } from "framer-motion";
import { useEffect, useState } from "react";

/** Animated semicircular gauge with a spring-counted number. */
export function ScoreGauge({ score }: { score: number }) {
  const spring = useSpring(0, { stiffness: 60, damping: 16 });
  const [shown, setShown] = useState(0);
  useEffect(() => { spring.set(score); }, [score, spring]);
  useEffect(() => spring.on("change", (v) => setShown(Math.round(v))), [spring]);
  const dash = useTransform(spring, [0, 100], [251, 0]); // arc length of r=80 semicircle
  const label = score >= 75 ? "Strong match" : score >= 50 ? "Good match" : score >= 30 ? "Partial match" : "Weak match";
  return (
    <div className="flex flex-col items-center" role="img" aria-label={`Match score ${score} out of 100, ${label}`}>
      <svg viewBox="0 0 200 115" className="w-52 max-w-full">
        <defs>
          <linearGradient id="gauge" x1="0" x2="1">
            <stop offset="0%" stopColor="#6366f1" /><stop offset="55%" stopColor="#a855f7" /><stop offset="100%" stopColor="#ec4899" />
          </linearGradient>
        </defs>
        <path d="M20 105 A80 80 0 0 1 180 105" fill="none" strokeWidth="16" strokeLinecap="round" className="stroke-slate-200 dark:stroke-white/10" />
        <motion.path d="M20 105 A80 80 0 0 1 180 105" fill="none" stroke="url(#gauge)" strokeWidth="16" strokeLinecap="round"
          strokeDasharray="251" style={{ strokeDashoffset: dash }} />
        <text x="100" y="88" textAnchor="middle" className="fill-slate-900 dark:fill-white text-4xl font-bold">{shown}</text>
        <text x="100" y="108" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[11px]">/ 100</text>
      </svg>
      <p className="mt-1 text-sm font-medium text-slate-600 dark:text-slate-300">{label}</p>
    </div>
  );
}
