import { ListWebhooksUseCase } from '../../../application/use-cases/webhooks/list-webhooks-use-case'
import { PrismaWebhookRepository } from '../../database/prisma/repositories/prisma-webhook-repository'

export function makeListWebhooksUseCase() {
  const webhookRepository = new PrismaWebhookRepository()
  return new ListWebhooksUseCase(webhookRepository)
}
