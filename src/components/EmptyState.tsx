import { Layers, Upload, Sparkles } from 'lucide-react'

interface Props {
  onSeed: () => void
}

export function EmptyState({ onSeed }: Props) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] px-6 text-center animate-fade-in">
      <div className="relative mb-8">
        <div className="w-20 h-20 rounded-2xl bg-ember-500/10 border border-ember-500/30 flex items-center justify-center">
          <Layers className="w-9 h-9 text-ember-400" />
        </div>
        <div className="absolute -inset-3 rounded-3xl border border-ember-500/10 animate-pulse-soft" />
      </div>

      <h2 className="font-display text-4xl text-white mb-3 tracking-tight">
        Begin the excavation
      </h2>
      <p className="text-mist-400 max-w-md leading-relaxed mb-8">
        ChronoWeave turns the digital debris of your life — screenshots, notes, chat
        exports, browser history, calendar dumps — into a living timeline of memory
        threads you can walk through.
      </p>

      <div className="flex flex-col sm:flex-row gap-3">
        <button
          onClick={() => document.getElementById('file-upload')?.click()}
          className="btn-primary"
        >
          <Upload className="w-4 h-4" />
          Upload artifacts
        </button>
        <button onClick={onSeed} className="btn-ghost border border-ink-600 px-4 py-2">
          <Sparkles className="w-4 h-4 text-aurora-400" />
          Explore demo timeline
        </button>
      </div>

      <p className="mt-10 text-xs text-mist-600 max-w-sm leading-relaxed">
        Everything stays in your browser. No accounts. No servers. Your past is yours.
      </p>
    </div>
  )
}
