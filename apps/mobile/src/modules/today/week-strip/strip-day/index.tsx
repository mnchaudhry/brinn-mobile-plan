import { View } from 'react-native';
import { AppText } from '@/components/app-text';
import { DayTile } from '@/components/day-tile';
import { Icon } from '@/components/icon';
import { PressableScale } from '@/components/pressable-scale';
import { DayDot } from '../day-dot';
import { useStripDay } from './use-strip-day';

interface Props {
  date: string;
  isSelected: boolean;
  onSelect: (date: string) => void;
}

export const StripDay = ({ date, isSelected, onSelect }: Props) => {
  const { styles, entry, kind, label, weekday, number, weekdayStyle, tileStyle, textColor, press } = useStripDay({ date, isSelected, onSelect });

  return (
    <PressableScale label={label} accessibilityState={{ selected: isSelected }} onPress={press}>
      {entry ? (
        <DayTile entry={entry} day={number} height={46}>
          <AppText maxFontSizeMultiplier={1} style={weekdayStyle}>
            {weekday}
          </AppText>
        </DayTile>
      ) : (
        <View style={tileStyle}>
          <AppText maxFontSizeMultiplier={1} color={textColor} style={styles.weekday}>
            {weekday}
          </AppText>
          <AppText maxFontSizeMultiplier={1} color={textColor} style={styles.number}>
            {number}
          </AppText>
          {kind === 'birthday' ? <Icon name="cake" size={13} strokeWidth={2.4} color="pinkInk" /> : <DayDot kind={kind} />}
        </View>
      )}
    </PressableScale>
  );
};
