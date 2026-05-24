import { Worker } from 'bullmq'
import { redis } from '../lib/redis'
import { makeDeliverWebhookUseCase } from '../infrastructure/factories/make-deliver-webhook-use-case'

new Worker(
    'webhook-delivery',
    async (job) => {
        const { webhookId, url, secret, type, data } = job.data

        const deliverWebhookUseCase = makeDeliverWebhookUseCase()

        await deliverWebhookUseCase.execute({
            webhookId,
            url,
            secret,
            type,
            data,
            attemptsMade: job.attemptsMade
        })
    },
    {
        connection: redis,
    }
)