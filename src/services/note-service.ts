import { Note, AppSettings } from '@/src/types';
import { MMKV } from 'react-native-mmkv';

const NOTES_STORAGE = new MMKV();
const SETTINGS_STORAGE = new MMKV();
const NOTES_KEY = 'notes-data';
const SETTINGS_KEY = 'notes-settings';

const DEFAULT_SETTINGS: AppSettings = {
  defaultColor: '#ffffff',
  enableMarkdown: true,
  enableDarkMode: false,
  enableWordCount: true,
  autoSaveInterval: 3000,
};

export class NoteService {
  static getAllNotes(): Note[] {
    const data = NOTES_STORAGE.getString(NOTES_KEY);
    if (!data) return [];
    try {
      return JSON.parse(data) as Note[];
    } catch {
      return [];
    }
  }

  static getNote(id: string): Note | undefined {
    return this.getAllNotes().find((n) => n.id === id);
  }

  static addNote(note: Note): void {
    const notes = this.getAllNotes();
    notes.unshift(note);
    NOTES_STORAGE.set(NOTES_KEY, JSON.stringify(notes));
  }

  static updateNote(id: string, updates: Partial<Note>): void {
    const notes = this.getAllNotes();
    const idx = notes.findIndex((n) => n.id === id);
    if (idx !== -1) {
      notes[idx] = { ...notes[idx], ...updates, updatedAt: Date.now() };
      NOTES_STORAGE.set(NOTES_KEY, JSON.stringify(notes));
    }
  }

  static deleteNote(id: string): void {
    const notes = this.getAllNotes().filter((n) => n.id !== id);
    NOTES_STORAGE.set(NOTES_KEY, JSON.stringify(notes));
  }

  static toggleFavorite(id: string): void {
    const notes = this.getAllNotes();
    const note = notes.find((n) => n.id === id);
    if (note) {
      note.isFavorite = !note.isFavorite;
      NOTES_STORAGE.set(NOTES_KEY, JSON.stringify(notes));
    }
  }

  static getFavorites(): Note[] {
    return this.getAllNotes().filter((n) => n.isFavorite);
  }

  static getTags(): string[] {
    const notes = this.getAllNotes();
    const tagSet = new Set<string>();
    notes.forEach((n) => n.tags.forEach((t) => tagSet.add(t)));
    return Array.from(tagSet).sort();
  }

  static getSettings(): AppSettings {
    const data = SETTINGS_STORAGE.getString(SETTINGS_KEY);
    if (!data) return DEFAULT_SETTINGS;
    try {
      return { ...DEFAULT_SETTINGS, ...JSON.parse(data) };
    } catch {
      return DEFAULT_SETTINGS;
    }
  }

  static updateSettings(partial: Partial<AppSettings>): void {
    const current = this.getSettings();
    SETTINGS_STORAGE.set(SETTINGS_KEY, JSON.stringify({ ...current, ...partial }));
  }
}
