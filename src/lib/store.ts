import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { nanoid } from 'nanoid'
import type { Artifact, MemoryThread, ArtifactKind } from './types'
import { SAMPLE_ARTIFACTS, SAMPLE_THREADS } from './sample-data'

interface ChronoState {
  artifacts: Artifact[]
  threads: MemoryThread[]
  selectedArtifactId: string | null
  selectedThreadId: string | null
  searchQuery: string
  viewMode: 'timeline' | 'threads' | 'archive'
  hydrated: boolean

  // Actions
  addArtifact: (partial: Omit<Artifact, 'id' | 'createdAt'>) => string
  removeArtifact: (id: string) => void
  updateArtifact: (id: string, patch: Partial<Artifact>) => void
  selectArtifact: (id: string | null) => void
  selectThread: (id: string | null) => void
  setSearch: (q: string) => void
  setViewMode: (mode: 'timeline' | 'threads' | 'archive') => void
  createThread: (title: string, summary: string, artifactIds: string[], color?: string) => string
  addToThread: (threadId: string, artifactId: string) => void
  seedDemo: () => void
  clearAll: () => void
  setHydrated: (v: boolean) => void
}

const THREAD_COLORS = [
  '#f97316', '#10b981', '#6366f1', '#ec4899', '#14b8a6', '#f59e0b', '#8b5cf6',
]

export const useChronoStore = create<ChronoState>()(
  persist(
    (set, get) => ({
      artifacts: [],
      threads: [],
      selectedArtifactId: null,
      selectedThreadId: null,
      searchQuery: '',
      viewMode: 'timeline',
      hydrated: false,

      addArtifact: (partial) => {
        const id = nanoid(10)
        const artifact: Artifact = {
          ...partial,
          id,
          createdAt: new Date().toISOString(),
        }
        set((s) => ({ artifacts: [artifact, ...s.artifacts] }))
        return id
      },

      removeArtifact: (id) =>
        set((s) => ({
          artifacts: s.artifacts.filter((a) => a.id !== id),
          threads: s.threads.map((t) => ({
            ...t,
            artifactIds: t.artifactIds.filter((aid) => aid !== id),
          })),
          selectedArtifactId: s.selectedArtifactId === id ? null : s.selectedArtifactId,
        })),

      updateArtifact: (id, patch) =>
        set((s) => ({
          artifacts: s.artifacts.map((a) => (a.id === id ? { ...a, ...patch } : a)),
        })),

      selectArtifact: (id) => set({ selectedArtifactId: id }),
      selectThread: (id) => set({ selectedThreadId: id }),
      setSearch: (q) => set({ searchQuery: q }),
      setViewMode: (mode) => set({ viewMode: mode }),

      createThread: (title, summary, artifactIds, color) => {
        const id = nanoid(8)
        const arts = get().artifacts.filter((a) => artifactIds.includes(a.id))
        const dates = arts.map((a) => a.timestamp).sort()
        const thread: MemoryThread = {
          id,
          title,
          summary,
          color: color || THREAD_COLORS[get().threads.length % THREAD_COLORS.length],
          artifactIds,
          startDate: dates[0] || new Date().toISOString(),
          endDate: dates[dates.length - 1] || new Date().toISOString(),
          createdAt: new Date().toISOString(),
        }
        set((s) => ({ threads: [thread, ...s.threads] }))
        return id
      },

      addToThread: (threadId, artifactId) =>
        set((s) => ({
          threads: s.threads.map((t) =>
            t.id === threadId && !t.artifactIds.includes(artifactId)
              ? { ...t, artifactIds: [...t.artifactIds, artifactId] }
              : t
          ),
        })),

      seedDemo: () =>
        set({
          artifacts: SAMPLE_ARTIFACTS,
          threads: SAMPLE_THREADS,
          selectedArtifactId: null,
          selectedThreadId: null,
        }),

      clearAll: () =>
        set({
          artifacts: [],
          threads: [],
          selectedArtifactId: null,
          selectedThreadId: null,
        }),

      setHydrated: (v) => set({ hydrated: v }),
    }),
    {
      name: 'chrono-weave-v1',
      onRehydrateStorage: () => (state) => {
        state?.setHydrated(true)
      },
    }
  )
)
