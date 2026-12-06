import { readFileSync } from 'node:fs';
import { test } from './fixtures.js';

const dataset = new URL('./quality.jsonl', import.meta.url);

test.describe('text judgment quality', { tag: '@quality' }, () => {
  for (const line of readFileSync(dataset, 'utf8').trimEnd().split('\n')) {
    const { id, text, criterion, expected } = JSON.parse(line);

    test(id, async ({ expect }) => {
      if (expected === 'fail') {
        await expect(text).not.toMatchAIText(criterion);
        return;
      }
      await expect(text).toMatchAIText(criterion);
    });
  }
});
