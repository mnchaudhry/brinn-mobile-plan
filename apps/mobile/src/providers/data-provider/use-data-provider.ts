import { useCallback, useEffect, useMemo, useState } from 'react';
import { type ActionDeps } from '@brinn/domain/actions/actions.types';
import { createRepositories } from '@/data/create-repositories';
import { readSeedChoice, saveSeedChoice } from '@/data/settings/seed-choice';
import { demoClock } from '@/lib/clock';
import { createId } from '@/lib/ids/create-id';
import { type SeedKind } from './data-context/data-context.types';
import { syncSnapshot } from './sync-snapshot';

const createDeps = (kind: SeedKind): ActionDeps => ({ repositories: createRepositories(kind), clock: demoClock, ids: { create: createId } });

export const useDataProvider = () => {
  const [deps, setDeps] = useState<ActionDeps | null>(null);

  const reseed = useCallback(async (kind: SeedKind) => {
    await saveSeedChoice(kind);
    setDeps(createDeps(kind));
  }, []);

  const value = useMemo(() => (deps ? { deps, reseed } : null), [deps, reseed]);

  useEffect(() => {
    void readSeedChoice().then((kind) => setDeps(createDeps(kind)));
  }, []);

  useEffect(() => {
    if (!deps) return;
    const stop = syncSnapshot(deps.repositories);
    return () => void stop.then((unsubscribe) => unsubscribe());
  }, [deps]);

  return { value };
};
