import { Controller, Get, Query } from '@nestjs/common';
import { UsersService } from './users.service';

@Controller('user')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get('dashboard')
  getDashboard(@Query('userId') userId = '1') {
    return this.usersService.getDashboard(Number(userId));
  }
}
