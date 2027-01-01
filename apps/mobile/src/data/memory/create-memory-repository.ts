import { type DomainRecord } from '@brinn/domain/entities/entities.types';
import { type Repository } from '@brinn/domain/repositories/repositories.types';

export const createMemoryRepository = <Item extends DomainRecord>(seed: readonly Item[]): Repository<Item> => {
  const items = new Map(seed.map((item) => [item.id, item]));
  const listeners = new Set<() => void>();
  const notify = () => listeners.forEach((listener) => listener());

  return {
    list: async () => [...items.values()],
    get: async (id) => items.get(id) ?? null,
    save: async (item) => {
      items.set(item.id, item);
      notify();
    },
    remove: async (id) => {
      items.delete(id);
      notify();
    },
    subscribe: (listener) => {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
    clear: async () => {
      items.clear();
      notify();
    },
  };
};
