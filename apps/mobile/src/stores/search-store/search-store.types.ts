export interface SearchState {
  recent: readonly string[];
  setRecent: (recent: readonly string[]) => void;
  remember: (query: string) => void;
  forget: () => void;
}
