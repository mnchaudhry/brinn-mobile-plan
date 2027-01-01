import { AppText } from '../app-text';
import { PressableScale } from '../pressable-scale';
import { TEXT_LINK_STYLES } from './text-link.constants';

interface Props {
  title: string;
  onPress: () => void;
  label?: string;
  isUnderlined?: boolean;
}

export const TextLink = ({ title, onPress, label = title, isUnderlined = false }: Props) => (
  <PressableScale role="link" label={label} onPress={onPress} style={TEXT_LINK_STYLES.link}>
    <AppText variant="buttonSmall" style={isUnderlined && TEXT_LINK_STYLES.underlined}>
      {title}
    </AppText>
  </PressableScale>
);
