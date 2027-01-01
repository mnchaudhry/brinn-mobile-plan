import { View } from 'react-native';
import { BottomSheet } from '@/components/bottom-sheet';
import { Button } from '@/components/button';
import { SheetHeader } from '@/components/sheet-header';
import { DEV_MENU_STYLES } from './dev-menu.constants';
import { useDevMenu } from './use-dev-menu';

interface Props {
  onClose: () => void;
}

export const DevMenu = ({ onClose }: Props) => {
  const { actions } = useDevMenu({ onClose });

  return (
    <BottomSheet isOpen label="For development" onClose={onClose}>
      <SheetHeader title="For development" onClose={onClose} />
      <View style={DEV_MENU_STYLES.actions}>
        {actions.map(({ title, run }) => (
          <Button key={title} title={title} variant="secondary" onPress={run} />
        ))}
      </View>
    </BottomSheet>
  );
};
