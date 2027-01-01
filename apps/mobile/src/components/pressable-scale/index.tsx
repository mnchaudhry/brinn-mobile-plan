import { type ReactNode } from 'react';
import { type AccessibilityRole, type PressableProps, type StyleProp, type ViewStyle } from 'react-native';
import { usePressableScale } from './use-pressable-scale';

interface Props extends Omit<PressableProps, 'children' | 'style' | 'role'> {
  children: ReactNode;
  label?: string | undefined;
  role?: AccessibilityRole;
  style?: StyleProp<ViewStyle>;
}

export const PressableScale = ({ children, label, role = 'button', style, onPress, ...props }: Props) => {
  const { AnimatedPressable, animatedStyle, handlePress, handlePressIn, handlePressOut } = usePressableScale({ onPress });

  return (
    <AnimatedPressable
      accessibilityRole={role}
      accessibilityLabel={label}
      onPress={handlePress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      style={[style, animatedStyle]}
      {...props}
    >
      {children}
    </AnimatedPressable>
  );
};
