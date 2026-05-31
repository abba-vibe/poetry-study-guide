'use client'

import { useState, useRef } from 'react'
import type { PoemLine, TextSegment } from '@/lib/types'
import { DEVICE_COLORS } from '@/lib/deviceColors'

interface Props {
  line: PoemLine
}

interface TooltipState {
  segIndex: number
  rect: DOMRect | null
}

export function AnnotatedLine({ line }: Props) {
  const [tooltip, setTooltip] = useState<TooltipState | null>(null)

  if (line.isBlank) return <div className="h-4" />

  return (
    <div className="group relative flex gap-4 items-start py-0.5">
      {/* Poem text */}
      <p className="poem-line flex-1 flex flex-wrap items-baseline">
        {line.segments.map((seg, i) => {
          if (!seg.annotation) {
            return <span key={i}>{seg.text}</span>
          }
          const colors = DEVICE_COLORS[seg.annotation.device]
          const isActive = tooltip?.segIndex === i

          return (
            <span key={i} className="relative inline">
              <span
                className="device-highlight"
                style={{
                  backgroundColor: colors.bg,
                  borderBottom: `2px solid ${colors.border}`,
                  color: isActive ? colors.text : 'inherit',
                }}
                onMouseEnter={(e) => {
                  setTooltip({ segIndex: i, rect: e.currentTarget.getBoundingClientRect() })
                }}
                onMouseLeave={() => setTooltip(null)}
              >
                {seg.text}
              </span>

              {isActive && (
                <span
                  className="device-tooltip"
                  style={{
                    borderColor: colors.border,
                    borderLeftWidth: '3px',
                  }}
                >
                  <span
                    className="block text-xs font-semibold mb-1"
                    style={{
                      color: colors.text,
                      fontFamily: 'Inter, sans-serif',
                      letterSpacing: '0.06em',
                      textTransform: 'uppercase',
                    }}
                  >
                    {colors.label}
                  </span>
                  <span
                    className="block text-xs mb-2"
                    style={{ color: '#7a6e62', fontFamily: 'Inter, sans-serif' }}
                  >
                    {colors.definition}
                  </span>
                  <span
                    className="block text-xs leading-relaxed"
                    style={{ color: '#d4c8b8', fontFamily: 'Inter, sans-serif' }}
                  >
                    {seg.annotation.note}
                  </span>
                </span>
              )}
            </span>
          )
        })}
      </p>

      {/* Margin note */}
      {line.marginNote && (
        <p
          className="margin-note hidden lg:block w-52 flex-shrink-0 pt-1"
          style={{ color: '#5a5248' }}
        >
          {line.marginNote}
        </p>
      )}
    </div>
  )
}
