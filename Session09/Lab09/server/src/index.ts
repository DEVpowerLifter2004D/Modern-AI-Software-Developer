import 'dotenv/config'
import './config.js'
import app from './app.js'

const PORT = Number(process.env.PORT) || 3000

app.listen(PORT, () => {
  console.log(
    JSON.stringify({ level: 30, msg: 'server listening', port: PORT, env: process.env.NODE_ENV ?? 'development' }),
  )
})
