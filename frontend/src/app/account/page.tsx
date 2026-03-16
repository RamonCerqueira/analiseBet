import { Card } from '@/components/card';
import { fetchJson } from '@/lib/api';

type Dashboard = {
  userId: number;
  plan: string;
  tipsToday: number;
  highConfidenceTips: number;
  valueBets: number;
};

export default async function AccountPage() {
  const dashboard = await fetchJson<Dashboard>('/user/dashboard?userId=1');

  return (
    <Card title="Conta do usuário">
      <p>Plano: {dashboard.plan.toUpperCase()}</p>
      <p>Dicas hoje: {dashboard.tipsToday}</p>
      <p>Dicas de alta confiança: {dashboard.highConfidenceTips}</p>
      <p>Value bets: {dashboard.valueBets}</p>
    </Card>
  );
}
