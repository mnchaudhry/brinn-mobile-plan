import { View } from 'react-native';
import { MASCOT_SHAPES } from '@brinn/domain/entities/settings.constants';
import { MASCOT_COLORS } from '@brinn/tokens/colors.constants';
import { AppText } from '@/components/app-text';
import { TextField } from '@/components/text-field';
import { useStyles } from '@/theme/use-styles';
import { ColorSliders } from '../color-sliders';
import { ColorSwatch } from '../color-swatch';
import { MEET_ROW_STYLES } from '../meet.constants';
import { createMeetStyles } from '../meet.styles';
import { RainbowSwatch } from '../rainbow-swatch';
import { ShapeTile } from '../shape-tile';
import { type useMeetForm } from '../use-meet-form';

interface Props {
  form: ReturnType<typeof useMeetForm>;
}

export const MeetForm = ({ form }: Props) => {
  const { styles } = useStyles(createMeetStyles);

  return (
    <>
      <View accessibilityLabel="Choose one" style={MEET_ROW_STYLES.shapes}>
        {MASCOT_SHAPES.map((shape) => (
          <ShapeTile key={shape} shape={shape} color={form.pickedColor} isSelected={shape === form.shape} onPick={form.pickShape} />
        ))}
      </View>
      <AppText variant="note" style={styles.label}>
        Its colour
      </AppText>
      <View accessibilityLabel="Colour" style={MEET_ROW_STYLES.colors}>
        {MASCOT_COLORS.map((color) => (
          <ColorSwatch key={color} color={color} isSelected={!form.isCustom && color === form.color} onPick={form.pickColor} />
        ))}
        <RainbowSwatch isOpen={form.isCustom} isSelected={form.isCustom || !form.isPreset} onToggle={form.toggleCustom} />
      </View>
      {form.isCustom ? <ColorSliders sliders={form.sliders} onChange={form.changeSliders} /> : null}
      <View style={styles.nameRow}>
        <AppText variant="note" style={styles.nameLabel}>
          Its name
        </AppText>
        <AppText variant="small" color="muted">
          {form.tip}
        </AppText>
      </View>
      <TextField label="Its name" value={form.shownName} onChangeText={form.setName} autoComplete="off" autoCorrect={false} maxLength={24} style={styles.name} />
    </>
  );
};
