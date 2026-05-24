import request from 'supertest'
import { describe, it, expect, beforeAll } from 'vitest'
import { app } from '../app'

describe('Auth flow', () => {
    beforeAll(async () => {
        await app.ready()
    })

    it('should register and login', async () => {
        const email = `test-${Date.now()}@test.com`
        const password = '123456'

        await request(app.server)
            .post('/auth/register')
            .send({ email, password })
            .expect(201)

        const res = await request(app.server)
            .post('/auth/login')
            .send({ email, password })
            .expect(200)

        expect(res.body.token).toBeDefined()
    })
})