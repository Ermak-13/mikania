import { accessSync, constants, readdirSync, statSync } from 'node:fs';
import { join, basename } from 'node:path';
import { fileURLToPath } from 'node:url';

class ProfileDirectoryReadError extends Error {
  override name = 'ProfileDirectoryReadError';

  constructor(folder: string) {
    super(`Cannot read profile directory ${folder}. Copy profiles from env-example/.`);
  }
}

class EmptyProfileDirectoryError extends Error {
  override name = 'EmptyProfileDirectoryError';

  constructor(folder: string) {
    super(`No .env profiles in ${folder}. Copy profiles from env-example/.`);
  }
}


export function createProjectsFromDir(directory: string) {
  const folder = fileURLToPath(new URL(directory, import.meta.url));
  let files: string[];

  try {
    files = readdirSync(folder, { withFileTypes: true })
      .filter(file => file.isFile() && file.name.endsWith('.env'))
      .map(file => file.name)
      .sort();
  } catch {
    throw new ProfileDirectoryReadError(folder);
  }

  if (files.length === 0) {
    throw new EmptyProfileDirectoryError(folder);
  }

  return files.map(file => {
    const envFile = join(folder, file);
    accessSync(envFile, constants.R_OK);
    if (!statSync(envFile).isFile()) {
      throw new Error(`Profile is not a regular file: ${envFile}`);
    }

    return {
      name: basename(file, '.env'),
      metadata: { envFile },
      use: { aiMatcherProfile: envFile },
    };
  });
}
