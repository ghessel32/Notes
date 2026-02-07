
export interface Note {
  id: string;
  content: string;
  date: string; // ISO format string (YYYY-MM-DD)
  createdAt: number;
  updatedAt: number;
}

export type ViewMode = 'list' | 'calendar' | 'grouped';

export interface AppSettings {
  darkMode: boolean;
  viewMode: ViewMode;
}

export interface Stats {
  total: number;
  thisWeek: number;
}
