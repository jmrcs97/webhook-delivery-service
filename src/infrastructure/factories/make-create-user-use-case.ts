import { CreateUserUseCase } from '../../../application/use-cases/users/create-user-use-case'
import { PrismaUserRepository } from '../../database/prisma/repositories/prisma-user-repository'
import { BcryptHashProvider } from '../../providers/bcrypt-hash-provider'

export function makeCreateUserUseCase() {
  const userRepository = new PrismaUserRepository()
  const hashProvider = new BcryptHashProvider()
  return new CreateUserUseCase(userRepository, hashProvider)
}
