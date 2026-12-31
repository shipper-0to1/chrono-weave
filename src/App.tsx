import { useEffect } from 'react'
import { useChronoStore } from './lib/store'
import { Header } from './components/Header'
import { Sidebar } from './components/Sidebar'
import { Timeline } from './components/Timeline'
import { ThreadsView } from './components/ThreadsView'
import { ArchiveView } from './components/ArchiveView'
import { ArtifactDetail } from './components/ArtifactDetail'
import { UploadPanel } from './components/UploadPanel'
import { EmptyState } from './components/EmptyState'

export default function App() {
  const { viewMode, artifacts, hydrated, seedDemo, selectedArtifactId } = useChronoStore()

  useEffect(() => {
    // Auto-seed demo on first visit if empty
    if (hydrated && artifacts.length === 0) {
      // leave empty so user can choose
    }
  }, [hydrated, artifacts.length])

  if (!hydrated) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="flex flex-col items-center gap-3 animate-pulse-soft">
          <div className="w-10 h-10 rounded-full border-2 border-ember-500 border-t-transparent animate-spin" />
          <p className="text-mist-500 text-sm font-mono">Recovering timeline…</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <div className="flex-1 flex overflow-hidden">
        <Sidebar />
        <main className="flex-1 overflow-y-auto relative">
          {artifacts.length === 0 ? (
            <EmptyState onSeed={seedDemo} />
          ) : (
            <>
              {viewMode === 'timeline' && <Timeline />}
              {viewMode === 'threads' && <ThreadsView />}
              {viewMode === 'archive' && <ArchiveView />}
            </>
          )}
        </main>
        {selectedArtifactId && <ArtifactDetail />}
      </div>
      <UploadPanel />
    </div>
  )
}
