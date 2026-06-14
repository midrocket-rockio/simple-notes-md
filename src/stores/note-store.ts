import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { MMKV } from 'react-native-mmkv';
import { Note } from '@/src/types/note';

const storage = new MMKV();

interface NoteState {
  notes: Note[];
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  addNote: (title: string, content: string, category?: Note['category']) => Note;
  updateNote: (id: string, updates: Partial<Pick<Note, 'title' | 'content' | 'category' | 'isFavorite'>>) => void;
  deleteNote: (id: string) => void;
  toggleFavorite: (id: string) => void;
}

export const useNoteStore = create<NoteState>()(
  persist(
    (set, get) => ({
      notes: [],
      searchQuery: '',

      setSearchQuery: (q) => set({ searchQuery: q }),

      addNote: (title, content, category = 'personal') => {
        const now = Date.now();
        const note: Note = {
          id: `note-${now}-${Math.random().toString(36).slice(2, 8)}`,
          title,
          content,
          category,
          isFavorite: false,
          createdAt: now,
          updatedAt: now,
        };
        set((state) => ({ notes: [note, ...state.notes] }));
        return note;
      },

      updateNote: (id, updates) => {
        set((state) => ({
          notes: state.notes.map((n) =>
            n.id === id ? { ...n, ...updates, updatedAt: Date.now() } : n
          ),
        }));
      },

      deleteNote: (id) => {
        set((state) => ({
          notes: state.notes.filter((n) => n.id !== id),
        }));
      },

      toggleFavorite: (id) => {
        set((state) => ({
          notes: state.notes.map((n) =>
            n.id === id ? { ...n, isFavorite: !n.isFavorite } : n
          ),
        }));
      },
    }),
    {
      name: 'notes-storage',
      storage: createJSONStorage(() => ({
        getItem: (name) => {
          const stored = storage.getString(name);
          return stored ? JSON.parse(stored) : null;
        },
        setItem: (name, value) => {
          storage.set(name, JSON.stringify(value));
        },
        removeItem: (name) => {
          storage.delete(name);
        },
      })),
    }
  )
);
