import { act, fireEvent, screen } from '@testing-library/react-native';
import { authenticateAsync, getEnrolledLevelAsync, SecurityLevel } from 'expo-local-authentication';
import { renderRouter } from 'expo-router/testing-library';
import { useDataStore } from '@/stores/data-store';

const press = async (name: string | RegExp, role: 'button' | 'menuitem' = 'button') => act(async () => fireEvent.press(screen.getByRole(role, { name })));

const openDay = async (date: string, text: string) => {
  const router = renderRouter('app', { initialUrl: `/day/${date}` });
  await screen.findByText(text);
  return router;
};

const findEntry = (date: string) => useDataStore.getState().entries.find((entry) => entry.date === date);

describe('Day', () => {
  it('shows a written day and edits it', async () => {
    await openDay('2027-01-24', 'Lunch at Aisha’s');
    expect(screen.getByText('You said, 9:40 pm')).toBeTruthy();
    expect(screen.getByText('Birthday on Saturday')).toBeTruthy();
    await press('Edit, lock or delete this day');
    await press('Edit this page', 'menuitem');
    fireEvent.changeText(screen.getByLabelText('Title'), 'A long lunch');
    await press('Save');
    expect(screen.getByRole('header', { name: 'A long lunch' })).toBeTruthy();
    await press('Previous written day, Fri 22');
    expect(screen.getByRole('header', { name: 'A promise to Bilal' })).toBeTruthy();
  });

  it('locks a page, opens it with the phone lock and removes the lock', async () => {
    await openDay('2027-01-22', 'A promise to Bilal');
    await press('Edit, lock or delete this day');
    await press('Lock this page', 'menuitem');
    expect(screen.getByRole('header', { name: 'Locked page' })).toBeTruthy();
    expect(screen.queryByText(/Promised Bilal the client notes/)).toBeNull();
    jest.mocked(authenticateAsync).mockResolvedValueOnce({ success: false, error: 'user_cancel' });
    await press('Unlock with Face ID');
    expect(screen.getByText('That didn’t work. Try again.')).toBeTruthy();
    await press('Unlock with Face ID');
    expect(screen.getByText(/Promised Bilal the client notes/)).toBeTruthy();
    await press('Edit, lock or delete this day');
    await press('Remove the lock', 'menuitem');
    expect(findEntry('2027-01-22')?.locked).toBe(false);
  });

  it('does not lock a page on a phone without a passcode', async () => {
    await openDay('2027-01-22', 'A promise to Bilal');
    jest.mocked(getEnrolledLevelAsync).mockResolvedValueOnce(SecurityLevel.NONE);
    await press('Edit, lock or delete this day');
    await press('Lock this page', 'menuitem');
    expect(findEntry('2027-01-22')?.locked).toBe(false);
    expect(screen.getByText(/Set a passcode on your phone first/)).toBeTruthy();
  });

  it('deletes a day, brings it back, and deletes it for good', async () => {
    const router = await openDay('2027-01-16', 'First run in months');
    await press('Edit, lock or delete this day');
    await press('Delete this day', 'menuitem');
    await press('Delete this day');
    expect(screen.getByText('Saturday 16 January is deleted')).toBeTruthy();
    expect(findEntry('2027-01-16')).toBeUndefined();
    await press('Undo');
    expect(screen.getByRole('header', { name: 'First run in months' })).toBeTruthy();
    await press('Edit, lock or delete this day');
    await press('Delete this day', 'menuitem');
    await press('Delete this day');
    await press('Back to Journal');
    expect(router.getPathname()).toBe('/journal');
  });

  it('writes on an empty day', async () => {
    await openDay('2027-01-20', 'Nothing written that day');
    await press('Type');
    fireEvent.changeText(screen.getByLabelText('Write something'), 'Rain all day.');
    await press('Save');
    expect(screen.getByRole('header', { name: 'Rain all day' })).toBeTruthy();
  });

  it('shows the plans of a day ahead', async () => {
    await openDay('2027-01-30', 'Dinner at Mum’s');
    expect(screen.getByText('Not confirmed yet')).toBeTruthy();
    expect(screen.getByRole('button', { name: 'Add a plan' })).toBeTruthy();
  });
});
