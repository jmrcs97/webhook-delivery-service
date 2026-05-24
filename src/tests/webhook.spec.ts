import request from 'supertest'
import { app } from '../app'
import { describe, it, expect, beforeAll } from 'vitest'

describe('Webhook CRUD', () => {
    beforeAll(async () => {
        await app.ready()
    })

    it('should create webhook', async () => {
        const email = `web-${Date.now()}@test.com`
        const password = '123456'

        await request(app.server).post('/auth/register').send({ email, password })

        const login = await request(app.server)
            .post('/auth/login')
            .send({ email, password })

        const token = login.body.token

        const res = await request(app.server)
            .post('/webhooks')
            .set('Authorization', `Bearer ${token}`)
            .send({
                url: 'https://example.com',
                events: ['order.created'],
            })
            .expect(201)

        expect(res.body.webhook.id).toBeDefined()
    })
})