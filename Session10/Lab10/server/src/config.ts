const required = ['DATABASE_URL'] as const

const missing = required.filter((name) => !process.env[name]?.trim())

if (missing.length > 0) {
  console.error(
    `Missing required environment variable(s): ${missing.join(', ')}. ` +
      'Copy .env.example to server/.env and set DATABASE_URL before starting the server.',
  )
  process.exit(1)
}
