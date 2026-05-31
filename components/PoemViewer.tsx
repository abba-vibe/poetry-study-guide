'use client'

import { useState } from 'react'
import type { Poem, DeviceType } from '@/lib/types'
import { DEVICE_COLORS } from '@/lib/deviceColors'
import { AnnotatedLine } from './AnnotatedLine'
import { StudyNotes } from './StudyNotes'
import { DeviceLegend } from './DeviceLegend'

interface Props {
  poem: Poem
}

export function PoemViewer({ poem }: Props) {
  const [activeDevice, setActiveDevice] = useState<DeviceType | null>(null)
  const [openStanza, setOpenStanza] = useState<string | null>(poem.stanzas[0]?.id ?? null)

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 pb-24">
      {/* Hero */}
      <div className="py-12 sm:py-16 border-b" style={{ borderColor: '#2d2820' }}>
        <div className="flex items-center gap-2 mb-4">
          <span
            className="text-xs font-semibold"
            style={{
              color: poem.accentColor,
              fontFamily: 'Inter, sans-serif',
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
            }}
          >
            {poem.genre}
          </span>
          {poem.year && (
            <>
              <span style={{ color: '#3d3530' }}>·</span>
              <span
                className="text-xs"
                style={{ color: '#5a5248', fontFamily: 'Inter, sans-serif' }}
              >
                {poem.year}
              </span>
            </>
          )}
        </div>

        <h1
          className="font-serif text-3xl sm:text-4xl md:text-5xl font-semibold mb-2"
          style={{ color: '#f0e6d3', lineHeight: '1.2' }}
        >
          {poem.title}
        </h1>
        <p
          className="text-lg mb-6"
          style={{ color: '#7a6e62', fontFamily: 'Inter, sans-serif' }}
        >
          {poem.author}
        </p>

        {/* Message */}
        <div
          className="rounded-lg px-5 py-4 max-w-2xl"
          style={{
            background: 'rgba(201,168,76,0.06)',
            borderLeft: `3px solid ${poem.accentColor}`,
          }}
        >
          <p
            className="text-xs font-semibold mb-1.5"
            style={{
              color: poem.accentColor,
              fontFamily: 'Inter, sans-serif',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
            }}
          >
            Central Message
          </p>
          <p
            className="text-sm leading-relaxed font-serif italic"
            style={{ color: '#d4c8b8' }}
          >
            {poem.message}
          </p>
        </div>
      </div>

      {/* Overview */}
      <div className="py-8 border-b" style={{ borderColor: '#2d2820' }}>
        <p
          className="text-sm leading-relaxed max-w-3xl"
          style={{ color: '#b8a898', fontFamily: 'Inter, sans-serif' }}
        >
          {poem.overview}
        </p>
      </div>

      {/* Hint */}
      <div className="py-4 border-b flex items-center gap-2" style={{ borderColor: '#2d2820' }}>
        <span style={{ color: '#5a5248', fontSize: '0.8rem' }}>💡</span>
        <p
          className="text-xs"
          style={{ color: '#5a5248', fontFamily: 'Inter, sans-serif' }}
        >
          Hover over highlighted text to see the literary device and its effect
        </p>
      </div>

      {/* Two-column layout */}
      <div className="pt-8 flex gap-10">
        {/* Poem stanzas */}
        <div className="flex-1 min-w-0">
          <div className="flex flex-col gap-8">
            {poem.stanzas.map((stanza) => {
              const isOpen = openStanza === stanza.id
              return (
                <section key={stanza.id}>
                  {/* Stanza header */}
                  <button
                    onClick={() => setOpenStanza(isOpen ? null : stanza.id)}
                    className="w-full text-left flex items-center justify-between gap-4 mb-4 group"
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className="text-xs font-semibold w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0"
                        style={{
                          color: poem.accentColor,
                          background: `${poem.accentColor}1a`,
                          fontFamily: 'Inter, sans-serif',
                        }}
                      >
                        {stanza.number}
                      </span>
                      <div>
                        <h3
                          className="font-serif text-base font-semibold"
                          style={{ color: '#d4c8b8' }}
                        >
                          {stanza.title ?? `Stanza ${stanza.number}`}
                        </h3>
                      </div>
                    </div>
                    <span
                      className="text-xs transition-transform flex-shrink-0"
                      style={{
                        color: '#5a5248',
                        transform: isOpen ? 'rotate(180deg)' : 'none',
                      }}
                    >
                      ▾
                    </span>
                  </button>

                  {isOpen && (
                    <div
                      className="rounded-xl p-5 sm:p-7"
                      style={{ background: '#1a1814', border: '1px solid #2d2820' }}
                    >
                      {/* Stanza note */}
                      {stanza.stanzaNote && (
                        <div
                          className="mb-6 pb-5 text-xs leading-relaxed"
                          style={{
                            color: '#7a6e62',
                            fontFamily: 'Inter, sans-serif',
                            borderBottom: '1px solid #2d2820',
                          }}
                        >
                          {stanza.stanzaNote}
                        </div>
                      )}

                      {/* Lines */}
                      <div className="flex flex-col gap-0.5">
                        {stanza.lines.map((line) => (
                          <AnnotatedLine key={line.id} line={line} />
                        ))}
                      </div>
                    </div>
                  )}
                </section>
              )
            })}
          </div>
        </div>

        {/* Sidebar */}
        <aside className="w-64 flex-shrink-0 hidden xl:block">
          <div className="sticky top-20 flex flex-col gap-8">
            {/* Device legend */}
            <div
              className="rounded-xl p-5"
              style={{ background: '#1a1814', border: '1px solid #2d2820' }}
            >
              <DeviceLegend
                devices={poem.keyDevices}
                activeDevice={activeDevice}
                onToggle={setActiveDevice}
              />
            </div>

            {/* Study notes */}
            <div
              className="rounded-xl p-5"
              style={{ background: '#1a1814', border: '1px solid #2d2820' }}
            >
              <StudyNotes notes={poem.studyNotes} />
            </div>
          </div>
        </aside>
      </div>

      {/* Mobile sidebar */}
      <div className="xl:hidden mt-12 flex flex-col gap-6">
        <div
          className="rounded-xl p-5"
          style={{ background: '#1a1814', border: '1px solid #2d2820' }}
        >
          <DeviceLegend
            devices={poem.keyDevices}
            activeDevice={activeDevice}
            onToggle={setActiveDevice}
          />
        </div>
        <div
          className="rounded-xl p-5"
          style={{ background: '#1a1814', border: '1px solid #2d2820' }}
        >
          <StudyNotes notes={poem.studyNotes} />
        </div>
      </div>
    </div>
  )
}
