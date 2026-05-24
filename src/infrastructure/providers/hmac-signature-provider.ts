import crypto from 'crypto'
import { SignatureProvider } from '../../application/providers/signature-provider'

export class HmacSignatureProvider implements SignatureProvider {
  generate(payload: string, secret: string): string {
    return crypto
      .createHmac('sha256', secret)
      .update(payload)
      .digest('hex')
  }
}
