import { useState } from 'react';
import { updateSettings } from '@brinn/domain/actions/settings';
import { useActionDeps } from '@/hooks/use-action-deps';
import { useSettings } from '@/hooks/use-settings';

export const useEditAccountSheet = ({ onClose }: { onClose: () => void }) => {
  const deps = useActionDeps();
  const { settings } = useSettings();
  const [name, setName] = useState(settings.userName);
  const [email, setEmail] = useState(settings.email);

  const save = async () => {
    const result = await updateSettings({ userName: name.trim(), email: email.trim() }, deps);
    if (result.ok) onClose();
  };

  return { name, setName, email, setEmail, canSave: name.trim().length > 0, save: () => void save() };
};
