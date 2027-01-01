import { updateSettings } from '@brinn/domain/actions/settings';
import { formatDayMonth } from '@brinn/domain/rules/dates';
import { getFirstDay } from '@brinn/domain/rules/entries/index';
import { useActionDeps } from '@/hooks/use-action-deps';
import { useEntries } from '@/hooks/use-entries';
import { usePickPhoto } from '@/hooks/use-pick-photo';
import { useSettings } from '@/hooks/use-settings';
import { useToday } from '@/hooks/use-today';
import { useStyles } from '@/theme/use-styles';
import { createAccountRowStyles } from './account-row.styles';

export const useAccountRow = () => {
  const { styles } = useStyles(createAccountRowStyles);
  const deps = useActionDeps();
  const entries = useEntries();
  const { today } = useToday();
  const { settings, mascotName } = useSettings();
  const { pickPhoto } = usePickPhoto();

  const changePhoto = async () => {
    const photo = await pickPhoto();
    if (photo) await updateSettings({ avatarUri: photo.uri }, deps);
  };

  return { styles, settings, since: `With ${mascotName} since ${formatDayMonth(getFirstDay(entries, settings.onboardedAt, today))}`, changePhoto: () => void changePhoto() };
};
