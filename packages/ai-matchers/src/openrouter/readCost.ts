import { z } from 'zod';
import type { Cost } from '../types.js';
import type { CostResponse } from '../openai/service.js';

export function readCost({ data }: CostResponse): Cost | null {
  const parsed = z.object({
    usage: z.object({ cost: z.number().finite().nonnegative() }),
  }).safeParse(data);

  if (!parsed.success) {
    return null;
  }

  return { amount: parsed.data.usage.cost, currency: 'USD' };
}
