import { type ActionDeps } from '@brinn/domain/actions/actions.types';

export type SeedKind = 'sample' | 'empty';

export interface DataContextValue {
  deps: ActionDeps;
  reseed: (kind: SeedKind) => Promise<void>;
}
