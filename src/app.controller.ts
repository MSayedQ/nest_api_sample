import { Controller, Get, Query } from '@nestjs/common';
import { AppService } from './app.service';
import { Public } from './common/decorators/public.decorator';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Public()
  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Public()
  @Get('greeting')
  getGreeting(
    @Query('name') name: string,
    @Query('lastName') lastName: string,
  ): string {
    return this.appService.getGreeting(name, lastName);
  }
}
