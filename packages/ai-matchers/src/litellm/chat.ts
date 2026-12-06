import type { AITextMatcherOptions, ChatCompletionsAITextMatcherConfig } from '../types.js';
import { OpenAIService } from '../openai/service.js';
import { readCost } from './readCost.js';

export const createToMatchAIText = (config: ChatCompletionsAITextMatcherConfig) => {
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
