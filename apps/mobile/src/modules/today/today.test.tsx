import { act, fireEvent, screen } from '@testing-library/react-native';
import { renderRouter } from 'expo-router/testing-library';
import { useAddSheetStore } from '@/stores/add-sheet-store';
import { useDataStore } from '@/stores/data-store';

const openToday = async () => {
  const router = renderRouter('app', { initialUrl: '/today' });
  await screen.findByText('Next, at 11:00');
  return router;
};

const pressDay = async (name: string | RegExp) => act(async () => fireEvent.press(screen.getByRole('button', { name })));

describe('Today', () => {
  it('shows the day, and ticks a task off and back on', async () => {
    await openToday();
    expect(screen.getByText('Tuesday 26 January')).toBeTruthy();
    const row = screen.getByRole('checkbox', { name: /^Thank Aisha for lunch/ });
    await act(async () => fireEvent.press(row));
    expect(screen.getByRole('checkbox', { name: /^Thank Aisha for lunch/, checked: true })).toBeTruthy();
    await act(async () => fireEvent.press(screen.getByRole('checkbox', { name: /^Thank Aisha for lunch/ })));
    expect(useDataStore.getState().tasks.find(({ title }) => title === 'Thank Aisha for lunch')?.status).toBe('active');
  });

  it('shows what is planned on the days ahead', async () => {
    await openToday();
    await pressDay(/^Wed 27 January/);
    expect(screen.getByRole('header', { name: 'Tomorrow' })).toBeTruthy();
    expect(screen.getByText('Nothing planned yet')).toBeTruthy();
    expect(screen.getByText('Three nights last week')).toBeTruthy();
    await pressDay('Thu 28 January, maybe a run');
    expect(screen.getByText('Run at 5:30')).toBeTruthy();
    await pressDay(/^Fri 29 January/);
    expect(screen.getByText('Last day to find Mum’s gift')).toBeTruthy();
    expect(screen.getByText('Rent goes out Monday')).toBeTruthy();
    await pressDay('Sat 30 January, Mum’s birthday');
    expect(screen.getByText('Dinner at Mum’s')).toBeTruthy();
    await pressDay('Mon 1 February, something planned');
    expect(screen.getByText('Rent goes out today')).toBeTruthy();
    await pressDay('Back to today');
    expect(screen.getByRole('header', { name: 'Today' })).toBeTruthy();
  });

  it('opens past days on their page and adds a plan to a day ahead', async () => {
    const router = await openToday();
    await pressDay(/^Wed 27 January/);
    fireEvent.press(screen.getByRole('button', { name: 'Add a plan' }));
    fireEvent.changeText(screen.getByLabelText('Write something'), 'Return the books');
    await act(async () => fireEvent.press(screen.getByRole('button', { name: 'Save' })));
    expect(useDataStore.getState().plans.find(({ title }) => title === 'Return the books')?.date).toBe('2027-01-27');
    expect(screen.getByText('Return the books today')).toBeTruthy();
    expect(useAddSheetStore.getState().request).toBeNull();
    await pressDay('Sunday 24 January, a good day, with a photo. Opens in Journal');
    expect(router.getPathname()).toBe('/day/2027-01-24');
  });
});
