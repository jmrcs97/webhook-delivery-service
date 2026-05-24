import { FastifyInstance } from 'fastify'
import { WebhooksController } from '../controllers/webhooks-controller'
import { verifyJWT } from '../../../middlewares/auth'

export async function webhooksRoutes(app: FastifyInstance) {
  const webhooksController = new WebhooksController()

  app.addHook('onRequest', verifyJWT)

  app.post('/', webhooksController.create.bind(webhooksController))
  app.get('/', webhooksController.list.bind(webhooksController))
  app.delete('/:id', webhooksController.delete.bind(webhooksController))
}
