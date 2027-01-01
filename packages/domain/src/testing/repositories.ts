import { type DomainRecord } from '../entities/entities.types';
import { type Repositories, type Repository } from '../repositories/repositories.types';

const createTestRepository = <Item extends DomainRecord>(): Repository<Item> => {
  const items = new Map<string, Item>();
  return {
    list: async () => [...items.values()],
    get: async (id) => items.get(id) ?? null,
    save: async (item) => {
      items.set(item.id, item);
    },
    remove: async (id) => {
      items.delete(id);
    },
    subscribe: () => () => undefined,
    clear: async () => items.clear(),
  };
};

export const createTestRepositories = (): Repositories => ({
  tasks: createTestRepository(),
  goals: createTestRepository(),
  plans: createTestRepository(),
  entries: createTestRepository(),
  people: createTestRepository(),
  settings: createTestRepository(),
  achievements: createTestRepository(),
});
