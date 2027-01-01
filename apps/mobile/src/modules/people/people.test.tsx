import { Linking } from 'react-native';
import { act, fireEvent, screen } from '@testing-library/react-native';
import { renderRouter } from 'expo-router/testing-library';
import { useDataStore } from '@/stores/data-store';

const press = async (name: string | RegExp) => act(async () => fireEvent.press(screen.getByRole('button', { name })));

describe('People', () => {
  it('filters, and adds someone by name', async () => {
    const router = renderRouter('app', { initialUrl: '/people' });
    expect(await screen.findByRole('button', { name: 'Mum’s birthday is Saturday. Two gift ideas saved' })).toBeTruthy();
    expect(screen.getByRole('button', { name: 'It’s been a while since Hina. Quiet for five weeks' })).toBeTruthy();
    await press('Work');
    expect(screen.queryByRole('button', { name: /^Mum\. Family/ })).toBeNull();
    expect(screen.getByRole('button', { name: 'Bilal. Work. You’re meeting today' })).toBeTruthy();
    fireEvent.changeText(screen.getByLabelText('Add someone by name'), 'Omar');
    await press('Add');
    await press('Omar. Added. Tell me who they are');
    expect(router.getPathname()).toBe('/person/new');
    expect(screen.getByLabelText('Name').props.value).toBe('Omar');
    await press('Other');
    fireEvent.changeText(screen.getByLabelText('Who they are to you, in your words'), 'Neighbour');
    await press('Add them');
    expect(router.getPathname()).toBe('/people');
    expect(screen.getByRole('button', { name: 'Omar. Neighbour' })).toBeTruthy();
    expect(useDataStore.getState().people.filter(({ name }) => name === 'Omar')).toHaveLength(1);
  });

  it('opens the empty form and fills it from a contact', async () => {
    const router = renderRouter('app', { initialUrl: '/people' });
    fireEvent.press(await screen.findByRole('button', { name: 'Add someone with the form' }));
    expect(router.getPathname()).toBe('/person/new');
    expect(screen.getByRole('button', { name: 'Add them' })).toBeDisabled();
    await press(/^Pick from your contacts/);
    expect(screen.getByLabelText('Name').props.value).toBe('Sara Khan');
    await press('Add them');
    expect(useDataStore.getState().people.at(-1)).toMatchObject({ name: 'Sara Khan', phone: '+44 7700 900105', birthday: '2000-02-29' });
  });

  it('shows a person, calls them and edits them', async () => {
    const openUrl = jest.spyOn(Linking, 'openURL').mockResolvedValue(true);
    const router = renderRouter('app', { initialUrl: '/person/mum' });
    expect(await screen.findByText('Birthday on Saturday, 30 January')).toBeTruthy();
    for (const heading of ['Gift ideas', 'Good to remember', 'Lately']) expect(screen.getByRole('header', { name: heading })).toBeTruthy();
    await press('Message Mum');
    await press('Call Mum');
    expect(openUrl.mock.calls).toEqual([['sms:+447700900102'], ['tel:+447700900102']]);
    expect(screen.getByText('Calling…')).toBeTruthy();
    await press('Edit Mum');
    fireEvent.changeText(screen.getByLabelText('Name'), 'Mama');
    await press('Save');
    expect(router.getPathname()).toBe('/person/mum');
    expect(screen.getByRole('header', { name: 'Mama' })).toBeTruthy();
    expect(useDataStore.getState().people.find(({ id }) => id === 'mum')).toMatchObject({ name: 'Mama', birthday: '1966-01-30', about: expect.stringContaining('lilies') });
  });

  it('hides empty sections and keeps locked days out', async () => {
    renderRouter('app', { initialUrl: '/person/hina' });
    expect(await screen.findByRole('header', { name: 'Hina' })).toBeTruthy();
    expect(screen.queryByRole('header', { name: 'Gift ideas' })).toBeNull();
    expect(screen.queryByRole('header', { name: 'Lately' })).toBeNull();
  });

  it('says so when a person is not there', async () => {
    renderRouter('app', { initialUrl: '/person/nobody' });
    expect(await screen.findByText('I don’t know this person yet.')).toBeTruthy();
  });
});
