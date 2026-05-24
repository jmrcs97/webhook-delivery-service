import { QueueProvider } from '../../application/providers/queue-provider'
import { webhookQueue } from '../../../queues/webhook-queue'

export class BullMQQueueProvider implements QueueProvider {
  async addWebhookJob(data: { webhookId: string; url: string; secret: string; type: string; data: any }): Promise<void> {
    await webhookQueue.add('deliver', data)
  }
}
