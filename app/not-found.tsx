import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center px-4">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-white">Page not found</h1>
        <p className="mt-4 text-slate-400">The page you requested does not exist.</p>
        <Link href="/" className="mt-6 inline-block rounded-2xl border border-cyan-300/40 bg-cyan-400/20 px-5 py-3 font-semibold text-cyan-100">
          Return home
        </Link>
      </div>
    </main>
  );
}
