import pino from 'pino'

export interface Logger {
  info(msg: string, data?: Record<string, unknown>): void
  warn(msg: string, data?: Record<string, unknown>): void
  error(msg: string, data?: Record<string, unknown>): void
  debug(msg: string, data?: Record<string, unknown>): void
  child(bindings: Record<string, unknown>): Logger
}

export function createLogger(name: string): Logger {
  const base = pino({
    name,
    level: process.env.LOG_LEVEL ?? 'info',
    transport:
      process.env.NODE_ENV === 'development'
        ? { target: 'pino/file', options: { destination: 1 } }
        : undefined,
  })

  return wrapPino(base)
}

function wrapPino(instance: pino.Logger): Logger {
  return {
    info: (msg, data) => (data ? instance.info(data, msg) : instance.info(msg)),
    warn: (msg, data) => (data ? instance.warn(data, msg) : instance.warn(msg)),
    error: (msg, data) =>
      data ? instance.error(data, msg) : instance.error(msg),
    debug: (msg, data) =>
      data ? instance.debug(data, msg) : instance.debug(msg),
    child: (bindings) => wrapPino(instance.child(bindings)),
  }
}
