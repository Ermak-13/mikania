import type {
  AITextMatcherConfig,
  AITextMatcherOptions,
  ChatCompletionsAITextMatcherConfig,
  CompletionsAITextMatcherConfig,
  Cost,
  DecisionsAITextMatcherConfig,
  OpenAIChatCompletionsAITextMatcherConfig,
  OpenAIDecisionsAITextMatcherConfig,
  OpenRouterAITextMatcherConfig,
} from './types.js';
import { createToMatchAIText as createLiteLLMDecisionsMatcher } from './litellm/decisions.js';
import { createToMatchAIText as createLiteLLMCompletionsMatcher } from './litellm/completions.js';
import { createToMatchAIText as createLiteLLMChatMatcher } from './litellm/chat.js';
import { createToMatchAIText as createOpenAIDecisionsMatcher } from './openai/decisions.js';
import { createToMatchAIText as createOpenAIChatMatcher } from './openai/chat.js';
import { createToMatchAIText as createOpenRouterChatMatcher } from './openrouter/chat.js';
import { getAITextMatcherConfigFromEnv } from './configFromEnv.js';

export const createToMatchAIText = (config: AITextMatcherConfig) => {
  const { provider, api } = config.connection;

  // TypeScript does not narrow config from its nested connection fields.
  if (provider === 'litellm' && api === 'completions') {
    return createLiteLLMCompletionsMatcher(config as CompletionsAITextMatcherConfig);
  }
  if (provider === 'litellm' && api === 'chat-completions') {
    return createLiteLLMChatMatcher(config as ChatCompletionsAITextMatcherConfig);
  }
  if (provider === 'litellm' && (api === undefined || api === 'decisions')) {
    return createLiteLLMDecisionsMatcher(config as DecisionsAITextMatcherConfig);
  }
  if (provider === 'openai' && api === 'chat-completions') {
    return createOpenAIChatMatcher(config as OpenAIChatCompletionsAITextMatcherConfig);
  }
  if (provider === 'openai' && (api === undefined || api === 'decisions')) {
    return createOpenAIDecisionsMatcher(config as OpenAIDecisionsAITextMatcherConfig);
  }
  if (provider === 'openrouter' && api === undefined) {
    return createOpenRouterChatMatcher(config as OpenRouterAITextMatcherConfig);
  }
  throw new Error('Unsupported AI text matcher provider');
};

export type { AITextMatcherConfig, AITextMatcherOptions, Cost };
export { getAITextMatcherConfigFromEnv };
