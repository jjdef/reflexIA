import fs from 'fs';
import path from 'path';

/**
 * Carga el system prompt de ReflexIA desde el archivo Markdown.
 * Se cachea en memoria tras la primera lectura.
 */
let cachedPrompt: string | null = null;

export function getSystemPrompt(): string {
  if (cachedPrompt) return cachedPrompt;

  const filePath = path.join(process.cwd(), 'lib', 'system_prompt.md');
  cachedPrompt = fs.readFileSync(filePath, 'utf-8');
  return cachedPrompt;
}
