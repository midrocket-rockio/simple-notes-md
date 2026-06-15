export interface Note {
  id: string;
  title: string;
  content: string;
  tags: string[];
  createdAt: number;
  updatedAt: number;
  isFavorite: boolean;
  color: string;
}

export interface NoteFilter {
  searchQuery: string;
  tag: string | null;
  favoriteOnly: boolean;
  sortBy: 'updated' | 'created' | 'title';
  sortOrder: 'asc' | 'desc';
}

export interface AppSettings {
  defaultColor: string;
  enableMarkdown: boolean;
  enableDarkMode: boolean;
  enableWordCount: boolean;
  autoSaveInterval: number;
}

export type ScreenName = 'notes' | 'editor' | 'favorites' | 'settings';
