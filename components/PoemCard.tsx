import Link from 'next/link'
import type { Poem } from '@/lib/types'
import { DEVICE_COLORS } from '@/lib/deviceColors'

interface Props {
  poem: Poem
}

export function PoemCard({ poem }: Props) {
  return (
    <Link href={`/poems/${poem.slug}`} className="block poem-card">
      <article
        className="rounded-xl p-6 h-full flex flex-col gap-4"
        style={{
          background: '#1a1814',
          border: '1px solid #2d2820',
          borderTop: `2px solid ${poem.accentColor}`,
        }}
      >
        {/* Header */}
        <div>
          <div className="flex items-baseline gap-2 mb-1">
            <span
              className="text-xs font-semibold"
              style={{
                color: poem.accentColor,
                fontFamily: 'Inter, sans-serif',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
              }}
            >
              {poem.genre}
            </span>
            {poem.year && (
              <span
                className="text-xs"
                style={{ color: '#5a5248', fontFamily: 'Inter, sans-serif' }}
              >
                {poem.year}
              </span>
            )}
          </div>
          <h2
            className="font-serif text-xl font-semibold"
            style={{ color: '#f0e6d3', lineHeight: '1.3' }}
          >
            {poem.title}
          </h2>
          <p
            className="text-sm mt-1"
            style={{ color: '#7a6e62', fontFamily: 'Inter, sans-serif' }}
          >
            {poem.author}
          </p>
        </div>

        {/* Theme */}
        <p
          className="text-sm leading-relaxed flex-1"
          style={{ color: '#b8a898', fontFamily: 'Inter, sans-serif' }}
        >
          {poem.theme}
        </p>

        {/* Device chips */}
        <div className="flex flex-wrap gap-1.5">
          {poem.keyDevices.slice(0, 5).map((device) => {
            const c = DEVICE_COLORS[device]
            return (
              <span
                key={device}
                className="device-badge"
                style={{
                  color: c.text,
                  borderColor: c.border,
                  backgroundColor: c.bg,
                  fontSize: '0.6rem',
                }}
              >
                {c.label}
              </span>
            )
          })}
        </div>

        {/* CTA */}
        <div
          className="flex items-center gap-1.5 text-xs font-medium mt-1"
          style={{ color: poem.accentColor, fontFamily: 'Inter, sans-serif' }}
        >
          Study now
          <span>→</span>
        </div>
      </article>
    </Link>
  )
}
