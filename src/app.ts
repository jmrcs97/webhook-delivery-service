import Fastify from "fastify"
import helmet from "@fastify/helmet"
import { fastifyJwt } from "@fastify/jwt"
import { env } from "./config/env"
import { usersRoutes } from "./infrastructure/http/routes/users.routes"
import { webhooksRoutes } from "./infrastructure/http/routes/webhooks.routes"
import { eventsRoutes } from "./infrastructure/http/routes/events.routes"
import { ZodError } from "zod"

export const app = Fastify()

app.register(helmet)
app.register(fastifyJwt, {
    secret: env.JWT_SECRET,
})

app.get("/health", () => {
    return { status: "ok" }
})

app.register(usersRoutes, { prefix: '/auth' })
app.register(webhooksRoutes, { prefix: '/webhooks' })
app.register(eventsRoutes, { prefix: '/events' })

app.setErrorHandler((error, _, reply) => {
  if (error instanceof ZodError) {
    return reply
      .status(400)
      .send({ message: 'Validation error.', issues: error.format() })
  }

  console.error(error)

  return reply.status(500).send({ message: 'Internal server error.' })
})
