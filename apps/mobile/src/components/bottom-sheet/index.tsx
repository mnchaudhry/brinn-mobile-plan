import { type ReactNode } from 'react';
import { Modal, Pressable, ScrollView, View } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import Animated, { FadeIn } from 'react-native-reanimated';
import { KeyboardSpace } from '../keyboard-space';
import { SHEET_ENTER_MS } from './bottom-sheet.constants';
import { useBottomSheet } from './use-bottom-sheet';

interface Props {
  label: string;
  isOpen: boolean;
  onClose: () => void;
  children: ReactNode;
}

export const BottomSheet = ({ label, isOpen, onClose, children }: Props) => {
  const { isVisible, styles, slideStyle, contentStyle, followTouch } = useBottomSheet({ isOpen });

  return (
    <Modal visible={isVisible} transparent statusBarTranslucent navigationBarTranslucent animationType="none" onRequestClose={onClose}>
      <GestureHandlerRootView style={styles.fill} onTouchStart={followTouch} onTouchMove={followTouch}>
        <KeyboardSpace style={styles.fill}>
          <Animated.View entering={FadeIn.duration(SHEET_ENTER_MS)} style={styles.shade}>
            <Pressable accessibilityRole="button" accessibilityLabel="Close" onPress={onClose} style={styles.fill} />
          </Animated.View>
          <Animated.View accessibilityLabel={label} accessibilityViewIsModal style={[styles.sheet, slideStyle]}>
            <ScrollView bounces={false} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false} contentContainerStyle={contentStyle}>
              <View>{children}</View>
            </ScrollView>
          </Animated.View>
        </KeyboardSpace>
      </GestureHandlerRootView>
    </Modal>
  );
};
