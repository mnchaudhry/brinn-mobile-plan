import { Tabs } from 'expo-router';
import { TabBar } from './tab-bar';

export const TabLayout = () => (
  <Tabs backBehavior="fullHistory" screenOptions={{ headerShown: false }} tabBar={({ state, navigation }) => <TabBar activeRoute={state.routes[state.index]?.name ?? 'today'} onOpen={navigation.navigate} />}>
    <Tabs.Screen name="today" />
    <Tabs.Screen name="plans" />
    <Tabs.Screen name="journal" />
    <Tabs.Screen name="people" />
  </Tabs>
);
