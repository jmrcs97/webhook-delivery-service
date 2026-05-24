import { Queue } from 'bullmq'
import { redis } from '../lib/redis'

export const webhookQueue = new Queue('webhook-delivery', {
    connection: redis,
})