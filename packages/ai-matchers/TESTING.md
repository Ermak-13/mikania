# Testing AI Matchers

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
