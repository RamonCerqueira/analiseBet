import { Injectable } from '@nestjs/common';
import { GameSummaryDto } from './dto';

@Injectable()
export class GamesService {
  private readonly games: GameSummaryDto[] = [
    {
      id: 1,
      league: 'Premier League',
      homeTeam: 'Team A',
      awayTeam: 'Team B',
      date: new Date().toISOString(),
      status: 'scheduled',
    },
  ];

  getTodayGames(): GameSummaryDto[] {
    return this.games;
  }

  getById(id: number): GameSummaryDto | undefined {
    return this.games.find((g) => g.id === id);
  }
}
