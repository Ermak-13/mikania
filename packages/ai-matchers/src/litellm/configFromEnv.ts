import { z } from 'zod';
import type { AITextMatcherConfig } from '../types.js';

const envSchema = z.object({
  LITELLM_API: z.enum(['decisions', 'completions', 'chat-completions']).default('decisions'),
  LITELLM_BASE_URL: z.string().min(1),
  LITELLM_API_KEY: z.string().min(1),
  LITELLM_MODEL: z.string().min(1),
});

export function getConfigFromEnv(values: Record<string, unknown>): AITextMatcherConfig {
  const env = envSchema.parse(values);
  const connection = {
    provider: 'litellm' as const,
    baseURL: env.LITELLM_BASE_URL,
    apiKey: env.LITELLM_API_KEY,
    model: env.LITELLM_MODEL,
  };

  if (env.LITELLM_API === 'completions') {
    return { connection: { ...connection, api: env.LITELLM_API } };
  }

  if (env.LITELLM_API === 'chat-completions') {
    return { connection: { ...connection, api: env.LITELLM_API } };
  }

  return { connection };
}
