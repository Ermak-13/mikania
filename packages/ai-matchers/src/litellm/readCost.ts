import type { Cost } from '../types.js';
import type { CostResponse } from '../openai/service.js';

export function readCost({ response }: CostResponse): Cost | null {
  const value = response.headers.get('x-litellm-response-cost');
  if (!value?.trim()) return null;

  const amount = Number(value);
  if (!Number.isFinite(amount) || amount < 0) return null;

  return { amount, currency: 'USD' };
}
