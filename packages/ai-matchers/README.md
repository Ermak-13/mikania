# @mikania/ai-matchers

Playwright text assertion backed by LiteLLM, OpenAI, or OpenRouter. The package is currently private to the Mikania workspace.

## Requirements

Node.js 22 or later and Playwright Test.

## Usage

`createToMatchAIText` returns a matcher for Playwright `expect.extend`; the package does not export `expect`. You choose how to create and provide the extended `expect` in your project.

Both examples below use the same configuration:

```ts
// ai-config.ts
import type { AITextMatcherConfig } from '@mikania/ai-matchers';

export const matcherConfig: AITextMatcherConfig = {
  connection: {
    provider: 'litellm',
    baseURL: process.env.LITELLM_BASE_URL!,
    apiKey: process.env.LITELLM_API_KEY!,
    model: process.env.LITELLM_MODEL!,
  },
};
```

### Import `expect`

Choose this when the connection and matcher settings are fixed for the test module. Create `expect` once, then import it wherever you need AI assertions:

```ts
// ai-expect.ts
import { expect as baseExpect } from '@playwright/test';
import { createToMatchAIText } from '@mikania/ai-matchers';
import { matcherConfig } from './ai-config.js';

export const expect = baseExpect.extend({
  toMatchAIText: createToMatchAIText(matcherConfig),
});
```

```ts
// response.spec.ts
import { test } from '@playwright/test';
import { expect } from './ai-expect.js';

test('explains token expiration', async ({ page }) => {
  await page.goto('/response');
  const text = await page.getByTestId('response').innerText();
  await expect(text).toMatchAIText('Explains that the token expires.');
});
```

### Receive `expect` through a fixture

Choose this when Playwright `test.use` should select the matcher configuration for a file or test group. The fixture creates the matcher from the resolved option when the test runs. The imported `expect` above does not read `test.use`.

```ts
// ai-test.ts
import { test as baseTest, expect as baseExpect } from '@playwright/test';
import { createToMatchAIText, type AITextMatcherConfig } from '@mikania/ai-matchers';
import { matcherConfig } from './ai-config.js';

const makeExpect = (config: AITextMatcherConfig) => baseExpect.extend({
  toMatchAIText: createToMatchAIText(config),
});

export const test = baseTest.extend<{
  expect: ReturnType<typeof makeExpect>;
  aiMatcherConfig: AITextMatcherConfig;
}>({
  aiMatcherConfig: [matcherConfig, { option: true }],
  expect: async ({ aiMatcherConfig }, use) => {
    await use(makeExpect(aiMatcherConfig));
  },
});
```

```ts
// fixture-response.spec.ts
import { test } from './ai-test.js';
import { matcherConfig } from './ai-config.js';

test.use({
  aiMatcherConfig: {
    ...matcherConfig,
    request: { timeout: 20_000 },
  },
});

test('explains token expiration', async ({ page, expect: expectFromFixture }) => {
  await page.goto('/response');
  const text = await page.getByTestId('response').innerText();
  await expectFromFixture(text).toMatchAIText('Explains that the token expires.');
});
```

Here `aiMatcherConfig` is a custom Playwright option declared by the fixture. `test.use` changes the matcher request timeout for this test file; without that call, the fixture uses `matcherConfig`. The fixture can also be configured for a test group.

> **Warning:** Playwright reporters may serialize `project.use` options. If these contain API keys or other secrets, they may appear in generated reports. Use a custom reporter that excludes sensitive options, or sanitize reports before sharing them. Enabling a custom reporter alongside the standard JSON reporter does not protect the JSON output.

### LiteLLM text Completions

Set `connection.api` to `'completions'` to use a LiteLLM model exposed through `/v1/completions`. The same matcher call works with either API mode:

```ts
import { expect as baseExpect } from '@playwright/test';
import { createToMatchAIText } from '@mikania/ai-matchers';

const prompt = `Judge whether the text satisfies the criterion by meaning, not exact wording.

Criterion:
{{criterion}}

Text:
{{actual}}

Return exactly one JSON object with no Markdown or other text.
Examples of the response format:
{"pass":true,"reason":"The text satisfies the criterion."}
{"pass":false,"reason":"The text does not satisfy the criterion."}`;

const expect = baseExpect.extend({
  toMatchAIText: createToMatchAIText({
    connection: {
      provider: 'litellm',
      api: 'completions',
      baseURL: process.env.LITELLM_BASE_URL!,
      apiKey: process.env.LITELLM_API_KEY!,
      model: process.env.LITELLM_MODEL!,
    },
    request: {
      prompt,
      timeout: 10_000,
    },
  }),
});

await expect('A JWT expires after 30 minutes').toMatchAIText('Explains token expiration.');
```

`baseURL` is passed directly to the OpenAI SDK, which appends `/completions`; include `/v1` when your proxy expects `/v1/completions`. Completions uses one text prompt and returns a yes/no verdict with a reason. Without `request.prompt`, the matcher uses its built-in judge template. A supplied `request.prompt` replaces that template completely and must contain both `{{criterion}}` and `{{actual}}`; the service inserts the matcher criterion and actual text there. The custom template must also ask for a JSON object with boolean `pass` and string `reason`. Missing placeholders raise `BadRequestError` before the request; malformed model output raises `UnexpectedAnswerError`. `request.threshold` applies only to Decisions.

## Configuration

