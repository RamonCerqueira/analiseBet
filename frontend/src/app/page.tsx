import Link from 'next/link';

export default function HomePage() {
  return (
    <main className="space-y-4">
      <h1 className="text-3xl font-bold">SaaS de análise inteligente para apostas em futebol</h1>
      <p className="text-slate-300">
        Probabilidades reais, identificação de value bets e dicas automáticas com confiança.
      </p>
      <Link href="/dashboard" className="inline-block rounded bg-emerald-500 px-4 py-2 font-semibold text-black">
        Acessar dashboard
      </Link>
    </main>
  );
}
