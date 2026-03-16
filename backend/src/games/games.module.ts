import { Module } from '@nestjs/common';
import { GamesController } from './games.controller';
import { DataIngestionService } from './data-ingestion.service';
import { GamesService } from './games.service';

@Module({
  controllers: [GamesController],
  providers: [GamesService, DataIngestionService],
  exports: [GamesService],
})
export class GamesModule {}
