import { View } from 'react-native';
import { type ThemeMode } from '@brinn/domain/entities/entities.types';
import { AppText } from '@/components/app-text';
import { PressableScale } from '@/components/pressable-scale';
import { ModePreview } from './mode-preview';
import { useModeTile } from './use-mode-tile';

interface Props {
  mode: ThemeMode;
  title: string;
  isSelected: boolean;
  onPress: () => void;
}

export const ModeTile = ({ mode, title, isSelected, onPress }: Props) => {
  const { styles, width, measure } = useModeTile();

  return (
    <PressableScale role="radio" label={title} accessibilityState={{ checked: isSelected }} onPress={onPress} style={styles.tile}>
      <View style={[styles.ring, isSelected && styles.selected]}>
        <View onLayout={measure} style={styles.frame}>
          <ModePreview isDark={mode === 'dark'} width={width} />
          {mode === 'auto' ? (
            <View style={styles.half}>
              <ModePreview isDark width={width} />
            </View>
          ) : null}
        </View>
      </View>
      <AppText variant="buttonSmall" numberOfLines={1} adjustsFontSizeToFit style={styles.title}>
        {title}
      </AppText>
    </PressableScale>
  );
};
