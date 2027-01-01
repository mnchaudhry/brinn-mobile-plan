import { formatDayNumber } from '@brinn/domain/rules/dates';
import { getEntryPhoto } from '@brinn/domain/rules/entries/index';
import { type SearchResult } from '@brinn/domain/rules/search/search.types';
import { useEntries } from '@/hooks/use-entries';
import { usePersonColor } from '@/hooks/use-person-color';
import { useStyles } from '@/theme/use-styles';
import { SOURCE_ICONS } from './result-mark.constants';
import { createResultMarkStyles } from './result-mark.styles';

export const useResultMark = ({ result }: { result: SearchResult }) => {
  const { styles } = useStyles(createResultMarkStyles);
  const { getPersonColor } = usePersonColor();
  const { source, targetId } = result;
  const entry = useEntries().find(({ date }) => source === 'day' && date === targetId);

  return { styles, photo: entry ? getEntryPhoto(entry) : null, day: source === 'day' ? formatDayNumber(targetId) : null, icon: SOURCE_ICONS[source], color: getPersonColor(targetId) };
};
