import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Poetry Study Guide — Annotated Literary Analysis',
  description:
    'Interactive annotated study guide for Ode To Autumn (Keats), Ode to My Socks (Neruda), and Ode to a Superhero (Weird Al). Explore literary devices, stanza analysis, and study notes.',
  keywords: ['poetry', 'literary devices', 'Keats', 'Neruda', 'Weird Al', 'Ode to Autumn', 'study guide', 'GCSE', 'English Literature'],
  openGraph: {
    title: 'Poetry Study Guide',
    description: 'Interactive annotated analysis of three odes — Keats, Neruda, Weird Al.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&family=Inter:wght@300;400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen antialiased" style={{ background: '#0f0e0c' }}>
        {children}
      </body>
    </html>
  )
}
