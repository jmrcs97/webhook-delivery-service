import { User } from '@prisma/client'
import { UserRepository } from '../../repositories/user-repository'
import { HashProvider } from '../../providers/hash-provider'
import { InvalidCredentialsError } from '../../errors/invalid-credentials-error'

interface AuthenticateUserUseCaseRequest {
  email: string
  passwordRaw: string
}

interface AuthenticateUserUseCaseResponse {
  user: User
}

export class AuthenticateUserUseCase {
  constructor(
    private userRepository: UserRepository,
    private hashProvider: HashProvider
  ) {}

  async execute({ email, passwordRaw }: AuthenticateUserUseCaseRequest): Promise<AuthenticateUserUseCaseResponse> {
    const user = await this.userRepository.findByEmail(email)

    if (!user) {
      throw new InvalidCredentialsError()
    }

    const isPasswordValid = await this.hashProvider.compare(passwordRaw, user.passwordHash)

    if (!isPasswordValid) {
      throw new InvalidCredentialsError()
    }

    return { user }
  }
}
