'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

export function Navigation() {
  const pathname = usePathname()
  const isHome = pathname === '/'

  return (
    <header
      style={{ background: 'rgba(15,14,12,0.92)', borderBottom: '1px solid #2d2820' }}
      className="sticky top-0 z-40 backdrop-blur-md"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
        <Link
          href="/"
          className="font-serif font-medium text-base"
          style={{ color: '#c9a84c' }}
        >
          Poetry Study Guide
        </Link>

        <nav className="flex items-center gap-1">
          {[
            { href: '/poems/ode-to-autumn', label: 'Keats' },
            { href: '/poems/ode-to-my-socks', label: 'Neruda' },
            { href: '/poems/ode-to-a-superhero', label: 'Weird Al' },
          ].map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className="px-3 py-1.5 rounded text-xs font-medium transition-all duration-150"
              style={{
                color: pathname === href ? '#c9a84c' : '#b8a898',
                background: pathname === href ? 'rgba(201,168,76,0.1)' : 'transparent',
                fontFamily: 'Inter, sans-serif',
                letterSpacing: '0.04em',
              }}
            >
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  )
}
