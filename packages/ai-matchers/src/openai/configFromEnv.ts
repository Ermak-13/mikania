import { z } from 'zod';
import type { AITextMatcherConfig } from '../types.js';

const envSchema = z.object({
  OPENAI_API: z.enum(['decisions', 'chat-completions']).default('decisions'),
  OPENAI_API_KEY: z.string().min(1),
  OPENAI_MODEL: z.string().min(1),
});

export function getConfigFromEnv(values: Record<string, unknown>): AITextMatcherConfig {
  const env = envSchema.parse(values);
  const connection = {
    provider: 'openai' as const,
    apiKey: env.OPENAI_API_KEY,
    model: env.OPENAI_MODEL,
  };

  if (env.OPENAI_API === 'chat-completions') {
    return { connection: { ...connection, api: env.OPENAI_API } };
  }

  return { connection };
}
