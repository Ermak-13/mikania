import type { AITextMatcherOptions, OpenRouterAITextMatcherConfig } from '../types.js';
import { OpenAIService } from '../openai/service.js';
import { readCost } from './readCost.js';

const OPENROUTER_BASE_URL = 'https://openrouter.ai/api/v1';

export const createToMatchAIText = (config: OpenRouterAITextMatcherConfig) => {
  const { connection, request = {} } = config;
  const service = new OpenAIService({ ...connection, baseURL: OPENROUTER_BASE_URL }, readCost);

  return async (
    actual: string,
    criterion: string,
    { timeout = request.timeout }: AITextMatcherOptions = {},
  ) => {
    const { value: verdict, cost } = await service.chat(actual, criterion, {
      timeout,
      prompt: request.prompt,
    });
    config.onCost?.(cost);

    return {
      pass: verdict.pass,
      message: () => `Criterion ${verdict.pass ? 'matched' : 'did not match'}: ${verdict.reason}`,
    };
  };
};