- `connection.provider`: `'litellm'`, `'openai'`, or `'openrouter'`.
- `connection.api`: LiteLLM supports `'decisions'` (default), `'completions'`, and `'chat-completions'`; OpenAI supports `'decisions'` (default) and `'chat-completions'`. Omit this field for OpenRouter, which uses Chat Completions.
- `connection.baseURL`: required for LiteLLM; the SDK appends the selected API path. Include `/v1` when your endpoint expects it.
- `connection.apiKey` and `connection.model`: credentials and model for the selected provider.
- `request.threshold`: Decisions only; passing probability, default `0.9`.
- `request.prompt`: text and Chat Completions only; replaces the built-in prompt and must include `{{criterion}}` and `{{actual}}`.
- `request.timeout`: model request timeout, default `10_000` milliseconds. Per-assertion `{ timeout }` overrides it.
- `onCost`: called once for a valid response, including negative verdicts. LiteLLM reads reported USD cost from its response header, OpenRouter from usage; direct OpenAI currently reports `null`. Unknown cost is not zero. Failed requests and invalid verdicts do not invoke the callback.

You can build the config directly or use `getAITextMatcherConfigFromEnv(values)` with a caller-provided record, such as `process.env`. `AI_TEXT_MATCHER_PROVIDER` selects the provider and defaults to LiteLLM. LiteLLM reads `LITELLM_BASE_URL`, `LITELLM_API_KEY`, `LITELLM_MODEL`, and optional `LITELLM_API`. OpenAI reads `OPENAI_API_KEY`, `OPENAI_MODEL`, and optional `OPENAI_API`. OpenRouter reads `OPENROUTER_API_KEY` and `OPENROUTER_MODEL`. The helper does not read `process.env` implicitly.

A blank criterion or missing custom prompt placeholder fails before a model request. Missing, truncated, or malformed answers raise `UnexpectedAnswerError`; SDK connection timeouts raise `TimeoutError`. Other SDK errors propagate. These errors are distinct from a negative content verdict. Each matcher call makes at most one model request; SDK retries are disabled.

## Testing this package

Provider tests check basic connectivity with one request per profile. These suites require no browser or local server.

Codex generated the evaluation cases. Each model profile runs the same [50 scored cases](tests/quality.jsonl) covering JWTs, greetings, support messages and API facts. The [six ambiguous cases](tests/ambiguous.jsonl) are retained for future work.

Each JSONL record pairs a text with a criterion. Use a stable ID, label the expected verdict and explain it in `label_rationale`. For ambiguous cases, explain why either verdict is defensible.

| Command | Profiles | Tests per profile |
| --- | --- | --- |
| `test` | `env/default.env` | 1 provider smoke |
| `test:provider` | `env/providers/*.env` | 1 provider smoke |
| `test:quality` | `env/models/*.env` | 50 quality |

A profile's filename without `.env` is its project name. Add a file to add a project; no config edits are needed. Templates are not run automatically.

From the repository root, copy the templates you need:

```sh
mkdir -p packages/ai-matchers/env/providers packages/ai-matchers/env/models
cp packages/ai-matchers/env-example/default.env packages/ai-matchers/env/default.env
cp packages/ai-matchers/env-example/providers/openai-chat.env packages/ai-matchers/env/providers/openai-chat.env
cp packages/ai-matchers/env-example/models/gpt.env packages/ai-matchers/env/models/gpt.env
```

Fill in each profile's provider, API, key and model. Profiles are independent: model profiles do not inherit `default.env`. For several models through the same LiteLLM connection, copy its settings into each model profile and change `LITELLM_MODEL`. The entire local `env/` directory is ignored by git.

```sh
# Default smoke only
pnpm --filter @mikania/ai-matchers test

# One provider connection
pnpm --filter @mikania/ai-matchers test:provider --project=openai-chat

# Quality for one or two model profiles
pnpm --filter @mikania/ai-matchers test:quality --project=gpt
pnpm --filter @mikania/ai-matchers test:quality --project=gpt --project=claude

# Discover tests without API requests
pnpm --filter @mikania/ai-matchers test:quality --list
```

Scripts build the package first. Without `--project`, `test:provider` and `test:quality` run every profile in their respective directory and incur model requests. An empty directory fails with setup guidance. Profile files must be readable; their values are validated only when selected tests run. Profiles do not load root `.env` or fall back to shell credentials.

The package's test projects store only profile paths in `use` options, so profile API keys are not serialized into report configuration. Existing reports from earlier runs may still contain keys. This does not scrub secrets explicitly logged by tests or included in model output.

Provider runs also display terminal progress and save `packages/ai-matchers/playwright-report/provider.json`. Report files are ignored by git and overwritten on each run.

### Quality results

Quality runs show progress in the terminal and automatically save JSON. For three repetitions, run from the repository root:

```sh
pnpm --filter @mikania/ai-matchers test:quality --project=gpt --repeat-each=3
```

The output is `packages/ai-matchers/playwright-report/quality.json`, ignored by git and overwritten on each run. Standard JSON results include these annotations for each quality attempt:

| Annotation | Description encoding |
| --- | --- |
| `provider`, `api`, `model` | Connection identity strings |
| `matcher-duration-ms` | Numeric string, elapsed matcher-call time |
| `cost` | JSON `{ "amount": number, "currency": "USD" }` or `null` |

Use standard Playwright statuses and errors to see whether each test passed. Pass rate includes both incorrect judgments and technical failures; it is not a standalone model-accuracy metric. Timing and known cost annotations survive failures. Setup failures have no matcher measurement. Provider smoke tests record only connection identity.

Duration measures the matcher call, excluding test setup and report writing; it is not pure server latency. Cost `null` means unknown, not zero. Failed requests and malformed verdicts may still be charged, but their costs are not available through the current callback, so known costs may understate total spend. Results apply to the configured model/API and these cases; repeated results can vary.

## License

[MIT](LICENSE) © 2026 Maksim Yermalovich.
