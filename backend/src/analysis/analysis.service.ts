import { Injectable } from '@nestjs/common';
import { PredictionDto, ValueBetDto } from './dto';

@Injectable()
export class AnalysisService {
  getPredictions(): PredictionDto[] {
    return [
      {
        matchId: 1,
        homeProbability: 0.58,
        drawProbability: 0.24,
        awayProbability: 0.18,
        confidenceScore: 0.78,
      },
    ];
  }

  getValueBets(): ValueBetDto[] {
    return [
      {
        matchId: 1,
        market: 'over_1_5',
        systemProbability: 0.72,
        impliedProbability: 0.63,
        edge: 0.09,
      },
    ];
  }
}
