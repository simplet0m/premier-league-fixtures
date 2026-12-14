import { test, beforeEach, afterEach } from 'node:test'
import assert from 'node:assert/strict'
import { once } from 'node:events'
import app from '../src/app.js'

let server
let baseUrl

beforeEach(async () => {
    server = app.listen(0, '127.0.0.1')

    await once(server, 'listening')

    const port = server.address().port

    baseUrl = `http://127.0.0.1:${port}`
})

afterEach(async () => {
    if (!server) {
        return
    }

    await new Promise((resolve, reject) => {
        server.close(error => {
            if (error) {
                reject(error)
            } else {
                resolve()
            }
        })
    })
    server = undefined
    baseUrl = undefined
})

test('GET /api/health returns HTTP 200', async () => {
    const response = await fetch(`${baseUrl}/api/health`)
    const body = await response.json()

    assert.equal(response.status, 200)

    assert.match(
        response.headers.get('content-type') ?? '',
        /^application\/json\b/i
    )

    assert.deepEqual(body, {
        status: 'ok',
        message: 'Premier League API is running',
    })
})

test('GET unknown route returns HTTP 404', async () => {
    const response = await fetch(`${baseUrl}/api/nonexistent`)
    const body = await response.json()

    assert.equal(response.status, 404)

    assert.match(
        response.headers.get('content-type') ?? '',
        /^application\/json\b/i
    )

    assert.deepEqual(body, {
        status: 'error',
        message: 'Route not found',
    })
})
