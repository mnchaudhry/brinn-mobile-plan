import { AppText } from '@/components/app-text';
import { type SearchGroup } from '../../search.types';
import { RESULT_GROUP_STYLES } from './result-group.constants';
import { ResultRow } from './result-row';

interface Props {
  group: SearchGroup;
  onOpen: () => void;
}

export const ResultGroup = ({ group, onOpen }: Props) => (
  <>
    <AppText variant="small" color="muted" isHeading style={RESULT_GROUP_STYLES.title}>
      {group.title}
    </AppText>
    {group.results.map((result) => (
      <ResultRow key={result.id} result={result} onOpen={onOpen} />
    ))}
  </>
);
