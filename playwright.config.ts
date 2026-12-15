import { env } from 'node:process'
import { defineConfig } from '@playwright/test'

const preview = env.KATHMANDU_TEST_BASE_URL
const localUrl = 'http://127.0.0.1:4173/'

export default defineConfig({
  testDir: './tests',
  testMatch: ['e2e/**/*.spec.ts', 'a11y/**/*.spec.ts', 'visual/**/*.spec.ts'],
  projects: [
    { name: 'quest', testMatch: '**/quest*.spec.ts' },
    ...(!preview
      ? [
          {
            name: 'archive',
            testIgnore: '**/quest*.spec.ts',
            use: { baseURL: 'http://127.0.0.1:4174/' },
          },
        ]
      : []),
  ],
  outputDir: 'test-results',
  timeout: 90_000,
  workers: 1,
  use: {
    baseURL: preview ? `${preview.replace(/\/$/, '')}/` : localUrl,
    browserName: 'chromium',
    viewport: { width: 1440, height: 900 },
    trace: 'retain-on-failure',
    launchOptions: {
      executablePath: env.KATHMANDU_CHROMIUM_PATH,
      args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'],
    },
  },
  webServer: preview
    ? undefined
    : [
        {
          command: 'npm run dev -- --host 127.0.0.1 --port 4174 --mode archive --bypass-lock',
          url: 'http://127.0.0.1:4174/',
        },
        {
          command: 'npm run dev -- --host 127.0.0.1 --port 4173 --strictPort --bypass-lock',
          url: localUrl,
          reuseExistingServer: !env.CI,
        },
      ],
})
