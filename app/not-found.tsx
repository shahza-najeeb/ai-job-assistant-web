import Link from "next/link";
export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center p-6 text-center">
      <div>
        <p className="text-6xl font-extrabold">404</p>
        <p className="mt-2 text-slate-500">This page wandered off.</p>
        <Link href="/" className="mt-4 inline-block rounded-xl bg-gradient-to-r from-brand-600 to-fuchsia-600 px-4 py-2 text-sm font-medium text-white">Back home</Link>
      </div>
    </main>
  );
}
