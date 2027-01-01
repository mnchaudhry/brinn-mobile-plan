import { type Repositories } from '../repositories/repositories.types';

export interface Clock {
  now: () => Date;
}

export interface IdSource {
  create: () => string;
}

export interface ActionDeps {
  repositories: Repositories;
  clock: Clock;
  ids: IdSource;
}

export type ActionErrorCode = 'invalid' | 'not-found';

export interface ActionError {
  code: ActionErrorCode;
  message: string;
}

export type Result<Value> = { ok: true; value: Value } | { ok: false; error: ActionError };
