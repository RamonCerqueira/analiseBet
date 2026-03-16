import { Module } from '@nestjs/common';
import { AnalysisModule } from '../analysis/analysis.module';
import { GamesModule } from '../games/games.module';
import { TipsModule } from '../tips/tips.module';
import { ApiController } from './api.controller';

@Module({
  imports: [GamesModule, AnalysisModule, TipsModule],
  controllers: [ApiController],
})
export class ApiModule {}
