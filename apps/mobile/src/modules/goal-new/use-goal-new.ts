import { useState } from 'react';
import { useRouter } from 'expo-router';
import { createGoal } from '@brinn/domain/actions/goals';
import { type Horizon } from '@brinn/domain/entities/entities.types';
import { useActionDeps } from '@/hooks/use-action-deps';
import { smile } from '@/lib/gaze';

export const useGoalNew = () => {
  const router = useRouter();
  const deps = useActionDeps();
  const [title, setTitle] = useState('');
  const [horizon, setHorizon] = useState<Horizon>('year');

  const save = async () => {
    const result = await createGoal({ title, horizon }, deps);
    if (!result.ok) return;
    smile();
    router.dismissTo('/plans');
  };

  return { title, setTitle, horizon, setHorizon, canSave: title.trim().length > 0, save: () => void save() };
};
