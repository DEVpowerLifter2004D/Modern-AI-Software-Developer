import { execSync } from 'node:child_process'
import { existsSync, rmSync } from 'node:fs'
import path from 'node:path'

export default function globalSetup(): void {
  const serverDir = path.resolve(__dirname, '..', 'server')
  const dbPath = path.resolve(serverDir, 'prisma/e2e.db')

  for (const file of [dbPath, `${dbPath}-journal`]) {
    if (existsSync(file)) rmSync(file)
  }

  execSync('npx prisma db push --skip-generate', {
    cwd: serverDir,
    env: { ...process.env, DATABASE_URL: 'file:./e2e.db' },
    stdio: 'pipe',
  })
}
