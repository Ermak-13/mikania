---
title: Env Variables
description: Configure toMatchAIText with optional environment variables for LiteLLM, OpenRouter or OpenAI.
---

# Env Variables

Environment variables are optional. You can also pass a configuration object directly to the matcher factory.

## toMatchAIText

Set the API key and model for your provider. For LiteLLM, also set the proxy URL.

| Variable | Purpose |
| --- | --- |
| `AI_TEXT_MATCHER_PROVIDER` | Used only by `getAITextMatcherConfigFromEnv` to select `litellm` (default), `openrouter` or `openai` |
| `LITELLM_BASE_URL` | Base URL of the LiteLLM proxy, including `/v1` if the endpoint expects it |
| `LITELLM_API_KEY` | API key for the LiteLLM proxy |
| `LITELLM_MODEL` | Model identifier exposed by the proxy |
| `LITELLM_API` | LiteLLM API mode: `decisions` (default), `completions` or `chat-completions` |
| `OPENROUTER_API_KEY` | API key for OpenRouter |
| `OPENROUTER_MODEL` | OpenRouter model identifier for Chat Completions |
| `OPENAI_API_KEY` | API key for OpenAI |
| `OPENAI_MODEL` | OpenAI model identifier for the selected API mode |
| `OPENAI_API` | OpenAI API mode: `decisions` (default) or `chat-completions` |

### `getAITextMatcherConfigFromEnv`

The helper builds an `AITextMatcherConfig` for the selected provider from the object you pass in. It ignores variables for all other providers. Pass `process.env` to use the current environment. If your project uses a `.env` file, load it before calling the helper.

```ts
import { createToMatchAIText, getAITextMatcherConfigFromEnv } from '@mikania/ai-matchers';

const config = getAITextMatcherConfigFromEnv(process.env);
const toMatchAIText = createToMatchAIText(config);
```
