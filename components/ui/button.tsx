import { cn } from "@/lib/utils";
import type { ButtonHTMLAttributes } from "react";
type Props = ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "primary" | "ghost" | "outline" };
export function Button({ variant = "primary", className, ...props }: Props) {
  return <button {...props} className={cn(
    "inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2 text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 disabled:opacity-50 disabled:pointer-events-none active:scale-[0.98]",
    variant === "primary" && "bg-gradient-to-r from-brand-600 to-fuchsia-600 text-white shadow-lg shadow-brand-600/25 hover:shadow-xl hover:shadow-fuchsia-600/25 hover:-translate-y-px",
    variant === "outline" && "border border-slate-300 dark:border-white/15 bg-white/60 dark:bg-white/5 backdrop-blur hover:bg-white dark:hover:bg-white/10",
    variant === "ghost" && "hover:bg-slate-900/5 dark:hover:bg-white/10",
    className)} />;
}
