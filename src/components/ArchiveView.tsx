import { useMemo } from 'react'
import { useChronoStore } from '../lib/store'
import { formatDate, cn } from '../lib/utils'
import type { ArtifactKind } from '../lib/types'

const kindEmoji: Record<ArtifactKind, string> = {
  photo: '📷',
  note: '📝',
  chat: '💬',
  browser: '🌐',
  calendar: '📅',
  email: '✉️',
  export: '📦',
  fragment: '🧩',
}

export function ArchiveView() {
  const { artifacts, searchQuery, selectArtifact, selectedArtifactId } = useChronoStore()

  const filtered = useMemo(() => {
    let list = [...artifacts]
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase()
      list = list.filter(
        (a) =>
          a.title.toLowerCase().includes(q) ||
          a.content.toLowerCase().includes(q) ||
          a.tags.some((t) => t.includes(q))
      )
    }
    return list.sort(
      (a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
    )
  }, [artifacts, searchQuery])

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h2 className="font-display text-3xl text-white mb-1">Archive</h2>
        <p className="text-mist-500 text-sm">
          All recovered artifacts · {filtered.length} items
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {filtered.map((a) => (
          <button
            key={a.id}
            onClick={() => selectArtifact(a.id)}
            className={cn(
              'glass rounded-xl p-4 text-left transition-all hover:border-ink-600 animate-slide-up',
              selectedArtifactId === a.id && 'ring-1 ring-ember-500/40'
            )}
          >
            <div className="flex items-center gap-2 mb-2">
              <span className="text-lg">{kindEmoji[a.kind]}</span>
              <span className="text-[10px] uppercase tracking-wider font-mono text-mist-500">
                {a.kind}
              </span>
            </div>
            <h4 className="text-white font-medium text-sm leading-snug mb-1 line-clamp-2">
              {a.title}
            </h4>
            <p className="text-xs text-mist-500 font-mono">
              {formatDate(a.timestamp, 'MMM d, yyyy')}
            </p>
          </button>
        ))}
      </div>
    </div>
  )
}
