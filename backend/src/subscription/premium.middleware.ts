import { Injectable, NestMiddleware } from '@nestjs/common';
import { NextFunction, Request, Response } from 'express';

@Injectable()
export class PremiumMiddleware implements NestMiddleware {
  use(req: Request, res: Response, next: NextFunction) {
    const plan = req.headers['x-user-plan'] ?? 'free';
    const isPremiumRoute = req.path.includes('/valuebets');

    if (isPremiumRoute && plan !== 'pro') {
      return res.status(403).json({
        message: 'Recurso disponível apenas para assinantes Pro',
      });
    }

    next();
  }
}
