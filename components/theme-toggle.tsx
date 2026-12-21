"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
export function ThemeToggle() {
  const [dark, setDark] = useState(false);
  useEffect(() => {
    const saved = localStorage.getItem("theme");
    const initial = saved ? saved === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches;
    setDark(initial); document.documentElement.classList.toggle("dark", initial);
  }, []);
  const toggle = () => {
    const next = !dark; setDark(next);
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("theme", next ? "dark" : "light");
  };
  return (
    <button onClick={toggle} aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
      className="rounded-xl border border-slate-300/70 dark:border-white/15 bg-white/60 dark:bg-white/5 p-2 backdrop-blur transition hover:rotate-12">
      <motion.span key={dark ? "sun" : "moon"} initial={{ rotate: -60, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} className="block">
        {dark ? "☀️" : "🌙"}
      </motion.span>
    </button>
  );
}
