import type { DecisionsAITextMatcherConfig, AITextMatcherOptions } from '../types.js';
import { OpenAIService } from '../openai/service.js';
import { readCost } from './readCost.js';

const DEFAULT_THRESHOLD = 0.9;

export const createToMatchAIText = (config: DecisionsAITextMatcherConfig) => {
  const { connection, request = {} } = config;

  const {
    timeout: defaultTimeout,
    threshold = DEFAULT_THRESHOLD,
  } = request;
  const service = new OpenAIService(connection, readCost);

  const toMatchAIText = async (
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

  return toMatchAIText;
};
