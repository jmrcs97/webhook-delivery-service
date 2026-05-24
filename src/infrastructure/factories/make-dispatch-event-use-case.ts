import { DispatchEventUseCase } from '../../../application/use-cases/events/dispatch-event-use-case'
import { PrismaWebhookRepository } from '../../database/prisma/repositories/prisma-webhook-repository'
import { BullMQQueueProvider } from '../../providers/bullmq-queue-provider'

export function makeDispatchEventUseCase() {
  const webhookRepository = new PrismaWebhookRepository()
  const queueProvider = new BullMQQueueProvider()
  return new DispatchEventUseCase(webhookRepository, queueProvider)
}
