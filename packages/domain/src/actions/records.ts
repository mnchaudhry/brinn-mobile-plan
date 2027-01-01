import { type DomainRecord } from '../entities/entities.types';
import { type Repository } from '../repositories/repositories.types';
import { type ActionDeps, type Result } from './actions.types';
import { fail, succeed } from './define-action';

export const createRecord = ({ clock, ids }: ActionDeps): DomainRecord => {
  const now = clock.now().toISOString();
  return { id: ids.create(), createdAt: now, updatedAt: now, deletedAt: null };
};

export const changeRecord = async <Item extends DomainRecord>(repository: Repository<Item>, id: string, deps: ActionDeps, change: (item: Item) => Item): Promise<Result<Item>> => {
  const item = await repository.get(id);
  if (!item || item.deletedAt !== null) return fail('not-found', `Nothing found with id ${id}`);
  const next = { ...change(item), updatedAt: deps.clock.now().toISOString() };
  await repository.save(next);
  return succeed(next);
};
