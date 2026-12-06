---
title: toMatchAIText
description: Configure a Playwright text matcher, choose a provider and evaluate a string against a natural-language criterion.
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import Admonition from '@theme/Admonition';

# `toMatchAIText`

`toMatchAIText` uses a language model to judge whether a string satisfies a criterion written in natural language. For package installation and prerequisites, see [Installation](./introduction#installation).

## Usage

`createToMatchAIText(config)` creates a matcher for the configured provider and model. Register it with Playwright’s `expect.extend` to use it in assertions.

The examples below use Chat Completions. Supply a model that supports this mode and load the API key from your project’s configuration. LiteLLM also requires the base URL of your proxy.

<Tabs groupId="ai-matcher-provider">
<TabItem value="litellm" label="LiteLLM" default>

```ts
import { test, expect as baseExpect } from '@playwright/test';
import { createToMatchAIText } from '@mikania/ai-matchers';

const expect = baseExpect.extend({
  toMatchAIText: createToMatchAIText({
    connection: {
      provider: 'litellm',
      api: 'chat-completions',
      baseURL: 'https://your-litellm.example/v1',
      apiKey: '<your-api-key>',
      model: '<your-model>',
    },
  }),
});
```

</TabItem>
<TabItem value="openrouter" label="OpenRouter">

```ts
import { test, expect as baseExpect } from '@playwright/test';
import { createToMatchAIText } from '@mikania/ai-matchers';

const expect = baseExpect.extend({
  toMatchAIText: createToMatchAIText({
    connection: {
      provider: 'openrouter',
      apiKey: '<your-api-key>',
      model: '<your-model>',
    },
  }),
});
```

</TabItem>
<TabItem value="openai" label="OpenAI">

```ts
import { test, expect as baseExpect } from '@playwright/test';
import { createToMatchAIText } from '@mikania/ai-matchers';

const expect = baseExpect.extend({
  toMatchAIText: createToMatchAIText({
    connection: {
      provider: 'openai',
      api: 'chat-completions',
      apiKey: '<your-api-key>',
      model: '<your-model>',
    },
  }),
});
```

</TabItem>
</Tabs>

The assertion is the same for every provider. This test checks whether a greeting addresses the user by name.

```ts
test('greets User by name', async () => {
  const greeting = 'Welcome aboard, User!';
  await expect(greeting).toMatchAIText('Greets User by name');
});
```

Run your test suite with the Playwright CLI.

<Tabs groupId="package-manager">
<TabItem value="npm" label="npm" default>

```sh
npx playwright test
```

</TabItem>
<TabItem value="pnpm" label="pnpm">

```sh
pnpm exec playwright test
```

</TabItem>
<TabItem value="yarn" label="yarn">

```sh
yarn playwright test
```

</TabItem>
</Tabs>

## API reference

Pass the text to the extended `expect` and the criterion to `toMatchAIText`. An optional second argument sets the timeout for this assertion.

```ts
await expect(text).toMatchAIText(criterion, options);
```

| Argument | Type | Meaning |
| --- | --- | --- |
| `text` | `string` | The text to evaluate. For page content, wait for the content you need and read it with `locator.innerText()`. |
| `criterion` | `string` | The requirement the text must satisfy, written in plain language. The model evaluates the text against this requirement to decide whether it matches. |
| `options` | `{ timeout?: number }` | Optional. Overrides the model request timeout for this assertion, in milliseconds. |

Each assertion sends the text and criterion to the configured provider in at most one request.

### Assertion outcomes

- **Pass** — the text meets the criterion according to the judge.
- **Fail** — the assertion receives a negative verdict. With Decisions, the failure message shows the probability and the threshold it fell below (default `0.9`). With Completions or Chat Completions, the model returns `pass: false` and the message includes its reason.
- **Error** — the matcher throws an exception before it can return a verdict. Examples include `TimeoutError` when the request times out and `UnexpectedAnswerError` when the response contains an invalid verdict.

### Matcher configuration

Pass the configuration to `createToMatchAIText(config)` when you register the matcher. To build it from environment variables, see [Env Variables](./env-variables#tomatchaitext).

| Option | How it is used |
| --- | --- |
| `connection` | Select the provider and model and supply the API key as shown in Usage. LiteLLM also requires `baseURL`; include `/v1` if your proxy expects it. |
| `connection.api` | Select the [API mode](#providers-and-api-modes) for LiteLLM or OpenAI. |
| `request.timeout` | Default model request timeout in milliseconds. Defaults to `10_000`. |
| `request.threshold` | Decisions only. Minimum probability for a positive verdict. Defaults to `0.9`. |
| `request.prompt` | Completions and Chat Completions only. Replaces the built-in prompt. Include both `{{actual}}` and `{{criterion}}` and ask for a JSON object with boolean `pass` and string `reason`. |
| `onCost` | Receives `{ amount, currency }` or `null` once per valid verdict, including negative verdicts. |

LiteLLM reports USD cost through its response header and OpenRouter through usage data. A missing or invalid cost yields `null`, as does direct OpenAI. Request failures and invalid verdicts skip the cost callback.

## Providers and API modes

The matrix shows which modes the matcher implements. **Default** is the mode used when you omit `connection.api`. Choose a model available through that endpoint.

| Provider | Decisions (`decisions`) | Completions (`completions`) | Chat Completions (`chat-completions`) |
| --- | --- | --- | --- |
| LiteLLM | Default | Supported | Supported |
| OpenAI | Default | — | Supported |
| OpenRouter | — | — | Default |

## Model comparison

Results from November 29, 2026:

- **Dataset:** 50 labeled cases covering <strong className="text-accent">factual accuracy</strong>, <strong className="text-accent">greetings</strong>, <strong className="text-accent">support messages</strong>, <strong className="text-accent">long text</strong>, <strong className="text-accent">multiple requirements</strong>, <strong className="text-accent">multilingual responses</strong> and <strong className="text-accent">prompt injection</strong>
- **Runs:** each model and API mode was tested three times; the table shows the averages
- **Setup:** LiteLLM, no retries, built-in Chat Completions prompt and Decisions threshold of `0.9`

| Model | API mode | Accuracy | Errors / run | Avg. check time | Cost / run (USD) |
| --- | --- | --- | --- | --- | --- |
| <strong className="text-accent">GPT-6 Luna</strong> | Chat Completions | **100%** | 0 | 1.31 s | <strong className="text-accent">$0.00229</strong> |
| DeepSeek Flash | Chat Completions | **100%** | 0 | 1.27 s | $0.00464 |
| <strong className="text-accent">Gemini 3.5 Flash Lite</strong> | Chat Completions | **100%** | 0 | <strong className="text-accent">0.69 s</strong> | $0.00763 |
| Claude Haiku 5.5 | Chat Completions | 97.3% | 1.33 | 1.13 s | ≥ $0.00389 |
| Claude Sonnet 5.5 | Chat Completions | 96% | 0 | 1.38 s | $0.07084 |
| Gemini 3.8 Flash | Chat Completions | 94.7% | 2.67 | 3.27 s | ≥ $0.03388 |
| GPT-6 Luna | Decisions | 94% | 0 | 0.52 s | $0.00118 |
| Jev 1.13 | Decisions | 90% | 0 | 0.35 s | $0.00086 |
| Clef Flash | Decisions | 82% | 0 | 0.52 s | $0.00125 |

<Admonition type="tip" title="Highlights" className="benchmark-highlights">

- **Lowest cost with 100% accuracy:** GPT-6 Luna Chat
- **Fastest with 100% accuracy:** Gemini 3.5 Flash Lite
- **Decisions trade-off:** lower cost and latency, with more incorrect verdicts in these runs

</Admonition>

**Reading the table:** Accuracy measures agreement with the dataset labels, including expected rejections. Errors are exceptions rather than verdicts and reduce accuracy. Time is measured per matcher call; errors and cost are averaged per 50-case run. `≥` means error costs were unavailable.

*This is a small, project-specific benchmark using default matcher settings. Results may differ with other cases, settings or provider routing.*
