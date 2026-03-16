import { Injectable } from '@nestjs/common';
import { AuthDto } from './auth.dto';

@Injectable()
export class AuthService {
  login(payload: AuthDto) {
    return { accessToken: 'mock-jwt-token', user: { email: payload.email, plan: 'free' } };
  }

  register(payload: AuthDto) {
    return { id: 1, email: payload.email, plan: 'free' };
  }
}
