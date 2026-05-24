import { DeliverWebhookUseCase } from '../../../application/use-cases/webhooks/deliver-webhook-use-case'
import { PrismaDeliveryLogRepository } from '../../database/prisma/repositories/prisma-delivery-log-repository'
import { HmacSignatureProvider } from '../../providers/hmac-signature-provider'

export function makeDeliverWebhookUseCase() {
  const deliveryLogRepository = new PrismaDeliveryLogRepository()
  const signatureProvider = new HmacSignatureProvider()
  return new DeliverWebhookUseCase(deliveryLogRepository, signatureProvider)
}
