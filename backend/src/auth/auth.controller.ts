import { Body, Controller, Post } from '@nestjs/common';
import { AuthDto } from './auth.dto';
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('login')
  login(@Body() payload: AuthDto) {
    return this.authService.login(payload);
  }

  @Post('register')
  register(@Body() payload: AuthDto) {
    return this.authService.register(payload);
  }
}
