import { Controller, Get } from '@nestjs/common';

@Controller()
export class ApiController {
  @Get('health')
  health() {
    return { service: 'analisebet-api', status: 'ok' };
  }
}
