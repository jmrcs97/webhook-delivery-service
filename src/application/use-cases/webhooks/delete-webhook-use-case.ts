import { WebhookRepository } from '../../repositories/webhook-repository'
import { ResourceNotFoundError } from '../../errors/resource-not-found-error'

interface DeleteWebhookUseCaseRequest {
  userId: string
  webhookId: string
}

export class DeleteWebhookUseCase {
  constructor(
    private webhookRepository: WebhookRepository
  ) {}

  async execute({ userId, webhookId }: DeleteWebhookUseCaseRequest): Promise<void> {
    const webhook = await this.webhookRepository.findByIdAndUserId(webhookId, userId)

    if (!webhook) {
      throw new ResourceNotFoundError()
    }

    await this.webhookRepository.delete(webhookId)
  }
}
