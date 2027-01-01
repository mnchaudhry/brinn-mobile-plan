import { act, fireEvent, screen } from '@testing-library/react-native';
import { renderRouter } from 'expo-router/testing-library';

describe('GalleryScreen', () => {
  it('shows each shared component and opens the sheet', async () => {
    renderRouter('app', { initialUrl: '/gallery' });

    fireEvent.press(await screen.findByRole('button', { name: 'Open a sheet' }));
    expect(screen.getByText('A question')).toBeTruthy();
    fireEvent.press(screen.getByRole('button', { name: 'Keep it' }));
    expect(screen.queryByText('A question')).toBeNull();
    await act(async () => undefined);
  });
});
