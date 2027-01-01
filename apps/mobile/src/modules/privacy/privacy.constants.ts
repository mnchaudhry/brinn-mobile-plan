import { StyleSheet } from 'react-native';

export const EXPORT_NOTES = {
  idle: 'A copy of all your data',
  working: 'Getting it ready. I’ll tell you when it’s done',
  done: 'Your copy is ready',
  hidden: 'Your copy is ready, without the words on your locked pages',
  failed: 'That didn’t work. Try again',
};

export const PRIVACY_STYLES = StyleSheet.create({ content: { paddingTop: 8 } });
