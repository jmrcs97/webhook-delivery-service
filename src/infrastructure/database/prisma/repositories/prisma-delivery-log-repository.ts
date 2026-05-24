import { Prisma, DeliveryLog } from '@prisma/client'
import { DeliveryLogRepository } from '../../../application/repositories/delivery-log-repository'
import { prisma } from '../../../../lib/prisma'

export class PrismaDeliveryLogRepository implements DeliveryLogRepository {
  async create(data: Prisma.DeliveryLogUncheckedCreateInput): Promise<DeliveryLog> {
    return prisma.deliveryLog.create({ data })
  }

  async update(id: string, data: Prisma.DeliveryLogUncheckedUpdateInput): Promise<DeliveryLog> {
    return prisma.deliveryLog.update({ where: { id }, data })
  }
}
