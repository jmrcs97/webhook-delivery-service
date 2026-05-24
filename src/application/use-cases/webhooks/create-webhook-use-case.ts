import { Webhook } from '@prisma/client'
import { WebhookRepository } from '../../repositories/webhook-repository'
import crypto from 'crypto'

interface CreateWebhookUseCaseRequest {
  userId: string
  url: string
  events: string[]
}

interface CreateWebhookUseCaseResponse {
  webhook: Webhook
}

export class CreateWebhookUseCase {
  constructor(
    private webhookRepository: WebhookRepository
  ) {}

  async execute({ userId, url, events }: CreateWebhookUseCaseRequest): Promise<CreateWebhookUseCaseResponse> {
    const secret = crypto.randomBytes(32).toString('hex')

    const webhook = await this.webhookRepository.create({
      userId,
      url,
      events,
      secret
    })

    return { webhook }
  }
}
