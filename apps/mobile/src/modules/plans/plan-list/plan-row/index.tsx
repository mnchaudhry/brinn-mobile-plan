import { View } from 'react-native';
import { type Plan } from '@brinn/domain/entities/entities.types';
import { AppText } from '@/components/app-text';
import { ListRow } from '@/components/list-row';
import { PLAN_ROW_STYLES } from './plan-row.constants';
import { usePlanRow } from './use-plan-row';

interface Props {
  plan: Plan;
  isThisWeek: boolean;
  isLast: boolean;
}

export const PlanRow = ({ plan, isThisWeek, isLast }: Props) => {
  const { day, detail, note, open } = usePlanRow({ plan, isThisWeek });

  return (
    <ListRow
      title={plan.title}
      note={note}
      minHeight={59}
      label={[`${day} ${detail}`, plan.title, note].filter(Boolean).join('. ')}
      onPress={open}
      isLast={isLast}
      leading={
        <View style={PLAN_ROW_STYLES.day}>
          <AppText variant="label">{day}</AppText>
          {detail ? (
            <AppText variant="small" color="muted">
              {detail}
            </AppText>
          ) : null}
        </View>
      }
    />
  );
};
