import type { AITextMatcherOptions, OpenAIDecisionsAITextMatcherConfig } from '../types.js';
import { readCost } from './readCost.js';
import { OpenAIService } from './service.js';

const DEFAULT_THRESHOLD = 0.9;

export const createToMatchAIText = (config: OpenAIDecisionsAITextMatcherConfig) => {
  const { connection, request = {} } = config;
  const { timeout: defaultTimeout, threshold = DEFAULT_THRESHOLD } = request;
  const service = new OpenAIService(connection, readCost);

  return async (
    actual: string,
    criterion: string,
    { timeout = defaultTimeout }: AITextMatcherOptions = {},
  ) => {
    const { value: probability, cost } = await service.predict(actual, criterion, { timeout });
    config.onCost?.(cost);
    const pass = probability >= threshold;

    return {
      pass,
      message: () => `probability: ${probability} ${pass ? '>=' : '<'} (threshold: ${threshold})`,
    };
  };
};
