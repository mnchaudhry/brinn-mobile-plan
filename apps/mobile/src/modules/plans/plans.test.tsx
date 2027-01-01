import { act, fireEvent, screen } from '@testing-library/react-native';
import { renderRouter } from 'expo-router/testing-library';
import { useAddSheetStore } from '@/stores/add-sheet-store';
import { useDataStore } from '@/stores/data-store';

const press = async (name: string | RegExp) => act(async () => fireEvent.press(screen.getByRole('button', { name })));

describe('Plans', () => {
  it('shows every section and adds a small thing', async () => {
    renderRouter('app', { initialUrl: '/plans' });
    for (const heading of ['Active now', 'Waiting on someone', 'Small things', 'This week', 'Goals', 'Next month', 'Someday']) {
      expect(await screen.findByRole('header', { name: heading })).toBeTruthy();
    }
    expect(screen.getByText('Next: write up the three points')).toBeTruthy();
    expect(screen.getByText('Added in December')).toBeTruthy();
    expect(screen.queryByRole('button', { name: 'Add' })).toBeNull();
    fireEvent.changeText(screen.getByLabelText('Add something you need to do'), 'Call the plumber');
    await press('Add');
    expect(screen.getByRole('checkbox', { name: 'Call the plumber. Just added' })).toBeTruthy();
    expect(screen.getByLabelText('Add something you need to do').props.value).toBe('');
  });

  it('opens the sheet already listening', async () => {
    renderRouter('app', { initialUrl: '/plans' });
    fireEvent.press(await screen.findByRole('button', { name: 'Say it instead' }));
    expect(screen.getByText('Rocky is listening')).toBeTruthy();
    await act(async () => useAddSheetStore.getState().closeSheet());
  });

  it('makes a goal', async () => {
    const router = renderRouter('app', { initialUrl: '/plans' });
    await screen.findByText('All goals');
    await act(async () => fireEvent.press(screen.getByRole('link', { name: 'All goals' })));
    expect(screen.getByRole('button', { name: 'Next' })).toBeDisabled();
    fireEvent.changeText(screen.getByLabelText('Your goal'), 'Learn to cook the food Mum makes');
    await press('This month');
    await press('Next');
    expect(router.getPathname()).toBe('/plans');
    expect(useDataStore.getState().goals.at(-1)).toMatchObject({ title: 'Learn to cook the food Mum makes', horizon: 'month' });
    expect(screen.getByText('Not started yet')).toBeTruthy();
  });
});
