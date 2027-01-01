import { useEffect } from 'react';
import { Figtree_600SemiBold, Figtree_700Bold } from '@expo-google-fonts/figtree';
import { InstrumentSerif_400Regular } from '@expo-google-fonts/instrument-serif';
import { Nunito_400Regular, Nunito_500Medium, Nunito_600SemiBold, Nunito_700Bold } from '@expo-google-fonts/nunito';
import { useFonts } from 'expo-font';
import { hideAsync, preventAutoHideAsync } from 'expo-splash-screen';

void preventAutoHideAsync();

export const useRootLayout = () => {
  const [hasFonts, fontError] = useFonts({
    Figtree_600SemiBold,
    Figtree_700Bold,
    InstrumentSerif_400Regular,
    Nunito_400Regular,
    Nunito_500Medium,
    Nunito_600SemiBold,
    Nunito_700Bold,
  });
  const isReady = hasFonts || fontError !== null;

  useEffect(() => {
    if (isReady) void hideAsync();
  }, [isReady]);

  return { isReady };
};
