import { useRouter } from 'expo-router';
import { getEntryPhoto, isWritten, sortNewestFirst } from '@brinn/domain/rules/entries/index';
import { getActiveTasks } from '@brinn/domain/rules/plans/index';
import { useEntries } from '@/hooks/use-entries';
import { usePeople } from '@/hooks/use-people';
import { useTasks } from '@/hooks/use-tasks';
import { PEOPLE_SHOWN } from './search-browse.constants';
import { type BrowseTileData } from './search-browse.types';

export const useSearchBrowse = () => {
  const router = useRouter();
  const people = usePeople();
  const entries = useEntries();
  const tasks = useTasks();
  const photoDays = sortNewestFirst(entries).filter((entry) => !entry.locked && getEntryPhoto(entry));
  const photos = photoDays.flatMap(({ attachments }) => attachments.filter(({ kind }) => kind === 'photo'));
  const giver = people.find(({ giftIdeas }) => giftIdeas.length > 0);
  const gifts = people.flatMap(({ giftIdeas }) => giftIdeas);
  const plans = [...getActiveTasks(tasks), ...tasks.filter(({ status }) => status === 'waiting')];
  const photoDay = photoDays[0]?.date;

  const journalTile: BrowseTileData = { title: 'Journal', note: `${entries.filter(isWritten).length} written`, icon: 'journal', color: 'wash1', open: () => router.push('/journal') };
  const plansTile: BrowseTileData = { title: 'Plans', note: `${plans.length} active`, icon: 'calendar', color: 'soft2', open: () => router.push('/plans') };
  const giftsTile: BrowseTileData = { title: 'Gift ideas', note: `${gifts.length} saved`, icon: 'gift', color: 'pink', open: () => router.push(giver ? `/person/${giver.id}` : '/people') };
  const photosTile: BrowseTileData = { title: 'Photos', note: `${photos.length} so far`, icon: 'camera', color: 'peach', open: () => router.push(photoDay ? `/day/${photoDay}` : '/journal') };

  return { people: people.slice(0, PEOPLE_SHOWN), pairs: [[journalTile, plansTile], [giftsTile, photosTile]] };
};
