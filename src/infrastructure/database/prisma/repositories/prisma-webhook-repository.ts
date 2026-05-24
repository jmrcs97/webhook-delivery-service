import { Prisma, Webhook } from '@prisma/client'
import { WebhookRepository } from '../../../application/repositories/webhook-repository'
import { prisma } from '../../../../lib/prisma'

export class PrismaWebhookRepository implements WebhookRepository {
  async create(data: Prisma.WebhookUncheckedCreateInput): Promise<Webhook> {
    return prisma.webhook.create({ data })
  }

  async findByUserId(userId: string): Promise<Webhook[]> {
    return prisma.webhook.findMany({ where: { userId } })
  }

  async findByIdAndUserId(id: string, userId: string): Promise<Webhook | null> {
    return prisma.webhook.findFirst({ where: { id, userId } })
  }

  async delete(id: string): Promise<void> {
    await prisma.webhook.delete({ where: { id } })
  }

  async findByEventType(eventType: string): Promise<Webhook[]> {
    return prisma.webhook.findMany({
      where: {
        events: {
          has: eventType
        }
      }
    })
  }
}
