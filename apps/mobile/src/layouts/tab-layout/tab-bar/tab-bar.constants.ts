import { type TabItemData } from './tab-bar.types';

export const LEFT_TABS: readonly TabItemData[] = [
  { name: 'today', title: 'Today', icon: 'today', activeIcon: 'todayActive', details: [] },
  { name: 'plans', title: 'Plans', icon: 'plans', activeIcon: 'plansActive', details: ['task/[id]'] },
];

export const RIGHT_TABS: readonly TabItemData[] = [
  { name: 'journal', title: 'Journal', icon: 'journal', activeIcon: 'journalActive', details: ['day/[date]'] },
  { name: 'people', title: 'People', icon: 'people', activeIcon: 'peopleActive', details: ['person/[id]'] },
];
