import { accessSync, constants, statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

import { defineConfig } from '@playwright/test';
import type { MatcherOptions } from './tests/fixtures.js';

export default defineConfig<MatcherOptions>({
  testDir: './tests',
  grep: /@provider/,
  reporter: 'list',
  workers: 1,
  retries: 0,
  timeout: 60_000,
  projects: [loadProject('./env/default.env')],
});

function loadProject(profile: string) {
  const envFile = fileURLToPath(new URL(profile, import.meta.url));
  accessSync(envFile, constants.R_OK);
  if (!statSync(envFile).isFile()) {
    throw new Error(`Profile is not a regular file: ${envFile}`);
  }

  return {
    name: profile.slice(profile.lastIndexOf('/') + 1, -4),
    metadata: { envFile },
    use: { aiMatcherProfile: envFile },
  };
}
