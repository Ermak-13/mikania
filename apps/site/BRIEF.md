# Documentation editorial plan

Working notes for article development, not an OpenSpec contract or a published page.

## Agreed structure

```text
AI Matchers
  Introduction
  Motivation
  toMatchAIText
  Env Variables
```

Work on one page at a time, starting with Introduction. Do not add Guides or Articles sections for hypothetical future material.

## Introduction

Replaces Quickstart as the library entry point. Give basic library information, installation, a short introduction to the motivation, and an overview of available matchers with links to the relevant pages. Agree on its detailed outline before rewriting; do not treat the old Quickstart as a required template.

Agreed scope:

- Address readers familiar with Playwright. Link its first mention to official documentation; do not teach Playwright setup or concepts.
- Introduce the library, then explain the problem of variable answers before introducing LLM-as-a-Judge and the role of the matchers. Give the library a two-sentence definition, then put the problem in its own section. Summarize answer variability in one sentence linked to OpenAI and retain the personalized greeting example. Explain model-based judgment briefly without suggesting it is necessary for all evaluations; standard assertions remain useful. Leave the evaluation harness discussion to Motivation.
- Link to Motivation from the problem section as the explanation of why model-based evaluation is used and how it fits into application testing.
- Show installation in npm, pnpm and yarn tabs. Use clearly labelled mock commands while the package is unpublished; do not imply installation is available.
- Include environment requirements in Installation, including supported Node.js and Playwright versions. Verify versions against package metadata before writing the article.
- Keep the matcher overview compact and easy to scan. Use a simple vertical list: linked matcher name, description, then example. Do not use columns. Each entry may include a linked name, a short description and a small illustrative assertion, without a complete runnable test or connection setup.
- Keep provider lists and connection configuration on each matcher's page: future matchers may support different providers.
- Develop the full personalized greeting scenario in Motivation. In Introduction, show a compact running example with the output (`Bonjour, User!`) and criterion (`Greets User by name in French.`) integrated into the prose, bold and using the existing text-accent style, without labels or brackets, then reuse both in the matcher assertion.

Agreed outline:

1. Two-sentence library definition, followed by a section titled The testing challenge: brief variability statement → personalized greeting example → LLM-as-a-Judge and a short connection to the library → Motivation link.
2. Installation: environment requirements and clearly labelled mock package-manager commands in tabs.
3. Matchers: a compact linked overview, currently containing toMatchAIText, with a short description and illustrative assertion. Link to its detailed usage page.

## Motivation

Explain when and why to use LLM-as-a-Judge in end-to-end tests of applications that generate content with AI.

Reader question: How can a Playwright end-to-end test check an AI-generated response when several wordings are valid?

Applied in the Motivation draft:

- [x] Use *Testing AI-generated responses in Playwright* as the working page title and H1. Keep *Motivation* as the sidebar label.
- [x] Rewrite the description and opening around the reader question. Explain why the same request can produce different valid answers, then introduce the registration example within the opening. Use the name User and English as the selected language.
- [x] Explain built-in Playwright text assertions, illustrate how a valid greeting can fail a string comparison, then show how LLM-as-a-Judge evaluates the same text against a criterion.

- Continue the registration example from Introduction. The greeting must address the user by name in their chosen language. Age or region may influence the register; both casual and formal greetings can pass. A standard greeting and a regional greeting can both meet the same criterion.
- Show how an assertion against a single expected string can reject a valid greeting. Include a short Playwright test that carries the user's choice through registration and evaluates the greeting displayed on the page.
- Briefly show how an agent can pass its own evaluation while the application loses the user's language preference. Reserve the testing pyramid for a separate article and link to it if published.
- Conclude with a few paragraphs on using Playwright as an evaluation harness. Relate the inputs, scenario, observed output, judging criterion and reported result back to the example.

## toMatchAIText

Keep the matcher page as the detailed usage/configuration destination. Review it after Motivation. Model comparisons need measured results and an explained methodology; no invented rankings. Future matcher pages are added when there is an actual matcher to document.

- Link to Installation in Introduction. Start with provider tabs (LiteLLM, OpenRouter, OpenAI) showing the setup for each provider, followed by one shared greeting test and the command to run it.
- Use a minimal `expect.extend` setup in the tabs. Reserve fixture patterns for a future Playwright integration guide if needed.
- Cover environment variables and `getAITextMatcherConfigFromEnv` on a separate page.
- Follow the first run with a single API reference section on how `toMatchAIText` works. Start with the assertion signature and briefly define `criterion`. Explain when the assertion passes, what happens when the criterion is unmet and what happens if the provider request fails. Cover the configuration accepted by `createToMatchAIText(config)` in the same section. Use the first test as the criterion example.
- Show provider compatibility as a matrix with one row per provider (LiteLLM, OpenAI, OpenRouter) and one column per API mode (Decisions, Completions, Chat Completions). Mark supported modes and each provider’s default.
- Compare models in one summary table with one row per model. Report the pass rate, average time per test and total cost of running the same quality suite. State which cases were run and how many times.

## Env Variables

Explain that environment variables are optional. Under each matcher, list its variables in one reference table with their purpose, requirements and defaults. Follow the table with the helper and an example passing `process.env` and using the returned configuration.

## Current editorial progress

The sidebar follows the agreed structure. Provider setup and model comparisons belong on the matcher page. The model comparison summarizes three quality runs from November 29, 2026, with 50 cases per configuration, including correctness, errors, average check time and reported cost.

The package declares Node.js >=22 but no supported Playwright version range; do not invent a minimum version.
