---
title: Testing AI-generated responses in Playwright
sidebar_label: Motivation
description: Learn how to evaluate AI-generated text against a criterion in a Playwright end-to-end test and check the response a user actually sees.
---

# Testing AI-generated responses in Playwright

Ask a language model the same question twice and it may give two equally valid answers. One might be brief and conversational, the other more formal. If both answers do what the application promises, a difference in wording alone gives us little reason to fail a test.

Another reason responses vary is personalization. An application can use someone’s language preference to decide which language to respond in, while details such as age or region may influence the wording or tone.

To see how both kinds of variation affect a test, imagine you’re testing a registration flow. You enter **User** as the name, then select your language and region. The app might greet you with <strong className="text-accent">“Welcome aboard, User!”</strong>, <strong className="text-accent">“Hey User, what’s up?”</strong> or <strong className="text-accent">“It’s a pleasure to welcome you, User.”</strong> What should your test accept?

## One check, many valid responses

When several responses can satisfy a requirement, what do you give Playwright as the expected value? For a fixed message, the check is straightforward. You give Playwright’s built-in [`toHaveText`](https://playwright.dev/docs/api/class-locatorassertions#locator-assertions-to-have-text) assertion the wording you expect. An AI-generated response can meet the same requirement in words you never anticipated.

Suppose the welcome screen shows <strong className="text-accent">“Hey User, what’s up?”</strong>. This assertion fails even though the application greeted the user:

```ts
// greeting = “Hey User, what’s up?”
await expect(greeting).toHaveText('Welcome, User!');
```

The assertion fails because it expects one particular phrase. What we actually want to know is whether the message greets the user by name. Answering that question requires interpreting what the message means.

One approach to this kind of check is [**LLM-as-a-Judge**](https://en.wikipedia.org/wiki/LLM-as-a-Judge). You express the requirement as a criterion in plain language. A language model reads the response and decides whether it meets that criterion. Here, a casual greeting and a formal welcome can both pass because the criterion leaves the tone open.

With AI Matchers, the assertion could look like this:

```ts
const text = await greeting.innerText();
await expect(text).toMatchAIText('Greets User by name');
```

## Why test the full user flow?

Tools such as [LangSmith](https://docs.langchain.com/langsmith/evaluation-types) and [DeepEval](https://github.com/confident-ai/deepeval) already let teams evaluate AI-generated responses. A common setup is to give an agent a set of inputs and use LLM-as-a-Judge to assess each answer. If we can check the response directly, what do we gain by running the test in Playwright?

The problem is that an agent evaluation can pass even when the user flow is broken. In our example, we can give the agent a sample profile and check whether it greets the user by name. If registration is broken, that check still passes, but nobody signing up ever sees the greeting.

That’s why it matters to test the whole flow. In practice, this means running **user-flow evaluations**. In our example, that means being able to sign up and see a greeting based on the details they entered.

```ts
test('greets User by name after registration', async ({ page }) => {
  await test.step('Register as User', async () => {
    await page.goto('/register');
    await page.getByLabel('Name').fill('User');
    // Fill in region, language, ...
    await page.getByRole('button', { name: 'Create account' }).click();
  });

  await test.step('Check the welcome message', async () => {
    const greeting = page.getByTestId('welcome-greeting');
    await expect(greeting).toBeVisible();
    await expect(await greeting.innerText()).toMatchAIText('Greets User by name');
  });
});
```

This is similar to the **testing pyramid**. We can think of an **evaluation pyramid** in the same way. Many agent evaluations can cover different profiles, while a smaller set of user-flow evaluations checks what people actually see after signing up.

## Playwright as an evaluation harness

With AI Matchers, your existing Playwright suite can serve as an **evaluation harness**. You define the cases you care about and what a successful response should achieve in each one. Playwright runs those cases, and matchers such as [toMatchAIText](./to-match-ai-text) evaluate each response against its criterion.

When you change a prompt, switch models or update the application, you can rerun the same cases with the same criteria. Comparing the Playwright reports shows which cases started passing or failing and which responses deserve a closer look.
