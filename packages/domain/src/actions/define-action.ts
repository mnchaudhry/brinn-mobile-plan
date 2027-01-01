import { type z } from 'zod';
import { type ActionDeps, type ActionErrorCode, type Result } from './actions.types';

export const succeed = <Value>(value: Value): Result<Value> => ({ ok: true, value });

export const fail = (code: ActionErrorCode, message: string): Result<never> => ({ ok: false, error: { code, message } });

export const defineAction =
  <Schema extends z.ZodType, Value>(schema: Schema, run: (input: z.output<Schema>, deps: ActionDeps) => Promise<Result<Value>>) =>
  async (input: z.input<Schema>, deps: ActionDeps): Promise<Result<Value>> => {
    const parsed = schema.safeParse(input);
    if (!parsed.success) return fail('invalid', parsed.error.issues[0]?.message ?? 'Invalid input');
    return run(parsed.data, deps);
  };
