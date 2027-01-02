import { AppState } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { act, fireEvent, screen } from '@testing-library/react-native';
import { authenticateAsync, getEnrolledLevelAsync } from 'expo-local-authentication';
import { cancelAllScheduledNotificationsAsync } from 'expo-notifications';
import { router } from 'expo-router';
import { renderRouter } from 'expo-router/testing-library';
import { deleteExport, shareExport } from '@/lib/export-file';
import { deleteKeptFiles } from '@/lib/files';
import { useDataStore } from '@/stores/data-store';
import { useLockStore } from '@/stores/lock-store';

const press = async (name: string | RegExp) => act(async () => fireEvent.press(screen.getByRole('button', { name })));
const getShared = () => jest.mocked(shareExport).mock.calls.at(-1)?.[0] ?? '';

describe('Privacy and data', () => {
  beforeEach(async () => {
    await AsyncStorage.clear();
    useLockStore.getState().shut();
  });

  it('turns the lock on only after checking, and asks again after a minute away', async () => {
    const listeners: ((state: 'active' | 'background') => void)[] = [];
    jest.spyOn(AppState, 'addEventListener').mockImplementation((_, listener) => {
      listeners.push(listener);
      return { remove: () => undefined };
    });
    const change = (state: 'active' | 'background') => act(async () => listeners.forEach((listener) => listener(state)));
    jest.mocked(authenticateAsync).mockResolvedValueOnce({ success: false, error: 'user_cancel' });
    renderRouter('app', { initialUrl: '/settings/privacy' });
    const toggle = await screen.findByRole('switch', { name: 'Lock with Face ID' });
    await act(async () => fireEvent.press(toggle));
    expect(useDataStore.getState().settings.faceLock).toBe(false);
    await act(async () => fireEvent.press(toggle));
    expect(useDataStore.getState().settings.faceLock).toBe(true);
    expect(screen.queryByText('Brinn is locked')).toBeNull();

    jest.setSystemTime(1_000_000);
    await change('background');
    jest.setSystemTime(1_059_000);
    await change('active');
    expect(screen.queryByText('Brinn is locked')).toBeNull();
    await change('background');
    jest.setSystemTime(1_119_000);
    await change('active');
    expect(screen.getByText('Brinn is locked')).toBeTruthy();
    await press('Unlock with Face ID');
    expect(screen.queryByText('Brinn is locked')).toBeNull();
  });

  it('opens locked on a cold start, and never traps a phone with no passcode', async () => {
    renderRouter('app', { initialUrl: '/today' });
    await screen.findByText('Your people');
    await act(async () => useDataStore.getState().setSnapshot({ settings: { ...useDataStore.getState().settings, faceLock: true } }));
    expect(screen.getByText('Brinn is locked')).toBeTruthy();
    jest.mocked(getEnrolledLevelAsync).mockResolvedValueOnce(0);
    await act(async () => useLockStore.getState().open());
    await act(async () => useLockStore.getState().shut());
    expect(screen.queryByText('Brinn is locked')).toBeNull();
  });

  it('shares everything as one file', async () => {
    renderRouter('app', { initialUrl: '/settings/privacy' });
    fireEvent.press(await screen.findByRole('button', { name: /^Download everything/ }));
    expect(await screen.findByText('Your copy is ready')).toBeTruthy();
    expect(getShared()).toContain('We won the pitch');
  });

  it('keeps locked words out of the file when the check fails', async () => {
    renderRouter('app', { initialUrl: '/day/2027-01-22' });
    await screen.findByText('A promise to Bilal');
    await press('Edit, lock or delete this day');
    await act(async () => fireEvent.press(screen.getByRole('menuitem', { name: 'Lock this page' })));
    await act(async () => router.push('/settings/privacy'));
    jest.mocked(authenticateAsync).mockResolvedValueOnce({ success: false, error: 'user_cancel' });
    await press(/^Download everything/);
    expect(getShared()).not.toContain('Promised Bilal the client notes');
    expect(await screen.findByText('Your copy is ready, without the words on your locked pages')).toBeTruthy();
  });

  it('deletes everything and starts again', async () => {
    const screens = renderRouter('app', { initialUrl: '/settings' });
    fireEvent.press(await screen.findByRole('button', { name: 'Privacy and data' }));
    fireEvent.press(await screen.findByRole('button', { name: /^Delete everything/ }));
    expect(screen.getByText('Delete everything?')).toBeTruthy();
    await act(async () => fireEvent.press(screen.getAllByRole('button', { name: 'Delete everything' }).at(-1) ?? screen.root));
    expect(screens.getPathname()).toBe('/start');
    expect(router.canGoBack()).toBe(false);
    expect(useDataStore.getState()).toMatchObject({ entries: [], people: [], tasks: [], settings: { userName: '', onboardedAt: null } });
    expect(cancelAllScheduledNotificationsAsync).toHaveBeenCalled();
    expect(deleteKeptFiles).toHaveBeenCalled();
    expect(deleteExport).toHaveBeenCalled();
  });
});
