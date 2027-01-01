import { Text } from 'react-native';
import { type TextMatch } from '@brinn/domain/rules/search/search.types';
import { AppText } from '@/components/app-text';
import { useTheme } from '@/theme/use-theme';

interface Props {
  text: TextMatch;
  isTitle?: boolean;
}

export const MatchText = ({ text, isTitle = false }: Props) => {
  const { colors } = useTheme();

  return (
    <AppText variant={isTitle ? 'label' : 'note'} color={isTitle ? 'ink' : 'muted'} numberOfLines={1}>
      {text.before}
      <Text style={{ color: colors.ink, backgroundColor: colors.wash2 }}>{text.match}</Text>
      {text.after}
    </AppText>
  );
};
