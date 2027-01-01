import { View } from 'react-native';
import { Icon } from '@/components/icon';
import { MascotBadge } from '@/components/mascot-badge';
import { PressableScale } from '@/components/pressable-scale';
import { useAddButton } from './use-add-button';

export const AddButton = () => {
  const { styles, label, open } = useAddButton();

  return (
    <PressableScale label={label} onPress={open} style={styles.button}>
      <View>
        <MascotBadge />
        <View style={styles.badge}>
          <Icon name="plusBadge" size={13} strokeWidth={2.8} color="onInk" />
        </View>
      </View>
    </PressableScale>
  );
};
