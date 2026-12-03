import { execFileSync } from 'node:child_process'
import { existsSync, rmSync } from 'node:fs'
import path from 'node:path'

export default function globalSetup(): void {
  const serverDir = path.resolve(__dirname, '..', 'server')
  const prismaCli = path.resolve(serverDir, '..', 'node_modules', 'prisma', 'build', 'index.js')
  const dbPath = path.resolve(serverDir, 'prisma/e2e.db')

  for (const file of [dbPath, `${dbPath}-journal`]) {
    if (existsSync(file)) rmSync(file)
  }

  execFileSync(process.execPath, [prismaCli, 'db', 'push', '--skip-generate'], {
    cwd: serverDir,
    env: { ...process.env, DATABASE_URL: 'file:./e2e.db' },
    stdio: 'pipe',
  })
}
