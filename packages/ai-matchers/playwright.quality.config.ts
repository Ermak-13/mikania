import { fileURLToPath } from 'node:url';
import { defineConfig } from '@playwright/test';
import { createProjectsFromDir } from './createProjectsFromDir.js';
import type { MatcherOptions } from './tests/fixtures.js';

export default defineConfig<MatcherOptions>({
  testDir: './tests',
  reporter: [
    ['list'],
    ['json', {
      outputFile: fileURLToPath(new URL('./playwright-report/quality.json', import.meta.url)),
    }],
  ],
  workers: 5,
  fullyParallel: true,
  retries: 0,
  timeout: 60_000,
  grep: /@quality/,
  projects: createProjectsFromDir('./env/models/'),
});
