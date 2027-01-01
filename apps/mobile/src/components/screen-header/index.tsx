import { type ReactNode } from 'react';
import { View } from 'react-native';
import { AppText } from '../app-text';
import { Avatar } from '../avatar';
import { IconButton } from '../icon-button';
import { PressableScale } from '../pressable-scale';
import { ProgressRing } from '../progress-ring';
import { SCREEN_HEADER_STYLES } from './screen-header.constants';
import { useScreenHeader } from './use-screen-header';

interface Props {
  title: string;
  date?: string;
  action?: ReactNode;
}

export const ScreenHeader = ({ title, date, action }: Props) => {
  const { settings, progress, openAchievements, openSearch, openSettings } = useScreenHeader();

  return (
    <View style={SCREEN_HEADER_STYLES.row}>
      <View style={SCREEN_HEADER_STYLES.words}>
        <AppText variant={date ? 'section' : 'titleSmall'} isHeading accessibilityLiveRegion={date ? 'polite' : 'none'} style={date ? SCREEN_HEADER_STYLES.day : null}>
          {title}
        </AppText>
        {date ? (
          <AppText variant="small" color="muted" numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.8}>
            {date}
          </AppText>
        ) : null}
      </View>
      {action}
      <PressableScale label={`Get started, ${progress.now} of ${progress.of} done`} onPress={openAchievements}>
        <ProgressRing now={progress.now} of={progress.of} />
      </PressableScale>
      <IconButton icon="search" iconSize={21} size={42} label="Search everything" onPress={openSearch} />
      <PressableScale label="Your menu" onPress={openSettings} hitSlop={2}>
        <Avatar name={settings.userName} uri={settings.avatarUri} />
      </PressableScale>
    </View>
  );
};
