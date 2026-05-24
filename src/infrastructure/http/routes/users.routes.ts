import { FastifyInstance } from 'fastify'
import { UsersController } from '../controllers/users-controller'

export async function usersRoutes(app: FastifyInstance) {
  const usersController = new UsersController()

  app.post('/register', usersController.register.bind(usersController))
  app.post('/login', usersController.login.bind(usersController))
}
