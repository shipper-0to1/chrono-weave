import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'
import { format, formatDistanceToNow, parseISO, isValid } from 'date-fns'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatDate(date: string | Date, pattern = 'MMM d, yyyy') {
  const d = typeof date === 'string' ? parseISO(date) : date
  if (!isValid(d)) return 'Unknown date'
  return format(d, pattern)
}

export function relativeTime(date: string | Date) {
  const d = typeof date === 'string' ? parseISO(date) : date
  if (!isValid(d)) return ''
  return formatDistanceToNow(d, { addSuffix: true })
}

export function extractTimestamps(text: string): string[] {
  const patterns = [
    /\b\d{4}-\d{2}-\d{2}[T ]\d{2}:\d{2}(:\d{2})?(\.\d+)?(Z|[+-]\d{2}:?\d{2})?\b/g,
    /\b\d{1,2}\/\d{1,2}\/\d{2,4}\b/g,
    /\b(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]* \d{1,2},? \d{4}\b/gi,
  ]
  const found = new Set<string>()
  for (const p of patterns) {
    const matches = text.match(p)
    if (matches) matches.forEach((m) => found.add(m))
  }
  return Array.from(found)
}

export function guessArtifactType(filename: string, content?: string): ArtifactKind {
  const lower = filename.toLowerCase()
  if (/\.(jpg|jpeg|png|gif|webp|heic)$/i.test(lower)) return 'photo'
  if (/\.(json)$/i.test(lower)) {
    if (content?.includes('Browser History') || content?.includes('url')) return 'browser'
    if (content?.includes('messages') || content?.includes('chat')) return 'chat'
    return 'export'
  }
  if (/\.(txt|md|log)$/i.test(lower)) return 'note'
  if (/\.(ics|csv)$/i.test(lower)) return 'calendar'
  if (/\.(eml|mbox)$/i.test(lower)) return 'email'
  return 'fragment'
}

export type ArtifactKind =
  | 'photo'
  | 'note'
  | 'chat'
  | 'browser'
  | 'calendar'
  | 'email'
  | 'export'
  | 'fragment'
