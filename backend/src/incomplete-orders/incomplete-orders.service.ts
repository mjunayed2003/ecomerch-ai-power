import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateIncompleteOrderDto } from './dto/create-incomplete-order.dto.js';

@Injectable()
export class IncompleteOrdersService {
  constructor(private readonly prisma: PrismaService) {}

  async upsert(dto: CreateIncompleteOrderDto) {
    const existing = await this.prisma.incompleteOrder.findFirst({
      where: {
        customerPhone: dto.customerPhone,
        isRecovered: false,
      },
      orderBy: { createdAt: 'desc' },
    });

    const cartItemsJson = dto.cartItemsJson as Prisma.InputJsonValue;

    if (existing) {
      return this.prisma.incompleteOrder.update({
        where: { id: existing.id },
        data: {
          customerName: dto.customerName ?? existing.customerName,
          shippingAddress: dto.shippingAddress ?? existing.shippingAddress,
          cartItemsJson,
        },
      });
    }

    return this.prisma.incompleteOrder.create({
      data: {
        customerName: dto.customerName,
        customerPhone: dto.customerPhone,
        shippingAddress: dto.shippingAddress,
        cartItemsJson,
      },
    });
  }

  async findAllUnrecovered() {
    return this.prisma.incompleteOrder.findMany({
      where: { isRecovered: false },
      orderBy: { updatedAt: 'desc' },
    });
  }
}
