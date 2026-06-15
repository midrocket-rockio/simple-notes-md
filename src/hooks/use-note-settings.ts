import { useMemo } from 'react';
import { NoteService } from '@/src/services/note-service';

export function useNoteSettings() {
  const settings = useMemo(() => NoteService.getSettings(), []);

  const updateSetting = useMemo(
    () => (partial: Partial<ReturnType<typeof NoteService.getSettings>>) => {
      NoteService.updateSettings(partial);
    },
    []
  );

  return { settings, updateSetting };
}
