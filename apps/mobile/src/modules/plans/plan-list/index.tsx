import { View } from 'react-native';
import { type Plan } from '@brinn/domain/entities/entities.types';
import { SectionHeading } from '@/components/section-heading';
import { PLANS_STYLES } from '../plans.constants';
import { PlanRow } from './plan-row';

interface Props {
  title: string;
  plans: readonly Plan[];
  isThisWeek?: boolean;
}

export const PlanList = ({ title, plans, isThisWeek = false }: Props) =>
  plans.length > 0 ? (
    <>
      <SectionHeading title={title} />
      <View style={PLANS_STYLES.rows}>
        {plans.map((plan, index) => (
          <PlanRow key={plan.id} plan={plan} isThisWeek={isThisWeek} isLast={index === plans.length - 1} />
        ))}
      </View>
    </>
  ) : null;
