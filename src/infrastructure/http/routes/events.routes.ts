import { FastifyInstance } from 'fastify'
import { EventsController } from '../controllers/events-controller'

export async function eventsRoutes(app: FastifyInstance) {
  const eventsController = new EventsController()

  app.post('/', eventsController.dispatch.bind(eventsController))
}
