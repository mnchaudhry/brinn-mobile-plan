import { type ReactNode } from 'react';
import { KeyboardAvoidingView, Modal, Pressable, ScrollView, View } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import Animated, { FadeIn, SlideInDown } from 'react-native-reanimated';
import { SHEET_ENTER_MS } from './bottom-sheet.constants';
import { useBottomSheet } from './use-bottom-sheet';

interface Props {
  label: string;
  isOpen: boolean;
  onClose: () => void;
  children: ReactNode;
}

export const BottomSheet = ({ label, isOpen, onClose, children }: Props) => {
  const { styles, sheetStyle, followTouch } = useBottomSheet();

  return (
    <Modal visible={isOpen} transparent statusBarTranslucent navigationBarTranslucent animationType="none" onRequestClose={onClose}>
      <GestureHandlerRootView style={styles.fill} onTouchStart={followTouch} onTouchMove={followTouch}>
        <KeyboardAvoidingView behavior="padding" style={styles.fill}>
          <Animated.View entering={FadeIn.duration(SHEET_ENTER_MS)} style={styles.shade}>
            <Pressable accessibilityRole="button" accessibilityLabel="Close" onPress={onClose} style={styles.fill} />
          </Animated.View>
          <Animated.View entering={SlideInDown.duration(SHEET_ENTER_MS)} accessibilityLabel={label} accessibilityViewIsModal style={styles.sheet}>
            <ScrollView bounces={false} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false} contentContainerStyle={sheetStyle}>
              <View>{children}</View>
            </ScrollView>
          </Animated.View>
        </KeyboardAvoidingView>
      </GestureHandlerRootView>
    </Modal>
  );
};
