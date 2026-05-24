import bcrypt from 'bcrypt'
import { HashProvider } from '../../application/providers/hash-provider'

export class BcryptHashProvider implements HashProvider {
  async hash(payload: string): Promise<string> {
    return bcrypt.hash(payload, 8)
  }

  async compare(payload: string, hashed: string): Promise<boolean> {
    return bcrypt.compare(payload, hashed)
  }
}
