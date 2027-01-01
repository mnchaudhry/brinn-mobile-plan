import { launchImageLibraryAsync } from 'expo-image-picker';
import { keepFile } from '@/lib/files';
import { createId } from '@/lib/ids/create-id';

export const usePickPhoto = () => {
  const pickPhoto = async () => {
    const result = await launchImageLibraryAsync({ mediaTypes: ['images'], quality: 0.8 });
    const asset = result.canceled ? undefined : result.assets[0];
    if (!asset) return null;
    const id = createId();
    return { id, uri: keepFile(asset.uri, id), name: asset.fileName ?? 'Photo' };
  };

  return { pickPhoto };
};
