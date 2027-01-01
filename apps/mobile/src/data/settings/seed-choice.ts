import AsyncStorage from '@react-native-async-storage/async-storage';
import { type SeedKind } from '../data.types';
import { SEED_KEY } from './settings.constants';

export const readSeedChoice = async (): Promise<SeedKind> => ((await AsyncStorage.getItem(SEED_KEY)) === 'empty' ? 'empty' : 'sample');

export const saveSeedChoice = (kind: SeedKind) => AsyncStorage.setItem(SEED_KEY, kind);
