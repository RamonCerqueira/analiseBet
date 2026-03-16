import './globals.css';
import Link from 'next/link';
import { ReactNode } from 'react';

const links = [
  ['Dashboard', '/dashboard'],
  ['Jogos', '/games'],
  ['Dicas', '/tips'],
  ['Value Bets', '/stats'],
  ['Conta', '/account'],
] as const;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>
        <div className="mx-auto min-h-screen max-w-6xl px-6 py-8">
          <header className="mb-8 flex items-center justify-between">
            <Link href="/" className="text-xl font-bold text-emerald-400">
              Analise Bet
            </Link>
            <nav className="flex gap-4 text-sm text-slate-300">
              {links.map(([label, href]) => (
                <Link key={href} href={href}>
                  {label}
                </Link>
              ))}
            </nav>
          </header>
          {children}
        </div>
      </body>
    </html>
  );
}
