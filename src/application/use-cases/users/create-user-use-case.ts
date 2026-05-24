import { User } from '@prisma/client'
import { UserRepository } from '../../repositories/user-repository'
import { HashProvider } from '../../providers/hash-provider'
import { UserAlreadyExistsError } from '../../errors/user-already-exists-error'

interface CreateUserUseCaseRequest {
  email: string
  passwordRaw: string
}

interface CreateUserUseCaseResponse {
  user: User
}

export class CreateUserUseCase {
  constructor(
    private userRepository: UserRepository,
    private hashProvider: HashProvider
  ) {}

  async execute({ email, passwordRaw }: CreateUserUseCaseRequest): Promise<CreateUserUseCaseResponse> {
    const userWithSameEmail = await this.userRepository.findByEmail(email)

    if (userWithSameEmail) {
      throw new UserAlreadyExistsError()
    }

    const passwordHash = await this.hashProvider.hash(passwordRaw)

    const user = await this.userRepository.create({
      email,
      passwordHash,
    })

    return { user }
  }
}
