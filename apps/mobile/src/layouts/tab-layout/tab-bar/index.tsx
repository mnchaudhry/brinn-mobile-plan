import { View } from 'react-native';
import { AddButton } from './add-button';
import { LEFT_TABS, RIGHT_TABS } from './tab-bar.constants';
import { TabItem } from './tab-item';
import { useTabBar } from './use-tab-bar';

interface Props {
  activeRoute: string;
  onOpen: (name: string) => void;
}

export const TabBar = ({ activeRoute, onOpen }: Props) => {
  const { styles, paddingBottom, isKeyboardOpen } = useTabBar();

  return isKeyboardOpen ? null : (
    <View accessibilityRole="tablist" style={[styles.bar, { paddingBottom }]}>
      {LEFT_TABS.map((tab) => (
        <TabItem key={tab.name} tab={tab} activeRoute={activeRoute} onOpen={onOpen} />
      ))}
      <AddButton />
      {RIGHT_TABS.map((tab) => (
        <TabItem key={tab.name} tab={tab} activeRoute={activeRoute} onOpen={onOpen} />
      ))}
    </View>
  );
};
