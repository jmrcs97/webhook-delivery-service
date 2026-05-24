import { FastifyReply, FastifyRequest } from 'fastify'
import { z } from 'zod'
import { makeCreateWebhookUseCase } from '../../factories/make-create-webhook-use-case'
import { makeListWebhooksUseCase } from '../../factories/make-list-webhooks-use-case'
import { makeDeleteWebhookUseCase } from '../../factories/make-delete-webhook-use-case'
import { ResourceNotFoundError } from '../../../application/errors/resource-not-found-error'

export class WebhooksController {
  async create(req: FastifyRequest, reply: FastifyReply) {
    const createWebhookBodySchema = z.object({
      url: z.string().url(),
      events: z.array(z.string()).min(1),
    })

    const { url, events } = createWebhookBodySchema.parse(req.body)
    const userId = (req.user as any).sub

    const createWebhookUseCase = makeCreateWebhookUseCase()
    const { webhook } = await createWebhookUseCase.execute({
      userId,
      url,
      events,
    })

    return reply.status(201).send({ webhook })
  }

  async list(req: FastifyRequest, reply: FastifyReply) {
    const userId = (req.user as any).sub

    const listWebhooksUseCase = makeListWebhooksUseCase()
    const { webhooks } = await listWebhooksUseCase.execute({ userId })

    return reply.status(200).send({ webhooks })
  }

  async delete(req: FastifyRequest, reply: FastifyReply) {
    const deleteWebhookParamsSchema = z.object({
      id: z.string().uuid(),
    })

    const { id } = deleteWebhookParamsSchema.parse(req.params)
    const userId = (req.user as any).sub

    try {
      const deleteWebhookUseCase = makeDeleteWebhookUseCase()
      await deleteWebhookUseCase.execute({ webhookId: id, userId })
    } catch (err) {
      if (err instanceof ResourceNotFoundError) {
        return reply.status(404).send({ message: err.message })
      }
      throw err
    }

    return reply.status(204).send()
  }
}
