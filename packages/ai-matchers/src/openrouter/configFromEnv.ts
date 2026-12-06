import { z } from 'zod';
import type { AITextMatcherConfig } from '../types.js';

const envSchema = z.object({
  OPENROUTER_API_KEY: z.string().min(1),
  OPENROUTER_MODEL: z.string().min(1),
});

export function getConfigFromEnv(values: Record<string, unknown>): AITextMatcherConfig {
  const env = envSchema.parse(values);

  return {
    connection: {
      provider: 'openrouter',
      apiKey: env.OPENROUTER_API_KEY,
      model: env.OPENROUTER_MODEL,
    },
  };
}
