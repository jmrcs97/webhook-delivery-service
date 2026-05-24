export interface SignatureProvider {
  generate(payload: string, secret: string): string
}
