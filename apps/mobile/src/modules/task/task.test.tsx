import { act, fireEvent, screen } from '@testing-library/react-native';
import { renderRouter } from 'expo-router/testing-library';
import { useDataStore } from '@/stores/data-store';

const press = async (name: string | RegExp) => act(async () => fireEvent.press(screen.getByRole('button', { name })));

const findTask = (name: string) => useDataStore.getState().tasks.find(({ title }) => title === name);

describe('Task', () => {
  it('opens from the next card, changes its reminder and is finished', async () => {
    const router = renderRouter('app', { initialUrl: '/today' });
    await screen.findByText('Next, at 11:00');
    await press(/^Next, at 11:00/);
    expect(router.getPathname()).toMatch(/^\/task\//);
    expect(screen.getByText('Today, before 11:00')).toBeTruthy();
    await act(async () => fireEvent.press(screen.getByRole('checkbox', { name: /^Write up the three points/ })));
    expect(findTask('Client notes for Bilal')?.steps.filter(({ done }) => done)).toHaveLength(2);

    await press(/^Reminder at 10:00/);
    await press('Tomorrow');
    await press('Fifteen minutes later');
    await press('Weekly');
    await press('Save');
    expect(screen.getByText('Reminder at 10:15, every week')).toBeTruthy();

    await press('It’s done');
    expect(router.getPathname()).toBe('/plans');
    expect(findTask('Client notes for Bilal')?.status).toBe('done');
  });

  it('makes a new task with a place reminder', async () => {
    renderRouter('app', { initialUrl: '/task/new' });
    fireEvent.changeText(await screen.findByLabelText('What do you need to do?'), 'Water the plants');
    await press('No date');
    await press('At a place');
    expect(screen.getByRole('button', { name: 'Save' })).toBeDisabled();
    fireEvent.changeText(screen.getByLabelText('Which place'), 'When you get to the studio');
    await press('Save');
    expect(screen.getByText('Any time')).toBeTruthy();
    expect(screen.getByText('When you get to the studio')).toBeTruthy();
    expect(findTask('Water the plants')).toMatchObject({ due: null, reminder: { kind: 'place', repeat: 'once' } });
  });

  it('says so when a task is gone', async () => {
    renderRouter('app', { initialUrl: '/task/nope' });
    expect(await screen.findByText('This task isn’t here any more.')).toBeTruthy();
  });
});
