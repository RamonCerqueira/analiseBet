import { Card } from '@/components/card';
import { fetchJson } from '@/lib/api';

type ValueBet = {
  matchId: number;
  market: string;
  systemProbability: number;
  impliedProbability: number;
  edge: number;
};

export default async function StatsPage() {
  const valueBets = await fetchJson<ValueBet[]>('/valuebets');

  return (
    <Card title="Value Bets">
      {valueBets.map((valueBet) => (
        <p key={`${valueBet.matchId}-${valueBet.market}`}>
          Jogo {valueBet.matchId} - {valueBet.market} | edge {(valueBet.edge * 100).toFixed(2)}%
        </p>
      ))}
    </Card>
  );
}
