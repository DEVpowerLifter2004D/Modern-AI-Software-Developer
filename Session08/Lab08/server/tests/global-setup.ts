import { execFileSync } from 'node:child_process'
import { existsSync, rmSync } from 'node:fs'
import path from 'node:path'

/**
 * Creates a fresh SQLite database for the test run.
 * The development database (server/prisma/dev.db) is never touched.
 */
export default function setup(): void {
  const serverDir = path.resolve(__dirname, '..')
  const prismaCli = path.resolve(serverDir, '..', 'node_modules', 'prisma', 'build', 'index.js')
  const dbPath = path.resolve(serverDir, 'prisma/test.db')

  for (const file of [dbPath, `${dbPath}-journal`]) {
    if (existsSync(file)) rmSync(file)
  }

  execFileSync(process.execPath, [prismaCli, 'db', 'push', '--skip-generate'], {
    cwd: serverDir,
    env: { ...process.env, DATABASE_URL: 'file:./test.db' },
    stdio: 'pipe',
  })
}
