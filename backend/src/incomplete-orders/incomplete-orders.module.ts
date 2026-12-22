import { Module } from '@nestjs/common';
import { IncompleteOrdersController } from './incomplete-orders.controller.js';
import { IncompleteOrdersService } from './incomplete-orders.service.js';

@Module({
  controllers: [IncompleteOrdersController],
  providers: [IncompleteOrdersService],
  exports: [IncompleteOrdersService],
})
export class IncompleteOrdersModule {}
