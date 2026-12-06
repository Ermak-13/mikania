import { readFileSync } from 'node:fs';
import { parseEnv } from 'node:util';

export function getEnvFromFile(path: string) {
  return parseEnv(readFileSync(path, 'utf8'));
}
