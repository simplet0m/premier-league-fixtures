import 'dotenv/config'
import app from './app.js'
import { config } from './config/env.js'

app.listen(config.port, () => {
    console.log(`Premier League API listening on port ${config.port}`)
})
