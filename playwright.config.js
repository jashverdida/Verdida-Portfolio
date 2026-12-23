import { defineConfig, devices } from '@playwright/test'

// Set BASE_URL to test a build that is already being served, such as the old site.
const baseURL = process.env.BASE_URL

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  workers: 4,
  timeout: 20_000,
  reporter: 'list',
  use: { baseURL: baseURL ?? 'http://localhost:4173' },
  webServer: baseURL ? undefined : {
    command: 'npx vite build && npx vite preview --port 4173 --strictPort',
    url: 'http://localhost:4173',
    reuseExistingServer: false,
  },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'] } },
    { name: 'mobile-360', use: { ...devices['Pixel 7'], viewport: { width: 360, height: 740 } } },
  ],
})
