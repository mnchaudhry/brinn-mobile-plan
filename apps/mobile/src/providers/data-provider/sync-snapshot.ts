import { type DomainRecord } from '@brinn/domain/entities/entities.types';
import { type Repositories, type Repository } from '@brinn/domain/repositories/repositories.types';
import { useDataStore } from '@/stores/data-store';

const listActive = async <Item extends DomainRecord>(repository: Repository<Item>) => (await repository.list()).filter(({ deletedAt }) => deletedAt === null);

export const syncSnapshot = async (repositories: Repositories) => {
  const { setSnapshot, markLoaded } = useDataStore.getState();
  const loaders = {
    tasks: async () => setSnapshot({ tasks: await listActive(repositories.tasks) }),
    goals: async () => setSnapshot({ goals: await listActive(repositories.goals) }),
    plans: async () => setSnapshot({ plans: await listActive(repositories.plans) }),
    entries: async () => setSnapshot({ entries: await listActive(repositories.entries) }),
    people: async () => setSnapshot({ people: await listActive(repositories.people) }),
    achievements: async () => setSnapshot({ achievements: await listActive(repositories.achievements) }),
    settings: async () => {
      const [settings] = await repositories.settings.list();
      if (settings) setSnapshot({ settings });
    },
  };
  await Promise.all(Object.values(loaders).map((load) => load()));
  markLoaded();

  const unsubscribes = [
    repositories.tasks.subscribe(() => void loaders.tasks()),
    repositories.goals.subscribe(() => void loaders.goals()),
    repositories.plans.subscribe(() => void loaders.plans()),
    repositories.entries.subscribe(() => void loaders.entries()),
    repositories.people.subscribe(() => void loaders.people()),
    repositories.achievements.subscribe(() => void loaders.achievements()),
    repositories.settings.subscribe(() => void loaders.settings()),
  ];
  return () => unsubscribes.forEach((unsubscribe) => unsubscribe());
};
