import { View } from 'react-native';
import { AppText } from '@/components/app-text';
import { Avatar } from '@/components/avatar';
import { Icon } from '@/components/icon';
import { PressableScale } from '@/components/pressable-scale';
import { useAccountRow } from './use-account-row';

interface Props {
  onEdit: () => void;
}

export const AccountRow = ({ onEdit }: Props) => {
  const { styles, settings, since, changePhoto } = useAccountRow();

  return (
    <View style={styles.row}>
      <PressableScale label="Change your photo" onPress={changePhoto}>
        <Avatar name={settings.userName} uri={settings.avatarUri} size={68} />
        <View style={styles.camera}>
          <Icon name="cameraBadge" size={13} strokeWidth={2.2} color="onInk" />
        </View>
      </PressableScale>
      <View style={styles.words}>
        <AppText variant="titleSmall" isHeading numberOfLines={1} style={styles.name}>
          {settings.userName || 'Your name'}
        </AppText>
        {settings.email ? (
          <AppText variant="note" numberOfLines={1}>
            {settings.email}
          </AppText>
        ) : null}
        <AppText variant="small" color="muted">
          {since}
        </AppText>
      </View>
      <PressableScale label="Edit your name and email" onPress={onEdit} hitSlop={4} style={styles.edit}>
        <AppText variant="buttonSmall">Edit</AppText>
      </PressableScale>
    </View>
  );
};
