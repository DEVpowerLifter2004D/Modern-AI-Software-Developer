import 'dotenv/config'

// Must be set before any module imports the Prisma client.
process.env.DATABASE_URL = 'file:./test.db'
process.env.NODE_ENV = 'test'
