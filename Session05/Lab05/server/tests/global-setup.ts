import { execSync } from 'node:child_process'
import { existsSync, rmSync } from 'node:fs'
import path from 'node:path'

/**
 * Creates a fresh SQLite database for the test run.
 * The development database (server/prisma/dev.db) is never touched.
 */
export default function setup(): void {
  const serverDir = path.resolve(__dirname, '..')
  const dbPath = path.resolve(serverDir, 'prisma/test.db')

  for (const file of [dbPath, `${dbPath}-journal`]) {
    if (existsSync(file)) rmSync(file)
  }

  execSync('npx prisma db push --skip-generate', {
    cwd: serverDir,
    env: { ...process.env, DATABASE_URL: 'file:./test.db' },
    stdio: 'pipe',
  })
}
