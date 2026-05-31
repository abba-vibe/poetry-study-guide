'use client'

import { useState } from 'react'
import type { StudyNote } from '@/lib/types'

interface Props {
  notes: StudyNote[]
}

export function StudyNotes({ notes }: Props) {
  const [open, setOpen] = useState<string | null>(notes[0]?.id ?? null)

  return (
    <div>
      <p
        className="text-xs font-semibold mb-3"
        style={{
          color: '#7a6e62',
          fontFamily: 'Inter, sans-serif',
          letterSpacing: '0.1em',
          textTransform: 'uppercase',
        }}
      >
        Study Notes
      </p>
      <div className="flex flex-col gap-2">
        {notes.map((note) => (
          <div
            key={note.id}
            className={`importance-${note.importance} rounded-r-lg overflow-hidden`}
            style={{ background: '#1a1814', paddingLeft: '0' }}
          >
            <button
              onClick={() => setOpen(open === note.id ? null : note.id)}
              className="w-full text-left px-4 py-3 flex items-center justify-between gap-2"
              style={{ background: open === note.id ? 'rgba(255,255,255,0.03)' : 'transparent' }}
            >
              <span
                className="text-xs font-semibold"
                style={{
                  color: '#d4c8b8',
                  fontFamily: 'Inter, sans-serif',
                  letterSpacing: '0.02em',
                }}
              >
                {note.title}
              </span>
              <span
                className="text-xs flex-shrink-0 transition-transform"
                style={{
                  color: '#5a5248',
                  transform: open === note.id ? 'rotate(180deg)' : 'none',
                }}
              >
                ▾
              </span>
            </button>
            {open === note.id && (
              <p
                className="px-4 pb-3 text-xs leading-relaxed"
                style={{ color: '#b8a898', fontFamily: 'Inter, sans-serif' }}
              >
                {note.content}
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
