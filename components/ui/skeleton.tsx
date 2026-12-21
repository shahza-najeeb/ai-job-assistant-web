export function Skeleton({ className = "" }: { className?: string }) {
  return <div aria-hidden className={`animate-shimmer rounded-2xl bg-[linear-gradient(110deg,rgba(148,163,184,.18)_40%,rgba(148,163,184,.35)_50%,rgba(148,163,184,.18)_60%)] bg-[length:200%_100%] ${className}`} />;
}
