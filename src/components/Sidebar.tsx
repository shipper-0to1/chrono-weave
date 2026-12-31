import { Plus, Sparkles, Trash2, Upload } from 'lucide-react'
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

export function Sidebar() {
  const {
    artifacts,
    threads,
    selectedArtifactId,
    selectArtifact,
    selectThread,
    selectedThreadId,
    seedDemo,
    clearAll,
    viewMode,
  } = useChronoStore()

  const sorted = [...artifacts].sort(
    (a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
  )

  return (
    <aside className="w-64 shrink-0 border-r border-ink-700/60 bg-ink-900/40 hidden lg:flex flex-col">
      <div className="p-3 border-b border-ink-700/40 space-y-1">
        <button
          onClick={() => document.getElementById('file-upload')?.click()}
          className="btn-ghost w-full justify-start text-sm"
        >
          <Upload className="w-4 h-4" />
          Add artifact
        </button>
        {artifacts.length === 0 && (
          <button onClick={seedDemo} className="btn-ghost w-full justify-start text-sm text-aurora-400">
            <Sparkles className="w-4 h-4" />
            Load demo timeline
          </button>
        )}
        {artifacts.length > 0 && (
          <button
            onClick={() => {
              if (confirm('Clear all artifacts and threads?')) clearAll()
            }}
            className="btn-ghost w-full justify-start text-sm text-red-400/70 hover:text-red-400"
          >
            <Trash2 className="w-4 h-4" />
            Clear all
          </button>
        )}
      </div>

      <div className="flex-1 overflow-y-auto p-2 space-y-0.5">
        <p className="px-2 py-1.5 text-[10px] uppercase tracking-wider text-mist-500 font-medium">
          Recent
        </p>
        {sorted.slice(0, 20).map((a) => (
          <button
            key={a.id}
            onClick={() => {
              selectArtifact(a.id)
              selectThread(null)
            }}
            className={cn(
              'w-full text-left px-2.5 py-2 rounded-lg transition-colors group',
              selectedArtifactId === a.id
                ? 'bg-ink-700/80 text-white'
                : 'hover:bg-ink-800/60 text-mist-400'
            )}
          >
            <div className="flex items-start gap-2">
              <span className="text-sm mt-0.5 opacity-70">{kindEmoji[a.kind]}</span>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium truncate leading-tight">{a.title}</p>
                <p className="text-[11px] text-mist-500 mt-0.5 font-mono">
                  {formatDate(a.timestamp, 'MMM d, yyyy')}
                </p>
              </div>
            </div>
          </button>
        ))}
      </div>

      {threads.length > 0 && (
        <div className="border-t border-ink-700/40 p-2">
          <p className="px-2 py-1.5 text-[10px] uppercase tracking-wider text-mist-500 font-medium">
            Threads
          </p>
          {threads.map((t) => (
            <button
              key={t.id}
              onClick={() => {
                selectThread(t.id)
                selectArtifact(null)
              }}
              className={cn(
                'w-full text-left px-2.5 py-2 rounded-lg transition-colors flex items-center gap-2',
                selectedThreadId === t.id ? 'bg-ink-700/80' : 'hover:bg-ink-800/60'
              )}
            >
              <span
                className="w-2 h-2 rounded-full shrink-0"
                style={{ backgroundColor: t.color }}
              />
              <span className="text-sm truncate text-mist-300">{t.title}</span>
            </button>
          ))}
        </div>
      )}
    </aside>
  )
}
