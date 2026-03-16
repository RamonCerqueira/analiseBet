import { Card } from '@/components/card';
import { fetchJson } from '@/lib/api';
import { Tip } from '@/types';

export default async function TipsPage() {
  const tips = await fetchJson<Tip[]>('/tips');

  return (
    <Card title="Dicas recomendadas">
      {tips.map((tip) => (
        <p key={tip.id}>
          {tip.tipType}: {tip.description}
        </p>
      ))}
    </Card>
  );
}
