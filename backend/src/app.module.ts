import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { ApiModule } from './api/api.module';
import { AnalysisModule } from './analysis/analysis.module';
import { AuthModule } from './auth/auth.module';
import { GamesModule } from './games/games.module';
import { SubscriptionModule } from './subscription/subscription.module';
import { TipsModule } from './tips/tips.module';
import { UsersModule } from './users/users.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    ApiModule,
    AuthModule,
    GamesModule,
    AnalysisModule,
    TipsModule,
    UsersModule,
    SubscriptionModule,
  ],
})
export class AppModule {}
