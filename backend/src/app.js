import express from 'express'

const app = express()

app.use(express.json())

app.get('/api/health', (req, res) => {
    res.status(200).json({
        status: 'ok',
        message: 'Premier League API is running',
    })
})

// 404 handler
app.use((req, res) => {
    res.status(404).json({
        status: 'error',
        message: 'Route not found',
    })
})

// Centralised error handler
app.use((err, req, res, next) => {
    console.error(err.stack)

    if (res.headersSent) {
        return next(err)
    }

    const statusCode = err.status || 500

    res.status(statusCode).json({
        status: 'error',
        message: 'Internal server error',
    })
})

export default app
