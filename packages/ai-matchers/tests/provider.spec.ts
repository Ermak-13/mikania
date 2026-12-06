import { test } from './fixtures.js';

test('provider evaluates a basic criterion', { tag: '@provider' }, async ({ expect }) => {
  await expect('Hello, world!').toMatchAIText('Contains a greeting.');
});
