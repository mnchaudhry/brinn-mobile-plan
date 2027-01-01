import { AppText } from '@/components/app-text';
import { Icon } from '@/components/icon';
import { PressableScale } from '@/components/pressable-scale';
import { type TabItemData } from '../tab-bar.types';
import { TAB_ITEM_STYLES } from './tab-item.constants';

interface Props {
  tab: TabItemData;
  activeRoute: string;
  onOpen: (name: string) => void;
}

export const TabItem = ({ tab, activeRoute, onOpen }: Props) => {
  const isActive = tab.name === activeRoute || tab.details.includes(activeRoute);

  return (
    <PressableScale role="tab" label={tab.title} accessibilityState={{ selected: isActive }} onPress={() => onOpen(tab.name)} style={TAB_ITEM_STYLES.item}>
      <Icon name={isActive ? tab.activeIcon : tab.icon} size={23} strokeWidth={1.6} color={isActive ? 'ink' : 'muted'} />
      <AppText numberOfLines={1} color={isActive ? 'ink' : 'muted'} style={[TAB_ITEM_STYLES.label, isActive && TAB_ITEM_STYLES.activeLabel]}>
        {tab.title}
      </AppText>
    </PressableScale>
  );
};
