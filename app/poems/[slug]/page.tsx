import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { Navigation } from '@/components/Navigation'
import { PoemViewer } from '@/components/PoemViewer'
import { poems } from '@/data/poems'

interface Props {
  params: { slug: string }
}

export async function generateStaticParams() {
  return poems.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const poem = poems.find((p) => p.slug === params.slug)
  if (!poem) return {}
  return {
    title: `${poem.title} — ${poem.author} | Poetry Study Guide`,
    description: `Annotated analysis of "${poem.title}" by ${poem.author}. Explore literary devices, stanza analysis, and study notes.`,
  }
}

export default function PoemPage({ params }: Props) {
  const poem = poems.find((p) => p.slug === params.slug)
  if (!poem) notFound()

  return (
    <>
      <Navigation />
      <main>
        <PoemViewer poem={poem} />
      </main>
    </>
  )
}
