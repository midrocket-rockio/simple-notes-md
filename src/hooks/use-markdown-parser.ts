import { useMemo } from 'react';

export function useMarkdownParser() {
  const parseMarkdown = useMemo(() => (text: string): string => {
    if (!text) return '';
    let result = text;
    // Headers
    result = result.replace(/^### (.+)$/gm, '### $1');
    result = result.replace(/^## (.+)$/gm, '## $1');
    result = result.replace(/^# (.+)$/gm, '# $1');
    // Bold
    result = result.replace(/\*\*(.+?)\*\*/g, '**$1**');
    // Italic
    result = result.replace(/\*(.+?)\*/g, '*$1*');
    // Lists
    result = result.replace(/^- (.+)$/gm, '- $1');
    return result;
  }, []);

  const countWords = useMemo(() => (text: string): number => {
    if (!text) return 0;
    return text.trim().split(/\s+/).length;
  }, []);

  const countChars = useMemo(() => (text: string): number => {
    return text.length;
  }, []);

  return { parseMarkdown, countWords, countChars };
}
