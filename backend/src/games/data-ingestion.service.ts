import { Injectable, Logger } from '@nestjs/common';

type Provider = 'api-football' | 'sportmonks' | 'football-data';

@Injectable()
export class DataIngestionService {
  private readonly logger = new Logger(DataIngestionService.name);

  async syncDaily(provider: Provider) {
    this.logger.log(`Sincronização diária iniciada para ${provider}`);

    return {
      provider,
      syncedAt: new Date().toISOString(),
      entities: ['leagues', 'teams', 'matches', 'stats', 'odds'],
    };
  }
}
