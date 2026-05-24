import { Webhook } from '@prisma/client'
import { WebhookRepository } from '../../repositories/webhook-repository'

interface ListWebhooksUseCaseRequest {
  userId: string
}

interface ListWebhooksUseCaseResponse {
  webhooks: Webhook[]
}

export class ListWebhooksUseCase {
  constructor(
    private webhookRepository: WebhookRepository
  ) {}

  async execute({ userId }: ListWebhooksUseCaseRequest): Promise<ListWebhooksUseCaseResponse> {
    const webhooks = await this.webhookRepository.findByUserId(userId)
    return { webhooks }
  }
}
