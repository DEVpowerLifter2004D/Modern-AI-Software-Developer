import { defineConfig, devices } from '@playwright/test'

// A fresh database per run: Windows can keep an old e2e.db locked after a crashed
// run, which would make deleting it fail before the tests even start.
const e2eDatabaseUrl = `file:./e2e-${Date.now()}.db`
process.env.E2E_DATABASE_URL = e2eDatabaseUrl
const clientPort = process.env.E2E_CLIENT_PORT ?? '5173'
const clientUrl = `http://127.0.0.1:${clientPort}`

export default defineConfig({
  testDir: './e2e',
  fullyParallel: false,
  workers: 1,
  reporter: 'list',
  globalSetup: './e2e/global-setup.ts',
  use: {
    baseURL: clientUrl,
    trace: 'on-first-retry',
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
  webServer: [
    {
      command: 'npm run dev --workspace=server',
      url: 'http://127.0.0.1:3000/health',
      reuseExistingServer: !process.env.CI,
      timeout: 120_000,
      env: { DATABASE_URL: e2eDatabaseUrl, PORT: '3000' },
    },
    {
      command: `npm run dev --workspace=client -- --host 127.0.0.1 --port ${clientPort} --strictPort`,
      url: clientUrl,
      reuseExistingServer: !process.env.CI,
      timeout: 120_000,
    },
  ],
})
