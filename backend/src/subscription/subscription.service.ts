import { Injectable } from '@nestjs/common';

@Injectable()
export class SubscriptionService {
  readonly plans = {
    free: {
      name: 'Free',
      limits: ['Dicas limitadas', 'Sem value bets avançadas'],
    },
    pro: {
      name: 'Pro',
      limits: ['Dicas completas', 'Value bets', 'Análises avançadas'],
    },
  };
}
