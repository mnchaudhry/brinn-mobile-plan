import { act, fireEvent, screen } from '@testing-library/react-native';
import { renderRouter } from 'expo-router/testing-library';
import { useAddSheetStore } from '@/stores/add-sheet-store';
import { useDataStore } from '@/stores/data-store';

const press = async (name: string | RegExp) => act(async () => fireEvent.press(screen.getByRole('button', { name })));
const type = (text: string) => fireEvent.changeText(screen.getByLabelText('Search'), text);

describe('Search', () => {
  it('starts with recent words, people and places to look', async () => {
    renderRouter('app', { initialUrl: '/search' });
    expect(await screen.findByRole('header', { name: 'Recent' })).toBeTruthy();
    for (const name of ['Journal, 7 written', 'Plans, 4 active', 'Gift ideas, 2 saved', 'Photos, 1 so far', 'Aisha']) expect(screen.getByRole('button', { name })).toBeTruthy();
    await press('Clear recent searches');
    expect(screen.queryByRole('header', { name: 'Recent' })).toBeNull();
  });

  it('finds, filters and opens, and remembers the word', async () => {
    const router = renderRouter('app', { initialUrl: '/search' });
    await screen.findByLabelText('Search');
    type('jasmine');
    for (const name of ['People', 'Journal', 'Saved']) expect(screen.getByRole('header', { name })).toBeTruthy();
    expect(screen.queryByRole('button', { name: /^Plans, / })).toBeNull();
    await press(/^Saved, /);
    expect(screen.queryByRole('header', { name: 'Journal' })).toBeNull();
    await press(/^A pot of jasmine/);
    expect(router.getPathname()).toBe('/person/mum');
  });

  it('never shows a locked day', async () => {
    renderRouter('app', { initialUrl: '/search' });
    await screen.findByLabelText('Search');
    const { entries, setSnapshot } = useDataStore.getState();
    await act(async () => setSnapshot({ entries: entries.map((entry) => ({ ...entry, locked: true })) }));
    type('river');
    expect(screen.getByText('Nothing about “river” yet')).toBeTruthy();
  });

  it('offers to add what it does not know', async () => {
    renderRouter('app', { initialUrl: '/search' });
    await screen.findByLabelText('Search');
    type('zebra');
    expect(screen.getByRole('button', { name: 'Search for Mum' })).toBeTruthy();
    await press('Add it');
    expect(useAddSheetStore.getState()).toMatchObject({ draft: { text: 'zebra' }, request: { date: null } });
    await act(async () => {
      useAddSheetStore.getState().clearDraft();
      useAddSheetStore.getState().closeSheet();
    });
  });
});
