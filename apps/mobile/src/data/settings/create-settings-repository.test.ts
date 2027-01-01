import AsyncStorage from '@react-native-async-storage/async-storage';
import { DEFAULT_SETTINGS, SETTINGS_ID } from '@brinn/domain/entities/settings.constants';
import { createSettingsRepository } from './create-settings-repository';
import { SETTINGS_KEY } from './settings.constants';

describe('createSettingsRepository', () => {
  beforeEach(() => AsyncStorage.clear());

  it('keeps settings between instances', async () => {
    await createSettingsRepository(DEFAULT_SETTINGS).save({ ...DEFAULT_SETTINGS, mascotName: 'Pip' });

    expect((await createSettingsRepository(DEFAULT_SETTINGS).get(SETTINGS_ID))?.mascotName).toBe('Pip');
  });

  it.each(['not json', '{"themeMode":"blue"}'])('falls back to defaults for %s', async (text) => {
    await AsyncStorage.setItem(SETTINGS_KEY, text);

    expect(await createSettingsRepository(DEFAULT_SETTINGS).get(SETTINGS_ID)).toEqual(DEFAULT_SETTINGS);
  });
});
