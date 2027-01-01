import { File, Paths } from 'expo-file-system';
import { isAvailableAsync, shareAsync } from 'expo-sharing';
import { EXPORT_NAME } from './export-file.constants';

export const deleteExport = () => {
  const file = new File(Paths.cache, EXPORT_NAME);
  if (file.exists) file.delete();
};

export const shareExport = async (text: string) => {
  if (!(await isAvailableAsync())) return false;
  deleteExport();
  const file = new File(Paths.cache, EXPORT_NAME);
  file.create();
  file.write(text);
  await shareAsync(file.uri, { mimeType: 'application/json', UTI: 'public.json', dialogTitle: 'Your Brinn data' });
  return true;
};
