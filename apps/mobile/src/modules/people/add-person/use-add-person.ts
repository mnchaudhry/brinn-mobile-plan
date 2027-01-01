import { useState } from 'react';
import { useRouter } from 'expo-router';
import { useStyles } from '@/theme/use-styles';
import { createAddPersonStyles } from './add-person.styles';

export const useAddPerson = ({ onAdd }: { onAdd: (name: string) => void }) => {
  const router = useRouter();
  const { styles, colors } = useStyles(createAddPersonStyles);
  const [name, setName] = useState('');
  const hasName = name.trim().length > 0;

  const add = () => {
    if (!hasName) return router.push('/person/new');
    onAdd(name);
    setName('');
  };

  return { styles, colors, name, setName, hasName, add };
};
