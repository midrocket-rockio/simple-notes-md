import { useMemo } from 'react';
import { NoteService } from '@/src/services/note-service';

export function useNoteList() {
  const notes = useMemo(() => NoteService.getAllNotes(), []);
  const tags = useMemo(() => NoteService.getTags(), []);
  const favorites = useMemo(() => NoteService.getFavorites(), []);

  return { notes, tags, favorites };
}
