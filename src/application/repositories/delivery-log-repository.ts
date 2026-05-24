import { Prisma, DeliveryLog } from '@prisma/client'

export interface DeliveryLogRepository {
  create(data: Prisma.DeliveryLogUncheckedCreateInput): Promise<DeliveryLog>
  update(id: string, data: Prisma.DeliveryLogUncheckedUpdateInput): Promise<DeliveryLog>
}
