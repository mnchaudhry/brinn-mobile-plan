import { act, fireEvent, screen } from '@testing-library/react-native';
import { renderRouter } from 'expo-router/testing-library';
import { useDataStore } from '@/stores/data-store';

describe('Journal', () => {
  it('shows the month and the memories, newest first', async () => {
    const router = renderRouter('app', { initialUrl: '/journal' });
    expect(await screen.findByRole('header', { name: 'January' })).toBeTruthy();
    expect(screen.getByRole('button', { name: '24 January, a good day, with a photo' })).toBeTruthy();
    expect(screen.getByRole('button', { name: '26 January, today. Nothing written yet' })).toBeTruthy();
    expect(screen.getByText('Monday, yesterday')).toBeTruthy();
    expect(screen.getByText('14 January, your first day with Rocky')).toBeTruthy();
    await act(async () => fireEvent.press(screen.getByRole('button', { name: '17 January, nothing written' })));
    expect(router.getPathname()).toBe('/day/2027-01-17');
  });

  it('shows nothing of a locked page', async () => {
    renderRouter('app', { initialUrl: '/journal' });
    await screen.findByRole('header', { name: 'January' });
    await act(async () => useDataStore.setState(({ entries }) => ({ entries: entries.map((entry) => (entry.id === 'day-24' ? { ...entry, locked: true } : entry)) })));
    expect(screen.getByText('Locked page')).toBeTruthy();
    expect(screen.queryByText(/jasmine/)).toBeNull();
    expect(screen.getByRole('button', { name: '24 January, locked' })).toBeTruthy();
  });
});
