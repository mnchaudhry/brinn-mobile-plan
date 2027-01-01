import { Linking } from 'react-native';
import { AppText } from '@/components/app-text';
import { Button } from '@/components/button';
import { SheetHeader } from '@/components/sheet-header';
import { MIC_REFUSED_STYLES } from './mic-refused.constants';

interface Props {
  onStop: () => void;
}

export const MicRefused = ({ onStop }: Props) => (
  <>
    <SheetHeader title="I can’t hear you yet" onClose={onStop} />
    <AppText color="muted" style={MIC_REFUSED_STYLES.note}>
      The microphone is off for Brinn. Turn it on in your phone’s settings, or type instead.
    </AppText>
    <Button title="Open settings" onPress={() => void Linking.openSettings()} />
    <Button title="Type instead" variant="ghost" onPress={onStop} style={MIC_REFUSED_STYLES.type} />
  </>
);
