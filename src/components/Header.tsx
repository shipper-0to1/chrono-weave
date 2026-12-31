import { Clock, Search, Layers, Archive, GitBranch } from 'lucide-react'
import { useChronoStore } from '../lib/store'
import { cn } from '../lib/utils'

const views = [
  { id: 'timeline' as const, label: 'Timeline', icon: Clock },
  { id: 'threads' as const, label: 'Threads', icon: GitBranch },
  { id: 'archive' as const, label: 'Archive', icon: Archive },
]

export function Header() {
  const { viewMode, setViewMode, searchQuery, setSearch, artifacts, threads } = useChronoStore()

  return (
    <header className="glass sticky top-0 z-40 border-b border-ink-700/60">
      <div className="max-w-[1600px] mx-auto px-4 h-14 flex items-center gap-6">
        {/* Logo */}
        <div className="flex items-center gap-2.5 shrink-0">
          <div className="relative w-8 h-8 flex items-center justify-center">
            <div className="absolute inset-0 rounded-lg bg-ember-500/20 border border-ember-500/40" />
            <Layers className="w-4 h-4 text-ember-400 relative" />
          </div>
          <div>
            <h1 className="font-display text-lg text-white leading-none tracking-tight">
              Chrono<span className="text-ember-400">Weave</span>
            </h1>
          </div>
        </div>

        {/* View switcher */}
        <nav className="hidden sm:flex items-center gap-1 bg-ink-900/60 rounded-lg p-1">
          {views.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setViewMode(id)}
              className={cn(
                'flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-medium transition-all',
                viewMode === id
                  ? 'bg-ink-700 text-white shadow-sm'
                  : 'text-mist-500 hover:text-mist-300'
              )}
            >
              <Icon className="w-3.5 h-3.5" />
              {label}
            </button>
          ))}
        </nav>

        {/* Search */}
        <div className="flex-1 max-w-md relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-mist-500" />
          <input
            type="text"
            placeholder="Search artifacts, places, moments…"
            value={searchQuery}
            onChange={(e) => setSearch(e.target.value)}
            className="input-field pl-9 py-1.5 text-sm"
          />
        </div>

        {/* Stats */}
        <div className="hidden md:flex items-center gap-4 text-xs font-mono text-mist-500">
          <span>{artifacts.length} artifacts</span>
          <span className="w-px h-3 bg-ink-600" />
          <span>{threads.length} threads</span>
        </div>
      </div>
    </header>
  )
}
