import 'dotenv/config'

function required(name: string): string {
    const value = process.env[name]
    if (!value) {
        throw new Error(`Missing environment variable: ${name}`)
    }
    return value
}

export const env = {
    PORT: Number(process.env.PORT ?? 3333),
    NODE_ENV: process.env.NODE_ENV ?? 'development',

    JWT_SECRET: required('JWT_SECRET'),
    JWT_EXPIRES_IN: required('JWT_EXPIRES_IN'),

    POSTGRES_USER: required('POSTGRES_USER'),
    POSTGRES_PASSWORD: required('POSTGRES_PASSWORD'),
    POSTGRES_DB: required('POSTGRES_DB'),

    DATABASE_URL: required('DATABASE_URL'),

    REDIS_HOST: required('REDIS_HOST'),
    REDIS_PORT: Number(required('REDIS_PORT')),
} 