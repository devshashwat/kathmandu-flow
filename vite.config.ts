import { readFileSync } from 'node:fs'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'

export default defineConfig({
  base: './',
  build: { license: { fileName: 'third-party-licenses.md' } },
  plugins: [
    react(),
    {
      name: 'kathmandu-flow-distribution-notices',
      apply: 'build',
      generateBundle() {
        for (const fileName of [
          'LICENSE',
          'NOTICE.md',
          'DATA_POLICY.md',
          'docs/DATA_SOURCES.md',
          'docs/MAP_DETAILS.md',
          'docs/TERRAIN.md',
          'docs/VOICE_CREDITS.md',
          'docs/STREET_AUDIO.md',
          'docs/LANDMARKS.md',
        ]) {
          this.emitFile({
            type: 'asset',
            fileName,
            source: readFileSync(new URL(fileName, import.meta.url)),
          })
        }
      },
    },
  ],
  server: { strictPort: true },
  preview: { strictPort: true },
  test: {
    include: ['src/**/*.test.ts', 'src/**/*.test.tsx', 'tests/unit/**/*.test.ts'],
  },
})
