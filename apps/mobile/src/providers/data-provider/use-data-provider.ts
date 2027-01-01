import { useCallback, useEffect, useMemo, useState } from 'react';
import { type ActionDeps } from '@brinn/domain/actions/actions.types';
import { createRepositories } from '@/data/create-repositories';
import { RECENT_SEARCHES } from '@/data/fixtures/searches.constants';
import { readSeedChoice, saveSeedChoice } from '@/data/settings/seed-choice';
import { demoClock } from '@/lib/clock';
import { createId } from '@/lib/ids/create-id';
import { useSearchStore } from '@/stores/search-store';
import { type SeedKind } from './data-context/data-context.types';
import { syncSnapshot } from './sync-snapshot';

const createDeps = (kind: SeedKind): ActionDeps => ({ repositories: createRepositories(kind), clock: demoClock, ids: { create: createId } });

export const useDataProvider = () => {
  const [deps, setDeps] = useState<ActionDeps | null>(null);

  const load = useCallback((kind: SeedKind) => {
    useSearchStore.getState().setRecent(kind === 'sample' ? RECENT_SEARCHES : []);
    setDeps(createDeps(kind));
  }, []);

  const reseed = useCallback(
    async (kind: SeedKind) => {
      await saveSeedChoice(kind);
      load(kind);
    },
    [load],
  );

  const value = useMemo(() => (deps ? { deps, reseed } : null), [deps, reseed]);

  useEffect(() => {
    void readSeedChoice().then(load);
  }, [load]);

  useEffect(() => {
    if (!deps) return;
    const stop = syncSnapshot(deps.repositories);
    return () => void stop.then((unsubscribe) => unsubscribe());
  }, [deps]);

  return { value };
};
