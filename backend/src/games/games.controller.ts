import { Controller, Get, NotFoundException, Param, ParseIntPipe } from '@nestjs/common';
import { GamesService } from './games.service';

@Controller('games')
export class GamesController {
  constructor(private readonly gamesService: GamesService) {}

  @Get('today')
  getToday() {
    return this.gamesService.getTodayGames();
  }

  @Get(':id')
  getById(@Param('id', ParseIntPipe) id: number) {
    const game = this.gamesService.getById(id);

    if (!game) {
      throw new NotFoundException(`Game ${id} not found`);
    }

    return game;
  }
}
