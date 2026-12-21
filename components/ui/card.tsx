import { cn } from "@/lib/utils";
import type { HTMLAttributes } from "react";
export function Card({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div {...props} className={cn(
    "rounded-3xl border border-white/60 dark:border-white/10 bg-white/70 dark:bg-white/[0.06] backdrop-blur-xl shadow-xl shadow-slate-900/5",
    className)} />;
}
