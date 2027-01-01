import { type SearchSource } from '@brinn/domain/rules/search/search.types';
import { type IconName } from '@/components/icon/icon.types';

export const SOURCE_ICONS: Record<SearchSource, IconName> = { person: 'people', plan: 'calendar', task: 'check', goal: 'heart', day: 'journal', gift: 'gift', about: 'remember' };
