import { Controller, Get } from '@nestjs/common';
// eslint-disable-next-line ts/consistent-type-imports -- Nest 通过运行时参数类型注入服务。
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }
}
