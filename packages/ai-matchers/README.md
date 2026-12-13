# AI Matchers for Playwright

AI Matchers is a library of custom Playwright assertions for evaluating AI-generated text.

AI-generated responses can express the same meaning in different words, making exact text comparisons too restrictive. **LLM-as-a-Judge** addresses this by asking a language model to evaluate whether a response meets a criterion written in plain language.

AI Matchers implements this approach as Playwright assertions. You pass the text and a criterion to `expect`, and the matcher handles the model request and returns the verdict as a test assertion result.

[Learn more about testing AI-generated responses in Playwright](https://mikania.dev/docs/motivation)

## Usage

This example uses OpenAI Chat Completions. Set `OPENAI_API_KEY` and
`OPENAI_MODEL` in your test process, using a model that supports that API.
If you keep them in a `.env` file, load it in your project's configuration first;
the library does not load environment files automatically.

```ts
// greeting.spec.ts
import { test, expect as baseExpect } from '@playwright/test';
import { createToMatchAIText } from '@mikania/ai-matchers';

const expect = baseExpect.extend({
  toMatchAIText: createToMatchAIText({
    connection: {
      provider: 'openai',
      api: 'chat-completions',
      apiKey: process.env.OPENAI_API_KEY!,
      model: process.env.OPENAI_MODEL!,
    },
  }),
});

test('greets User by name', async () => {
  const greeting = 'Welcome aboard, User!';
  await expect(greeting).toMatchAIText('Greets User by name.');
});
```

Run the test:

```sh
npx playwright test greeting.spec.ts
```

The matcher accepts **text**, not a locator. In a UI test, wait for the response
to be ready, then pass the result of `await locator.innerText()` to `expect`.
The package supplies the matcher factory; you register it with your own
Playwright `expect.extend` as shown above.

Each assertion makes at most one model request, with no automatic retries.
Requests use your provider account and incur API usage costs.

## Provider setup

The example above uses OpenAI. To use another provider, replace the `connection`
object passed to `createToMatchAIText`; the assertion stays the same.

| Provider | Connection settings | What you supply |
| --- | --- | --- |
| OpenAI | `provider: 'openai'`, `api: 'chat-completions' \| 'decisions'` | OpenAI `apiKey` and `model` |
| OpenRouter | `provider: 'openrouter'`; omit `api` | OpenRouter `apiKey` and `model` |
| LiteLLM | `provider: 'litellm'`, `api: 'chat-completions' \| 'completions' \| 'decisions'` | Proxy `baseURL`, `apiKey` and `model` |

Choose a model available through your provider that supports the selected API.
OpenAI and LiteLLM default to `decisions` when `api` is omitted; OpenRouter uses
Chat Completions and does not accept an `api` setting.
For LiteLLM, include `/v1` in `baseURL` if your proxy expects it.

You can supply these values directly from your project's configuration.
The optional `getAITextMatcherConfigFromEnv` helper builds the configuration from
a supplied environment object; see the [environment configuration guide](https://mikania.dev/docs/env-variables).

See the [usage and API reference](https://mikania.dev/docs/to-match-ai-text)
for complete provider examples, additional API modes, timeouts, custom prompts
and cost callbacks.

## License

[MIT](LICENSE) © 2026 Maksim Yermalovich.
