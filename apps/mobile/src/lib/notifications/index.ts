import { cancelAllScheduledNotificationsAsync, cancelScheduledNotificationAsync, getPermissionsAsync, requestPermissionsAsync, SchedulableTriggerInputTypes, scheduleNotificationAsync } from 'expo-notifications';
import { REMINDER_IDS, REMINDER_WORDS } from './notifications.constants';
import { type DailyReminders } from './notifications.types';

export const areNotificationsAllowed = async () => (await getPermissionsAsync()).granted;

export const askForNotifications = async () => (await requestPermissionsAsync()).granted;

const scheduleDaily = async (identifier: string, title: string, body: string, at: number | null) => {
  await cancelScheduledNotificationAsync(identifier);
  if (at === null) return;
  await scheduleNotificationAsync({ identifier, content: { title, body }, trigger: { type: SchedulableTriggerInputTypes.DAILY, hour: Math.floor(at / 60), minute: at % 60 } });
};

export const scheduleDailyReminders = async ({ name, morningAt, eveningAt }: DailyReminders) => {
  await scheduleDaily(REMINDER_IDS.morning, name, REMINDER_WORDS.morning, morningAt);
  await scheduleDaily(REMINDER_IDS.evening, name, REMINDER_WORDS.evening, eveningAt);
};

export const cancelAllReminders = () => cancelAllScheduledNotificationsAsync();
