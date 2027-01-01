import AsyncStorage from '@react-native-async-storage/async-storage';
import { type Settings } from '@brinn/domain/entities/entities.types';
import { settingsSchema } from '@brinn/domain/entities/settings.schemas';
import { type SettingsRepository } from '@brinn/domain/repositories/repositories.types';
import { SETTINGS_KEY } from './settings.constants';

const parseJson = (text: string): unknown => {
  try {
    return JSON.parse(text);
  } catch {
    return null;
  }
};

export const createSettingsRepository = (fallback: Settings): SettingsRepository => {
  const listeners = new Set<() => void>();
  const notify = () => listeners.forEach((listener) => listener());
  const read = async () => {
    const text = await AsyncStorage.getItem(SETTINGS_KEY);
    const parsed = settingsSchema.safeParse(text === null ? null : parseJson(text));
    return parsed.success ? parsed.data : fallback;
  };
  const clear = async () => {
    await AsyncStorage.removeItem(SETTINGS_KEY);
    notify();
  };

  return {
    list: async () => [await read()],
    get: async () => read(),
    save: async (settings) => {
      await AsyncStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
      notify();
    },
    remove: clear,
    subscribe: (listener) => {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
    clear,
  };
};
