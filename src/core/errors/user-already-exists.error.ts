import { AppError } from './app-error'

export class UserAlreadyExistsError extends AppError {
  constructor() {
    super('E-mail already in use.', 409, 'USER_ALREADY_EXISTS')
  }
}
