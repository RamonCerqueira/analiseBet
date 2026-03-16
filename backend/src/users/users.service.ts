import { Injectable } from '@nestjs/common';

@Injectable()
export class UsersService {
  getDashboard(userId: number) {
    return {
      userId,
      plan: 'pro',
      tipsToday: 4,
      highConfidenceTips: 2,
      valueBets: 3,
    };
  }
}
