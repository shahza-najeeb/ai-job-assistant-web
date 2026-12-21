import { cn } from "@/lib/utils";
export function Badge({ children, tone = "slate" }: { children: React.ReactNode; tone?: "green" | "rose" | "slate" | "indigo" }) {
  const tones = {
    green: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 ring-emerald-500/30",
    rose: "bg-rose-500/10 text-rose-700 dark:text-rose-300 ring-rose-500/30",
    indigo: "bg-brand-500/10 text-brand-700 dark:text-indigo-300 ring-brand-500/30",
    slate: "bg-slate-500/10 text-slate-700 dark:text-slate-300 ring-slate-500/30",
  } as const;
  return <span className={cn("inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset transition-transform hover:scale-105", tones[tone])}>{children}</span>;
}
