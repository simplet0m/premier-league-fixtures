import { test } from 'node:test'
import assert from 'node:assert/strict'
import { once } from 'node:events'
import app from '../src/app.js'

test('GET /api/health returns HTTP 200', async () => {
    const server = app.listen(0, '127.0.0.1')

    await once(server, 'listening')

    try {
        const port = server.address().port
        const url = `http://127.0.0.1:${port}/api/health`

        const response = await fetch(url)
        const body = await response.json()

        assert.equal(response.status, 200)

        assert.deepEqual(body, {
            status: 'ok',
            message: 'Premier League API is running',
        })
    } finally {
        await new Promise((resolve, reject) => {
            server.close(error => {
                if (error) {
                    reject(error)
                } else {
                    resolve()
                }
            })
        })
    }
})
