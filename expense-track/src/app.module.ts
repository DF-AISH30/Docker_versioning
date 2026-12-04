import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Expense } from './expense.entity.js';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      url: process.env.DATABASE_URL,
      entities: [Expense],
      synchronize: true, // Auto-creates the 'expenses' table
    }),
    TypeOrmModule.forFeature([Expense]),
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}