import { Card } from '@/components/card';
import { fetchJson } from '@/lib/api';
import { Prediction, Tip } from '@/types';

export default async function DashboardPage() {
  const [predictions, tips] = await Promise.all([
    fetchJson<Prediction[]>('/predictions'),
    fetchJson<Tip[]>('/tips'),
  ]);

  return (
    <main className="grid gap-4 md:grid-cols-2">
      <Card title="Predições do dia">
        {predictions.map((prediction) => (
          <p key={prediction.matchId} className="mb-2 text-sm">
            Jogo #{prediction.matchId} | Casa {(prediction.homeProbability * 100).toFixed(0)}% | Empate{' '}
            {(prediction.drawProbability * 100).toFixed(0)}% | Fora {(prediction.awayProbability * 100).toFixed(0)}%
          </p>
        ))}
      </Card>
      <Card title="Dicas automáticas">
        {tips.map((tip) => (
          <p key={tip.id} className="mb-2 text-sm">
            {tip.description} (Confiança {(tip.confidence * 100).toFixed(0)}%)
          </p>
        ))}
      </Card>
    </main>
  );
}
