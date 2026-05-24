import { FastifyReply, FastifyRequest } from 'fastify'
import { z } from 'zod'
import { makeCreateUserUseCase } from '../../factories/make-create-user-use-case'
import { makeAuthenticateUserUseCase } from '../../factories/make-authenticate-user-use-case'
import { UserAlreadyExistsError } from '../../../application/errors/user-already-exists-error'
import { InvalidCredentialsError } from '../../../application/errors/invalid-credentials-error'

export class UsersController {
  async register(req: FastifyRequest, reply: FastifyReply) {
    const registerBodySchema = z.object({
      email: z.string().email(),
      password: z.string().min(6),
    })

    const { email, password } = registerBodySchema.parse(req.body)

    try {
      const createUserUseCase = makeCreateUserUseCase()
      await createUserUseCase.execute({ email, passwordRaw: password })
    } catch (err) {
      if (err instanceof UserAlreadyExistsError) {
        return reply.status(409).send({ message: err.message })
      }
      throw err
    }

    return reply.status(201).send()
  }

  async login(req: FastifyRequest, reply: FastifyReply) {
    const loginBodySchema = z.object({
      email: z.string().email(),
      password: z.string(),
    })

    const { email, password } = loginBodySchema.parse(req.body)

    try {
      const authenticateUserUseCase = makeAuthenticateUserUseCase()
      const { user } = await authenticateUserUseCase.execute({ email, passwordRaw: password })

      const token = await reply.jwtSign(
        { sub: user.id },
        { expiresIn: '7d' }
      )

      return reply.status(200).send({ token })
    } catch (err) {
      if (err instanceof InvalidCredentialsError) {
        return reply.status(400).send({ message: err.message })
      }
      throw err
    }
  }
}
