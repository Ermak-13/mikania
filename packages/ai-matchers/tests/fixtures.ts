import { test as baseTest, expect as baseExpect } from '@playwright/test';
import type { TestInfo } from '@playwright/test';
import { createToMatchAIText, getAITextMatcherConfigFromEnv } from '@mikania/ai-matchers';
import { getEnvFromFile } from '../getEnvFromFile.js';
import type { AITextMatcherConfig, AITextMatcherOptions, Cost } from '@mikania/ai-matchers';

export type MatcherOptions = {
  aiMatcherProfile: string;
};

export const test = baseTest.extend<MatcherOptions & {
  expect: ReturnType<typeof makeExpect>;
}>({
  aiMatcherProfile: ['', { option: true }],
  expect: async ({ aiMatcherProfile }, use, testInfo) => {
    const aiMatcherConfig = getAITextMatcherConfigFromEnv(getEnvFromFile(aiMatcherProfile));

    const { provider, model, api } = aiMatcherConfig.connection;
    let mode = api ?? 'decisions';
    if (provider === 'openrouter') {
      mode = 'chat-completions';
    }

    testInfo.annotations.push(
      { type: 'provider', description: provider },
      { type: 'api', description: mode },
      { type: 'model', description: model },
    );
    console.info(`AI text matcher: ${testInfo.project.name} / ${provider} / ${mode} / ${model}`);
    await use(makeExpect(aiMatcherConfig, testInfo));
  },
});

function makeExpect(config: AITextMatcherConfig, testInfo: TestInfo) {
  if (!testInfo.tags.includes('@quality')) {
    return baseExpect.extend({ toMatchAIText: createToMatchAIText(config) });
  }

  return baseExpect.extend({
    async toMatchAIText(actual: string, criterion: string, options?: AITextMatcherOptions) {
      let cost: Cost | null = null;
      const matcher = createToMatchAIText({
        ...config,
        onCost(value) {
          cost = value;
          config.onCost?.(value);
        },
      });
      const started = performance.now();

      try {
        return await matcher(actual, criterion, options);
      } finally {
        const duration = performance.now() - started;
        testInfo.annotations.push(
          { type: 'matcher-duration-ms', description: String(duration) },
          { type: 'cost', description: JSON.stringify(cost) },
        );
      }
    },
  });
}
