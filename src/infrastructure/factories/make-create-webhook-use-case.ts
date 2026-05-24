import { CreateWebhookUseCase } from '../../../application/use-cases/webhooks/create-webhook-use-case'
import { PrismaWebhookRepository } from '../../database/prisma/repositories/prisma-webhook-repository'

export function makeCreateWebhookUseCase() {
  const webhookRepository = new PrismaWebhookRepository()
  return new CreateWebhookUseCase(webhookRepository)
}
