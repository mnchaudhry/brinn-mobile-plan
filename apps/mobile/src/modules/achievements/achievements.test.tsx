import { act, fireEvent, screen } from '@testing-library/react-native';
import { renderRouter } from 'expo-router/testing-library';
import { useDataStore } from '@/stores/data-store';

const press = async (name: string | RegExp) => act(async () => fireEvent.press(screen.getByRole('button', { name })));

describe('Achievements', () => {
  it('shows the streak, what is earned and what is left', async () => {
    renderRouter('app', { initialUrl: '/achievements' });
    expect(await screen.findByText('2 days in a row')).toBeTruthy();
    expect(screen.getByText('Five more and Rocky gets a scarf. A note, a photo or a mood all count.')).toBeTruthy();
    expect(screen.getByText('4 of 11')).toBeTruthy();
    expect(screen.getByRole('button', { name: 'Thought of you. Mum’s is Saturday. Have a gift ready before someone’s birthday.' })).toBeTruthy();
    expect(screen.getByRole('button', { name: 'Second nature. 2 of 30. Write 30 days in a row.' })).toBeTruthy();
  });

  it('puts an earned outfit on and takes it off', async () => {
    renderRouter('app', { initialUrl: '/achievements' });
    fireEvent.press(await screen.findByRole('button', { name: 'Full page, earned' }));
    expect(screen.getByText('A beret')).toBeTruthy();
    await press('Put it on Rocky');
    expect(useDataStore.getState().settings.wearing).toBe('full-page');
    await press('Take it off');
    expect(useDataStore.getState().settings.wearing).toBeNull();
  });

  it('offers nothing to wear before it is earned', async () => {
    renderRouter('app', { initialUrl: '/achievements' });
    fireEvent.press(await screen.findByRole('button', { name: /^On a roll/ }));
    expect(screen.getByText('2 of 7 days')).toBeTruthy();
    expect(screen.queryByRole('button', { name: 'Put it on Rocky' })).toBeNull();
  });
});
