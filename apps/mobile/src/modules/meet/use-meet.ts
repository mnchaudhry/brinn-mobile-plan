import { useEffect } from 'react';
import { useRouter } from 'expo-router';
import { Easing, useAnimatedStyle, useReducedMotion, useSharedValue, withTiming } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { updateSettings } from '@brinn/domain/actions/settings';
import { useActionDeps } from '@/hooks/use-action-deps';
import { useGoBack } from '@/hooks/use-go-back';
import { useStyles } from '@/theme/use-styles';
import { createMeetStyles } from './meet.styles';
import { useMeetForm } from './use-meet-form';

export const useMeet = ({ isInSettings }: { isInSettings: boolean }) => {
  const router = useRouter();
  const { goBack } = useGoBack();
  const insets = useSafeAreaInsets();
  const deps = useActionDeps();
  const { styles } = useStyles(createMeetStyles);
  const form = useMeetForm();
  const isStill = useReducedMotion();
  const { isCustom } = form;
  const scale = useSharedValue(1);
  const mascotStyle = useAnimatedStyle(() => ({ transform: [{ scale: scale.get() }], transformOrigin: '50% 100%' }));

  const save = async () => {
    await updateSettings({ mascot: form.shape, mascotColor: form.pickedColor, mascotName: form.savedName }, deps);
    if (isInSettings) goBack();
    else router.push('/remind');
  };

  useEffect(() => {
    const size = isCustom ? 0.54 : 1;
    scale.set(isStill ? size : withTiming(size, { duration: 300, easing: Easing.bezier(0.2, 0.8, 0.2, 1) }));
  }, [isCustom, isStill, scale]);

  return { styles, paddings: { top: insets.top, bottom: insets.bottom + 20 }, stageStyle: isCustom && styles.smallStage, mascotStyle, form, save: () => void save() };
};
