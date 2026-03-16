import { Card } from '@/components/card';
import { fetchJson } from '@/lib/api';

type Game = {
  id: number;
  league: string;
  homeTeam: string;
  awayTeam: string;
  date: string;
  status: string;
};

export default async function GamesPage() {
  const games = await fetchJson<Game[]>('/games/today');

  return (
    <Card title="Jogos de hoje">
      {games.map((game) => (
        <p key={game.id}>
          {game.homeTeam} vs {game.awayTeam} - {game.league}
        </p>
      ))}
    </Card>
  );
}
