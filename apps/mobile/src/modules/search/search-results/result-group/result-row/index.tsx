import { View } from 'react-native';
import { type SearchResult } from '@brinn/domain/rules/search/search.types';
import { AppText } from '@/components/app-text';
import { PressableScale } from '@/components/pressable-scale';
import { MatchText } from './match-text';
import { ResultMark } from './result-mark';
import { RESULT_ROW_STYLES } from './result-row.constants';
import { useResultRow } from './use-result-row';

interface Props {
  result: SearchResult;
  onOpen: () => void;
}

export const ResultRow = ({ result, onOpen }: Props) => {
  const { label, open } = useResultRow({ result, onOpen });

  return (
    <PressableScale label={label} onPress={open} style={RESULT_ROW_STYLES.row}>
      <ResultMark result={result} />
      <View style={RESULT_ROW_STYLES.words}>
        <MatchText text={result.titleMatch} isTitle />
        <MatchText text={result.noteMatch} />
      </View>
      {result.label ? (
        <AppText variant="small" color="muted">
          {result.label}
        </AppText>
      ) : null}
    </PressableScale>
  );
};
