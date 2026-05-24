import { AuthenticateUserUseCase } from '../../../application/use-cases/users/authenticate-user-use-case'
import { PrismaUserRepository } from '../../database/prisma/repositories/prisma-user-repository'
import { BcryptHashProvider } from '../../providers/bcrypt-hash-provider'

export function makeAuthenticateUserUseCase() {
  const userRepository = new PrismaUserRepository()
  const hashProvider = new BcryptHashProvider()
  return new AuthenticateUserUseCase(userRepository, hashProvider)
}
