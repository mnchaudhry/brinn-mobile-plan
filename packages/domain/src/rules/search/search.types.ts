import { type Entry, type Goal, type Person, type Plan, type Task } from '../../entities/entities.types';

export type SearchKind = 'person' | 'plan' | 'day' | 'saved';

export type SearchSource = 'person' | 'plan' | 'task' | 'goal' | 'day' | 'gift' | 'about';

export interface SearchItem {
  id: string;
  kind: SearchKind;
  source: SearchSource;
  targetId: string;
  title: string;
  note: string;
  label: string;
}

export interface SearchInput {
  query: string;
  today: string;
  people: readonly Person[];
  plans: readonly Plan[];
  tasks: readonly Task[];
  goals: readonly Goal[];
  entries: readonly Entry[];
}

export interface TextMatch {
  before: string;
  match: string;
  after: string;
}

export interface SearchResult extends SearchItem {
  titleMatch: TextMatch;
  noteMatch: TextMatch;
}
