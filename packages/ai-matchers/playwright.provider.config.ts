import { fileURLToPath } from 'node:url';
import { defineConfig } from '@playwright/test';
import { createProjectsFromDir } from './createProjectsFromDir.js';
import type { MatcherOptions } from './tests/fixtures.js';

export default defineConfig<MatcherOptions>({
  testDir: './tests',
  reporter: [
    ['list'],
    ['json', {
      outputFile: fileURLToPath(new URL('./playwright-report/provider.json', import.meta.url)),
    }],
  ],
  workers: 1,
  retries: 0,
  timeout: 60_000,
  grep: /@provider/,
  projects: createProjectsFromDir('./env/providers/'),
});
