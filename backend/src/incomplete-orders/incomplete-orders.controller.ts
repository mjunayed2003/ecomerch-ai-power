import { Body, Controller, Get, Post } from '@nestjs/common';
import { CreateIncompleteOrderDto } from './dto/create-incomplete-order.dto.js';
import { IncompleteOrdersService } from './incomplete-orders.service.js';

@Controller('incomplete-orders')
export class IncompleteOrdersController {
  constructor(
    private readonly incompleteOrdersService: IncompleteOrdersService,
  ) {}

  @Post()
  upsert(@Body() dto: CreateIncompleteOrderDto) {
    return this.incompleteOrdersService.upsert(dto);
  }

  @Get()
  findAllUnrecovered() {
    return this.incompleteOrdersService.findAllUnrecovered();
  }
}
