export type ArtifactKind =
  | 'photo'
  | 'note'
  | 'chat'
  | 'browser'
  | 'calendar'
  | 'email'
  | 'export'
  | 'fragment'

export interface Artifact {
  id: string
  title: string
  kind: ArtifactKind
  content: string
  preview?: string
  timestamp: string // ISO
  location?: string
  tags: string[]
  sourceFilename?: string
  createdAt: string
  metadata?: Record<string, unknown>
}

export interface MemoryThread {
  id: string
  title: string
  summary: string
  color: string
  artifactIds: string[]
  startDate: string
  endDate: string
  createdAt: string
}

export interface TimelineEvent {
  id: string
  artifactId: string
  title: string
  kind: ArtifactKind
  timestamp: string
  location?: string
  threadIds: string[]
  preview?: string
}
