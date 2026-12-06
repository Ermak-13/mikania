---
title: AI Matchers for Playwright Test
sidebar_label: Introduction
description: Custom Playwright matchers for LLM-as-a-Judge evaluations.
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Introduction

AI Matchers is a library of custom matchers for [Playwright Test](https://playwright.dev/docs/intro). It lets you write assertions that use a language model to evaluate whether AI-generated content meets your requirements.

## The testing challenge

AI can produce [different valid answers to the same request](https://developers.openai.com/api/docs/guides/evaluation-best-practices), making exact wording an unreliable basis for these checks.

Consider an application that generates a personalized greeting such as <strong className="text-accent">“Bonjour, User!”</strong>. You may want to check that it welcomes the user by name and uses their preferred language. There are many ways to write a valid greeting, so the test needs to evaluate whether those requirements are met.

One approach is **LLM-as-a-Judge**: using a language model to evaluate a response against a defined criterion, such as <strong className="text-accent">“Greets User by name in French”</strong>. The model receives the response and your expectations, then judges whether the response satisfies them. AI Matchers is built to make this approach available through custom Playwright assertions.

For more on this approach, see [Motivation](./motivation).

## Installation

The library requires:

- **Node.js 22 or later**
- **Playwright Test** — [installation guide](https://playwright.dev/docs/intro)

:::note Not published yet
The commands below are placeholders showing the intended installation. The package is not available to install yet.
:::

<Tabs groupId="package-manager">
<TabItem value="npm" label="npm" default>

```sh
# Placeholder — package not published yet
npm install --save-dev @mikania/ai-matchers
```

</TabItem>
<TabItem value="pnpm" label="pnpm">

```sh
# Placeholder — package not published yet
pnpm add --save-dev @mikania/ai-matchers
```

</TabItem>
<TabItem value="yarn" label="yarn">

```sh
# Placeholder — package not published yet
yarn add --dev @mikania/ai-matchers
```

</TabItem>
</Tabs>

## Matchers

### [toMatchAIText](./to-match-ai-text)

Checks whether text satisfies a criterion written in natural language. Use it to evaluate meaning, tone, or required information when valid wording can vary.


```ts
const greeting = 'Bonjour, User!';
await expect(greeting).toMatchAIText(
  'Greets User by name in French.',
);
```
