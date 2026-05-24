import { DeleteWebhookUseCase } from '../../../application/use-cases/webhooks/delete-webhook-use-case'
import { PrismaWebhookRepository } from '../../database/prisma/repositories/prisma-webhook-repository'

export function makeDeleteWebhookUseCase() {
  const webhookRepository = new PrismaWebhookRepository()
  return new DeleteWebhookUseCase(webhookRepository)
}
