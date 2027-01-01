import { z } from 'zod';
import { minutesSchema } from '../entities/base.schemas';
import { DEFAULT_SETTINGS, SETTINGS_ID } from '../entities/settings.constants';
import { settingsSchema } from '../entities/settings.schemas';
import { type Settings } from '../entities/entities.types';
import { type ActionDeps, type Result } from './actions.types';
import { defineAction, succeed } from './define-action';

const saveSettings = async (changes: Partial<Settings>, { repositories, clock }: ActionDeps): Promise<Result<Settings>> => {
  const current = (await repositories.settings.get(SETTINGS_ID)) ?? DEFAULT_SETTINGS;
  const next: Settings = { ...current, ...changes, id: SETTINGS_ID, updatedAt: clock.now().toISOString() };
  await repositories.settings.save(next);
  return succeed(next);
};

export const updateSettings = defineAction(settingsSchema.omit({ id: true, createdAt: true, updatedAt: true, deletedAt: true, onboardedAt: true }).partial(), saveSettings);

export const completeOnboarding = defineAction(z.object({ morningAt: minutesSchema.nullable(), eveningAt: minutesSchema.nullable() }), (input, deps) =>
  saveSettings({ ...input, onboardedAt: deps.clock.now().toISOString() }, deps),
);
