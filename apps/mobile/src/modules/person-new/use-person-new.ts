import { useState } from 'react';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { addPerson, updatePerson } from '@brinn/domain/actions/people';
import { isUntold } from '@brinn/domain/rules/people/index';
import { useActionDeps } from '@/hooks/use-action-deps';
import { usePeople } from '@/hooks/use-people';
import { pickContact } from '@/lib/contacts';
import { smile } from '@/lib/gaze';
import { CONTACT_NOTES } from './person-new.constants';
import { createDraft } from './person-new.utils';

export const usePersonNew = () => {
  const router = useRouter();
  const deps = useActionDeps();
  const { id } = useLocalSearchParams<{ id?: string }>();
  const person = usePeople().find((item) => item.id === id);
  const [draft, setDraft] = useState(() => createDraft(person));
  const [contactNote, setContactNote] = useState(CONTACT_NOTES.idle);
  const isEditing = person !== undefined && !isUntold(person);

  const change = (changes: Partial<typeof draft>) => setDraft((current) => ({ ...current, ...changes }));

  const openContacts = async () => {
    setContactNote(CONTACT_NOTES.opening);
    const result = await pickContact();
    setContactNote(result.status === 'refused' ? CONTACT_NOTES.refused : CONTACT_NOTES.idle);
    if (result.status !== 'picked') return;
    const { name, phone, birthday } = result.contact;
    setDraft((current) => ({ ...current, name: name || current.name, phone: phone ?? current.phone, birthday: birthday ?? current.birthday }));
    if (phone) setContactNote(phone);
  };

  const save = async () => {
    const { group, relation, ...rest } = draft;
    const details = { ...rest, group: group ?? 'other', relation: group === 'other' ? relation.trim() : '', about: draft.about.trim() };
    const result = person ? await updatePerson({ id: person.id, ...details }, deps) : await addPerson(details, deps);
    if (!result.ok) return;
    smile();
    if (isEditing && router.canGoBack()) router.back();
    else router.dismissTo('/people');
  };

  return { draft, change, contactNote, saveTitle: isEditing ? 'Save' : 'Add them', canSave: draft.name.trim().length > 0, openContacts: () => void openContacts(), save: () => void save() };
};
