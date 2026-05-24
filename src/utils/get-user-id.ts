import { FastifyRequest } from 'fastify'

export function getUserId(req: FastifyRequest): string {
    return (req.user as any).sub
}