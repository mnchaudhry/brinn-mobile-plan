import { act, fireEvent, screen } from '@testing-library/react-native';
import { requestRecordingPermissionsAsync } from 'expo-audio';
import { PermissionStatus } from 'expo-modules-core';
import { renderRouter } from 'expo-router/testing-library';
import { useAddSheetStore } from '@/stores/add-sheet-store';
import { useDataStore } from '@/stores/data-store';

const openSheet = async () => {
  renderRouter('app', { initialUrl: '/plans' });
  fireEvent.press(await screen.findByRole('button', { name: 'Talk to Rocky, or add something' }));
};

describe('AddSheet', () => {
  afterEach(() => {
    act(() => {
      useAddSheetStore.getState().clearDraft();
      useAddSheetStore.getState().closeSheet();
    });
  });

  it('keeps a draft when closed and saves it with its attachments', async () => {
    await openSheet();
    expect(screen.queryByRole('button', { name: 'Save' })).toBeNull();
    fireEvent.changeText(screen.getByLabelText('Write something'), 'A quiet start');
    fireEvent.press(screen.getByRole('button', { name: 'Close' }));
    fireEvent.press(screen.getByRole('button', { name: 'Talk to Rocky, or add something' }));
    expect(screen.getByLabelText('Write something').props.value).toBe('A quiet start');

    fireEvent.press(screen.getByRole('button', { name: 'Photo' }));
    expect(await screen.findByRole('button', { name: 'Remove photo' })).toBeTruthy();
    fireEvent.press(screen.getByRole('button', { name: 'File' }));
    expect(await screen.findByText('Booking.pdf')).toBeTruthy();
    expect(screen.getByText('240 KB')).toBeTruthy();
    fireEvent.press(screen.getByRole('button', { name: 'Remove file' }));
    expect(screen.queryByText('Booking.pdf')).toBeNull();

    await act(async () => fireEvent.press(screen.getByRole('button', { name: 'Save' })));
    const entry = useDataStore.getState().entries.find(({ date }) => date === '2027-01-26');
    expect(entry).toMatchObject({ body: 'A quiet start', attachments: [{ kind: 'photo' }] });
    expect(screen.queryByText('What’s on your mind?')).toBeNull();
  });

  it('records a voice note', async () => {
    await openSheet();
    fireEvent.press(screen.getByRole('button', { name: 'Talk' }));
    expect(screen.getByText('Rocky is listening')).toBeTruthy();
    await act(async () => fireEvent.press(screen.getByRole('button', { name: 'Done' })));
    expect(screen.getByRole('button', { name: 'Play your voice note' })).toBeTruthy();
    expect(screen.getByText('0:02')).toBeTruthy();
    fireEvent.press(screen.getByRole('button', { name: 'Delete voice note' }));
    expect(screen.queryByText('0:02')).toBeNull();
  });

  it('says so when the microphone is refused and lets the user type', async () => {
    jest.mocked(requestRecordingPermissionsAsync).mockResolvedValueOnce({ granted: false, status: PermissionStatus.DENIED, canAskAgain: false, expires: 'never' });
    await openSheet();
    fireEvent.press(screen.getByRole('button', { name: 'Talk' }));
    expect(await screen.findByRole('button', { name: 'Open settings' })).toBeTruthy();
    fireEvent.press(screen.getByRole('button', { name: 'Type instead' }));
    expect(screen.getByLabelText('Write something')).toBeTruthy();
  });
});
