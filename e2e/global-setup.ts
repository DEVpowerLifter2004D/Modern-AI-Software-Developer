import { execFileSync } from 'node:child_process'
import { existsSync, rmSync } from 'node:fs'
import path from 'node:path'

export default function globalSetup(): void {
  const serverDir = path.resolve(__dirname, '..', 'server')
  const prismaCli = path.resolve(serverDir, '..', 'node_modules', 'prisma', 'build', 'index.js')
  const databaseUrl = process.env.E2E_DATABASE_URL ?? 'file:./e2e.db'
  const dbFile = databaseUrl.replace(/^file:/, '')
  const dbPath = path.resolve(serverDir, 'prisma', dbFile)

  for (const file of [dbPath, `${dbPath}-journal`]) {
    if (!existsSync(file)) continue
    try {
      rmSync(file, { force: true, maxRetries: 5, retryDelay: 200 })
    } catch {
      // A stale file locked by another process is harmless: the config gives
      // every run a fresh database name, so the server never opens this one.
    }
  }

  execFileSync(process.execPath, [prismaCli, 'db', 'push', '--skip-generate'], {
    cwd: serverDir,
    env: { ...process.env, DATABASE_URL: databaseUrl },
    stdio: 'pipe',
  })
}
