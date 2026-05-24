import { WebhookRepository } from '../../repositories/webhook-repository'
import { QueueProvider } from '../../providers/queue-provider'

interface DispatchEventUseCaseRequest {
  type: string
  data: any
}

export class DispatchEventUseCase {
  constructor(
    private webhookRepository: WebhookRepository,
    private queueProvider: QueueProvider
  ) {}

  async execute({ type, data }: DispatchEventUseCaseRequest): Promise<void> {
    const webhooks = await this.webhookRepository.findByEventType(type)

    for (const webhook of webhooks) {
      await this.queueProvider.addWebhookJob({
        webhookId: webhook.id,
        url: webhook.url,
        secret: webhook.secret,
        type,
        data
      })
    }
  }
}
