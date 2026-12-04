import { Controller, Get, Post, Delete, Body, Param } from '@nestjs/common';
import { AppService } from './app.service.js';

@Controller('expenses')
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  async getAll() {
    return { version: '2.0', data: await this.appService.findAll() };
  }

  @Post()
  create(@Body() body: { title: string; amount: number }) {
    return this.appService.create(body.title, body.amount);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.appService.remove(Number(id));
  }
}