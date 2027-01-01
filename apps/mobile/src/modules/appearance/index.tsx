import { View } from 'react-native';
import { BackHeader } from '@/components/back-header';
import { ListRow } from '@/components/list-row';
import { Mascot } from '@/components/mascot';
import { Screen } from '@/components/screen';
import { APPEARANCE_STYLES, MODE_OPTIONS } from './appearance.constants';
import { ModeTile } from './mode-tile';
import { useAppearance } from './use-appearance';

export const AppearanceScreen = () => {
  const { styles, mode, mascotName, setMode, openMascot } = useAppearance();

  return (
    <Screen hasBottomInset contentContainerStyle={APPEARANCE_STYLES.content} header={<BackHeader title="Appearance" />}>
      <View accessibilityRole="radiogroup" accessibilityLabel="Appearance" style={APPEARANCE_STYLES.tiles}>
        {MODE_OPTIONS.map(({ value, title }) => (
          <ModeTile key={value} mode={value} title={title} isSelected={value === mode} onPress={() => setMode(value)} />
        ))}
      </View>
      <View style={styles.mascotRow}>
        <ListRow
          title="Mascot and colour"
          note={`${mascotName}’s colour is the app’s colour`}
          minHeight={66}
          isLast
          onPress={openMascot}
          leading={
            <View style={styles.mascot}>
              <Mascot size={32} />
            </View>
          }
        />
      </View>
    </Screen>
  );
};
