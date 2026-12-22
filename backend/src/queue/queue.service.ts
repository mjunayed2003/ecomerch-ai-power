import { Injectable, Logger, OnModuleDestroy } from '@nestjs/common';
import { Queue } from 'bullmq';

export interface AiOrderCallItem {
  productId: string;
  productName: string;
  quantity: number;
  unitPrice: number;
}

export interface AiOrderCallPayload {
  orderId: string;
  orderNumber: string;
  customerName: string;
  customerPhone: string;
  shippingAddress: string;
  totalAmount: number;
  deliveryCharge: number;
  note?: string | null;
  items: AiOrderCallItem[];
}

export const AI_CALL_QUEUE_NAME = 'ai-call-queue';
export const TRIGGER_AI_CALL_JOB = 'TRIGGER_AI_CALL';

@Injectable()
export class QueueService implements OnModuleDestroy {
  private readonly logger = new Logger(QueueService.name);
  private readonly aiCallQueue: Queue<AiOrderCallPayload>;

  constructor() {
    const host = process.env.REDIS_HOST || 'localhost';
    const port = Number(process.env.REDIS_PORT) || 6379;

    this.aiCallQueue = new Queue<AiOrderCallPayload>(AI_CALL_QUEUE_NAME, {
      connection: {
        host,
        port,
      },
    });
  }

  async triggerAiOrderCall(orderData: AiOrderCallPayload) {
    const job = await this.aiCallQueue.add(TRIGGER_AI_CALL_JOB, orderData, {
      attempts: 3,
      backoff: {
        type: 'exponential',
        delay: 5000,
      },
      removeOnComplete: true,
    });

    this.logger.log(
      `Enqueued ${TRIGGER_AI_CALL_JOB} job ${job.id} for order ${orderData.orderNumber}`,
    );

    return job;
  }

  async onModuleDestroy(): Promise<void> {
    await this.aiCallQueue.close();
  }
}
