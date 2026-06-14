export interface Note {
  id: string;
  title: string;
  content: string;
  category: 'personal' | 'trabajo' | 'ideas' | 'otro';
  isFavorite: boolean;
  createdAt: number;
  updatedAt: number;
}
