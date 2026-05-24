import { DeliveryLogRepository } from '../../repositories/delivery-log-repository'
import { SignatureProvider } from '../../providers/signature-provider'
import fetch from 'node-fetch'

interface DeliverWebhookUseCaseRequest {
  webhookId: string
  url: string
  secret: string
  type: string
  data: any
  attemptsMade: number
}

export class DeliverWebhookUseCase {
  constructor(
    private deliveryLogRepository: DeliveryLogRepository,
    private signatureProvider: SignatureProvider
  ) {}

  async execute({ webhookId, url, secret, type, data, attemptsMade }: DeliverWebhookUseCaseRequest): Promise<void> {
    const payloadString = JSON.stringify({ type, data })
    const signature = this.signatureProvider.generate(payloadString, secret)

    const log = await this.deliveryLogRepository.create({
      webhookId,
      eventType: type,
      payload: JSON.parse(payloadString),
      status: 'pending'
    })

    try {
      const res = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Webhook-Signature': signature
        },
        body: payloadString
      })

      await this.deliveryLogRepository.update(log.id, {
        status: res.ok ? 'success' : 'failed',
        response: await res.text(),
        attempts: attemptsMade + 1
      })
    } catch (err: any) {
      await this.deliveryLogRepository.update(log.id, {
        status: 'failed',
        response: err.message,
        attempts: attemptsMade + 1
      })
      throw err
    }
  }
}
