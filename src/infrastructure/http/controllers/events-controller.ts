import { FastifyReply, FastifyRequest } from 'fastify'
import { z } from 'zod'
import { makeDispatchEventUseCase } from '../../factories/make-dispatch-event-use-case'

export class EventsController {
  async dispatch(req: FastifyRequest, reply: FastifyReply) {
    const dispatchEventBodySchema = z.object({
      type: z.string(),
      data: z.any(),
    })

    const { type, data } = dispatchEventBodySchema.parse(req.body)

    const dispatchEventUseCase = makeDispatchEventUseCase()
    await dispatchEventUseCase.execute({ type, data })

    return reply.status(202).send()
  }
}
