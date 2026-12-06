import { z } from 'zod';
import type { AITextMatcherConfig } from './types.js';
import { getConfigFromEnv as getLiteLLMConfigFromEnv } from './litellm/configFromEnv.js';
import { getConfigFromEnv as getOpenAIConfigFromEnv } from './openai/configFromEnv.js';
import { getConfigFromEnv as getOpenRouterConfigFromEnv } from './openrouter/configFromEnv.js';

const providerSchema = z.enum(['litellm', 'openai', 'openrouter']).default('litellm');

export function getAITextMatcherConfigFromEnv(env: Record<string, unknown>): AITextMatcherConfig {
  const provider = providerSchema.parse(env.AI_TEXT_MATCHER_PROVIDER);

  if (provider === 'litellm') {
    return getLiteLLMConfigFromEnv(env);
  }

  if (provider === 'openai') {
    return getOpenAIConfigFromEnv(env);
  }

  return getOpenRouterConfigFromEnv(env);
}
