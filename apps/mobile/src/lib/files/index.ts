import { Directory, File, Paths } from 'expo-file-system';
import { KEPT_FOLDER } from './files.constants';

const getFolder = () => new Directory(Paths.document, KEPT_FOLDER);

export const keepFile = (uri: string, id: string) => {
  const folder = getFolder();
  if (!folder.exists) folder.create({ intermediates: true });
  const source = new File(uri);
  const kept = new File(folder, `${id}${source.extension}`);
  source.copy(kept);
  return kept.uri;
};

export const deleteKeptFiles = () => {
  const folder = getFolder();
  if (folder.exists) folder.delete();
};
