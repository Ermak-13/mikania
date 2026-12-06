import type { AITextMatcherOptions, OpenAIChatCompletionsAITextMatcherConfig } from '../types.js';
import { readCost } from './readCost.js';
import { OpenAIService } from './service.js';

export const createToMatchAIText = (config: OpenAIChatCompletionsAITextMatcherConfig) => {
  const { connection, request = {} } = config;
  const service = new OpenAIService(connection, readCost);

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
