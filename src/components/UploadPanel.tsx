import { useRef, useState } from 'react'
import { useChronoStore } from '../lib/store'
import { guessArtifactType, extractTimestamps } from '../lib/utils'
import type { ArtifactKind } from '../lib/types'

export function UploadPanel() {
  const inputRef = useRef<HTMLInputElement>(null)
  const addArtifact = useChronoStore((s) => s.addArtifact)
  const [status, setStatus] = useState<string | null>(null)

  const handleFiles = async (files: FileList | null) => {
    if (!files?.length) return
    setStatus(`Processing ${files.length} file(s)…`)

    for (const file of Array.from(files)) {
      try {
        const text = await file.text()
        const kind = guessArtifactType(file.name, text) as ArtifactKind
        const timestamps = extractTimestamps(text)
        const timestamp =
          timestamps[0] && !isNaN(Date.parse(timestamps[0]))
            ? new Date(timestamps[0]).toISOString()
            : file.lastModified
              ? new Date(file.lastModified).toISOString()
              : new Date().toISOString()

        // Derive a title
        let title = file.name.replace(/\.[^.]+$/, '').replace(/[-_]/g, ' ')
        if (kind === 'note' && text.length < 200) {
          title = text.split('\n')[0].slice(0, 80) || title
        }

        addArtifact({
          title: title.slice(0, 120),
          kind,
          content: text.slice(0, 8000),
          timestamp,
          tags: [kind],
          sourceFilename: file.name,
        })
      } catch {
        // binary files etc — still record metadata
        addArtifact({
          title: file.name,
          kind: guessArtifactType(file.name) as ArtifactKind,
          content: `[Binary or unreadable file: ${file.name}, ${(file.size / 1024).toFixed(1)} KB]`,
          timestamp: new Date(file.lastModified).toISOString(),
          tags: [],
          sourceFilename: file.name,
        })
      }
    }

    setStatus(`Added ${files.length} artifact(s)`)
    setTimeout(() => setStatus(null), 2500)
    if (inputRef.current) inputRef.current.value = ''
  }

  return (
    <>
      <input
        id="file-upload"
        ref={inputRef}
        type="file"
        multiple
        accept=".txt,.md,.json,.csv,.ics,.log,.html,.eml"
        className="hidden"
        onChange={(e) => handleFiles(e.target.files)}
      />
      {status && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 glass-strong px-4 py-2 rounded-full text-sm text-mist-300 shadow-xl animate-fade-in">
          {status}
        </div>
      )}
    </>
  )
}
