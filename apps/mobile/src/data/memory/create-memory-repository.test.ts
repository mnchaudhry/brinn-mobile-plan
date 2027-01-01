import { GOALS } from '../fixtures/goals.constants';
import { createMemoryRepository } from './create-memory-repository';

describe('createMemoryRepository', () => {
  it('starts with the seed and tells subscribers about each change', async () => {
    const repository = createMemoryRepository(GOALS);
    const listener = jest.fn();
    const unsubscribe = repository.subscribe(listener);

    await repository.remove('reading');
    expect((await repository.list()).map(({ id }) => id)).toEqual(['running']);
    await repository.clear();
    expect(await repository.list()).toEqual([]);
    expect(listener).toHaveBeenCalledTimes(2);

    unsubscribe();
    await repository.clear();
    expect(listener).toHaveBeenCalledTimes(2);
  });
});
