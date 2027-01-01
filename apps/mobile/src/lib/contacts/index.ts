import { Platform } from 'react-native';
import { type Contact, presentContactPickerAsync, requestPermissionsAsync } from 'expo-contacts';
import { UNKNOWN_YEAR } from './contacts.constants';
import { type ContactResult } from './contacts.types';

const formatBirthdayKey = ({ birthday }: Contact) => {
  if (birthday?.day === undefined || birthday.month === undefined) return null;
  return [String(birthday.year ?? UNKNOWN_YEAR).padStart(4, '0'), String(birthday.month + 1).padStart(2, '0'), String(birthday.day).padStart(2, '0')].join('-');
};

export const pickContact = async (): Promise<ContactResult> => {
  // NOTE: the iOS picker hands over one contact without any permission; Android needs it to read the one picked
  if (Platform.OS === 'android' && !(await requestPermissionsAsync()).granted) return { status: 'refused' };
  const contact = await presentContactPickerAsync();
  if (!contact) return { status: 'cancelled' };
  const name = contact.name || [contact.firstName, contact.lastName].filter(Boolean).join(' ');
  return { status: 'picked', contact: { name, phone: contact.phoneNumbers?.[0]?.number ?? null, birthday: formatBirthdayKey(contact) } };
};
