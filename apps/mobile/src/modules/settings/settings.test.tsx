import AsyncStorage from '@react-native-async-storage/async-storage';
import { act, fireEvent, screen } from '@testing-library/react-native';
import { renderRouter } from 'expo-router/testing-library';
import { useDataStore } from '@/stores/data-store';

const press = async (name: string | RegExp) => act(async () => fireEvent.press(screen.getByRole('button', { name })));

describe('Settings', () => {
  beforeEach(() => AsyncStorage.clear());

  it('shows the account and edits it', async () => {
    renderRouter('app', { initialUrl: '/settings' });
    expect(await screen.findByText('With Rocky since 14 January')).toBeTruthy();
    for (const name of ['Appearance. Light', 'Daily reminder. 8:00 and 9:00', 'Notifications. Off', 'Privacy and data']) expect(screen.getByRole('button', { name })).toBeTruthy();
    await press('Edit your name and email');
    fireEvent.changeText(screen.getByLabelText('Name'), ' Zara K ');
    await press('Save');
    expect(screen.getByRole('header', { name: 'Zara K' })).toBeTruthy();
    await press('Change your photo');
    expect(useDataStore.getState().settings.avatarUri).toBe('file:///photo.jpg');
  });

  it('changes the appearance and opens the mascot', async () => {
    const router = renderRouter('app', { initialUrl: '/settings/appearance' });
    fireEvent.press(await screen.findByRole('radio', { name: 'Dark' }));
    await screen.findByRole('radio', { name: 'Dark', checked: true });
    expect(useDataStore.getState().settings.themeMode).toBe('dark');
    await press(/^Mascot and colour/);
    expect(router.getPathname()).toBe('/settings/mascot');
  });

  it('opens the dev menu with a long press and empties the data', async () => {
    renderRouter('app', { initialUrl: '/settings' });
    fireEvent(await screen.findByRole('header', { name: 'Settings' }), 'longPress');
    await press('Empty data');
    expect(useDataStore.getState().entries).toEqual([]);
  });
});
