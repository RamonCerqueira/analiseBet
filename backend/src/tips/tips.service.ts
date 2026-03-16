import { Injectable } from '@nestjs/common';
import { TipDto } from './dto';

@Injectable()
export class TipsService {
  getTips(): TipDto[] {
    return [
      {
        id: 1,
        matchId: 1,
        tipType: 'over_1_5',
        description: 'Over 1.5 gols com base no modelo de Poisson',
        confidence: 0.78,
      },
    ];
  }
}
