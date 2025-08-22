import { Controller, Get , Post , Body } from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Get()
  async getTodos() {
    return this.appService.getTodos();
  }

  @Post()
  async addTodo(@Body('title') title: string) {
    return this.appService.addTodo(title);
  }
}


