import { Prisma, Webhook } from '@prisma/client'

export interface WebhookRepository {
  create(data: Prisma.WebhookUncheckedCreateInput): Promise<Webhook>
  findByUserId(userId: string): Promise<Webhook[]>
  findByIdAndUserId(id: string, userId: string): Promise<Webhook | null>
  delete(id: string): Promise<void>
  findByEventType(eventType: string): Promise<Webhook[]>
}
