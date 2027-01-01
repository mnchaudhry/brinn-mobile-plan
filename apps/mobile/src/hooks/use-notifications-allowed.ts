import { useCallback, useEffect, useState } from 'react';
import { useFocusEffect } from 'expo-router';
import { AppState } from 'react-native';
import { areNotificationsAllowed } from '@/lib/notifications';

export const useNotificationsAllowed = () => {
  const [isAllowed, setIsAllowed] = useState(false);

  const check = useCallback(() => void areNotificationsAllowed().then(setIsAllowed), []);

  useFocusEffect(check);

  useEffect(() => {
    const subscription = AppState.addEventListener('change', (state) => {
      if (state === 'active') check();
    });
    return () => subscription.remove();
  }, [check]);

  return { isAllowed };
};
