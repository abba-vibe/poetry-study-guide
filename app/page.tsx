import Link from 'next/link'
import { Navigation } from '@/components/Navigation'
import { PoemCard } from '@/components/PoemCard'
import { poems } from '@/data/poems'

export default function HomePage() {
  return (
    <>
      <Navigation />

      <main>
        {/* Hero */}
        <section className="relative py-20 sm:py-28 overflow-hidden">
          {/* Background gradient */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'radial-gradient(ellipse 80% 50% at 50% -10%, rgba(201,168,76,0.08) 0%, transparent 60%)',
            }}
          />

          <div className="max-w-4xl mx-auto px-4 sm:px-6 relative text-center">
            <p
              className="text-xs font-semibold mb-4"
              style={{
                color: '#c9a84c',
                fontFamily: 'Inter, sans-serif',
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
              }}
            >
              Interactive Study Guide
            </p>

            <h1
              className="font-serif text-4xl sm:text-5xl md:text-6xl font-semibold mb-6"
              style={{ color: '#f0e6d3', lineHeight: '1.1' }}
            >
              The Art of the Ode
            </h1>

            <p
              className="text-base sm:text-lg max-w-2xl mx-auto leading-relaxed"
              style={{ color: '#7a6e62', fontFamily: 'Inter, sans-serif' }}
            >
              An annotated guide to three odes — from Romantic verse to Nobel Prize poetry to
              pop-culture parody. Hover over highlighted text to reveal literary devices and their
              effects.
            </p>

            <div
              className="flex items-center justify-center gap-6 mt-8 text-xs"
              style={{ color: '#5a5248', fontFamily: 'Inter, sans-serif' }}
            >
              <span>3 Poems</span>
              <span style={{ color: '#3d3530' }}>·</span>
              <span>20+ Literary Devices</span>
              <span style={{ color: '#3d3530' }}>·</span>
              <span>Interactive Annotations</span>
            </div>
          </div>
        </section>

        {/* Poems grid */}
        <section className="max-w-5xl mx-auto px-4 sm:px-6 pb-20">
          <div
            className="flex items-center gap-3 mb-8"
            style={{ borderBottom: '1px solid #2d2820', paddingBottom: '24px' }}
          >
            <div
              className="w-8 h-px"
              style={{ background: '#c9a84c' }}
            />
            <h2
              className="text-xs font-semibold"
              style={{
                color: '#7a6e62',
                fontFamily: 'Inter, sans-serif',
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
              }}
            >
              Choose a Poem
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {poems.map((poem) => (
              <PoemCard key={poem.id} poem={poem} />
            ))}
          </div>
        </section>

        {/* How to use */}
        <section
          className="border-t py-16"
          style={{ borderColor: '#2d2820', background: '#1a1814' }}
        >
          <div className="max-w-4xl mx-auto px-4 sm:px-6">
            <h2
              className="font-serif text-xl font-semibold mb-8 text-center"
              style={{ color: '#d4c8b8' }}
            >
              How to Use This Guide
            </h2>
            <div className="grid sm:grid-cols-3 gap-6">
              {[
                {
                  step: '01',
                  title: 'Hover Annotations',
                  desc: 'Hover over any highlighted word or phrase to see the literary device name, its definition, and its specific effect in context.',
                },
                {
                  step: '02',
                  title: 'Stanza Notes',
                  desc: 'Each stanza opens with a contextual note explaining the structure, tone shift, and key techniques used in that section.',
                },
                {
                  step: '03',
                  title: 'Study Notes',
                  desc: 'Expand the study notes sidebar for high-level analysis of themes, techniques, and the poet\'s intent — ideal for essay preparation.',
                },
              ].map(({ step, title, desc }) => (
                <div key={step} className="flex flex-col gap-3">
                  <span
                    className="font-serif text-2xl font-semibold"
                    style={{ color: '#2d2820' }}
                  >
                    {step}
                  </span>
                  <h3
                    className="text-sm font-semibold"
                    style={{ color: '#d4c8b8', fontFamily: 'Inter, sans-serif' }}
                  >
                    {title}
                  </h3>
                  <p
                    className="text-xs leading-relaxed"
                    style={{ color: '#7a6e62', fontFamily: 'Inter, sans-serif' }}
                  >
                    {desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer
          className="border-t py-8"
          style={{ borderColor: '#2d2820' }}
        >
          <p
            className="text-center text-xs"
            style={{ color: '#3d3530', fontFamily: 'Inter, sans-serif' }}
          >
            Poetry Study Guide · For educational use · Annotations by Muhammed Agjee
          </p>
        </footer>
      </main>
    </>
  )
}
