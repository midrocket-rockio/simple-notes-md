import { Note } from '@/src/types/note';

export function exportNoteAsText(note: Note): string {
  return `# ${note.title}\n\n${note.content}\n\n---\n_Categoría: ${note.category} | Creada: ${new Date(note.createdAt).toLocaleDateString('es-ES')}_`;
}

export function exportNoteAsMarkdown(note: Note): string {
  return `# ${note.title}\n\n${note.content}\n\n---\n> ${note.category} • ${new Date(note.createdAt).toLocaleDateString('es-ES')}`;
}

export function stripMarkdown(text: string): string {
  return text
    .replace(/#{1,6}\s/g, '')
    .replace(/\*\*(.*?)\*\*/g, '$1')
    .replace(/\*(.*?)\*/g, '$1')
    .replace(/__(.*?)__/g, '$1')
    .replace(/_(.*?)_/g, '$1')
    .replace(/~~(.*?)~~/g, '$1')
    .replace(/\[(.*?)\]\(.*?\)/g, '$1')
    .replace(/`(.+?)`/g, '$1')
    .replace(/\n{3,}/g, '\n\n');
}

export function countWords(content: string): number {
  return content.trim().split(/\s+/).filter(Boolean).length;
}
