export type Platform = 'Windows' | 'Mac';

export interface Solution {
  id: string;
  title: string;
  description: string;
  command: string;
  checklist: string[];
}

export interface Issue {
  id: string;
  label: string;
  solutions: Record<Platform, Solution>;
}

export interface CleanupData {
  issues: Issue[];
}
