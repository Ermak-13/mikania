type LiteLLMConnection = {
  provider: 'litellm';
  baseURL: string;
  apiKey: string;
  model: string;
};

type OpenAIConnection = {
  provider: 'openai';
  apiKey: string;
  model: string;
};

export type Cost = {
  amount: number;
  currency: string;
};

export type DecisionsAITextMatcherConfig = {
  connection: LiteLLMConnection & { api?: 'decisions' };
  onCost?: (cost: Cost | null) => void;
  request?: {
    timeout?: number;
    threshold?: number;
  };
};

export type CompletionsAITextMatcherConfig = {
  connection: LiteLLMConnection & { api: 'completions' };
  onCost?: (cost: Cost | null) => void;
  request?: {
    timeout?: number;
    prompt?: string;
    threshold?: never;
  };
};

export type ChatCompletionsAITextMatcherConfig = {
  connection: LiteLLMConnection & { api: 'chat-completions' };
  onCost?: (cost: Cost | null) => void;
  request?: {
    timeout?: number;
    prompt?: string;
    threshold?: never;
  };
};

export type OpenAIDecisionsAITextMatcherConfig = {
  connection: OpenAIConnection & { api?: 'decisions' };
  onCost?: (cost: Cost | null) => void;
  request?: {
    timeout?: number;
    threshold?: number;
    prompt?: never;
  };
};

export type OpenAIChatCompletionsAITextMatcherConfig = {
  connection: OpenAIConnection & { api: 'chat-completions' };
  onCost?: (cost: Cost | null) => void;
  request?: {
    timeout?: number;
    prompt?: string;
    threshold?: never;
  };
};

export type OpenAIAITextMatcherConfig =
  | OpenAIDecisionsAITextMatcherConfig
  | OpenAIChatCompletionsAITextMatcherConfig;

export type OpenRouterAITextMatcherConfig = {
  connection: {
    provider: 'openrouter';
    apiKey: string;
    model: string;
    api?: never;
  };
  onCost?: (cost: Cost | null) => void;
  request?: {
    timeout?: number;
    prompt?: string;
    threshold?: never;
  };
};

export type AITextMatcherConfig =
  | DecisionsAITextMatcherConfig
  | CompletionsAITextMatcherConfig
  | ChatCompletionsAITextMatcherConfig
  | OpenAIAITextMatcherConfig
  | OpenRouterAITextMatcherConfig;

export type AITextMatcherOptions = {
  timeout?: number;
};
