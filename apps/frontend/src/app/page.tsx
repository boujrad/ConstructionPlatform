import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-slate-50 px-6">
      <section className="max-w-3xl text-center">
        <p className="text-sm font-semibold text-blue-700 uppercase tracking-wide">Morocco Construction SaaS</p>
        <h1 className="mt-4 text-5xl font-bold tracking-tight text-slate-950">Construction Project Manager</h1>
        <p className="mt-6 text-lg text-slate-600">
          Pilotez vos projets, budgets, documents et taches de chantier depuis une plateforme unique.
        </p>
        <div className="mt-8 flex justify-center gap-4">
          <Link href="/dashboard" className="rounded-lg bg-blue-700 px-6 py-3 text-white font-semibold hover:bg-blue-800">
            Ouvrir le tableau de bord
          </Link>
          <a href="http://localhost:3001/api/health" className="rounded-lg border border-slate-300 px-6 py-3 font-semibold text-slate-800 hover:bg-white">
            Verifier API
          </a>
        </div>
      </section>
    </main>
  );
}
