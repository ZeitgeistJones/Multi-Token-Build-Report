'use client'

import { useEffect, useState } from 'react'
import ColorThemePicker from './ColorThemePicker'
import NormieToggle from './NormieToggle'
import { useIsMobile } from '@/hooks/useIsMobile'
import { MIN_TAP } from '@/lib/responsive'

const LINKS = [
  { href: '/', label: "What's New" },
  { href: '/following', label: 'Following' },
  { href: '/compare', label: 'Compare' },
  { href: '/tokens', label: 'Token Reports' },
  { href: '/how-we-score', label: 'How We Score' },
]

function DesktopNavLinks() {
  return (
    <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
      {LINKS.map(link => (
        <a key={link.href} href={link.href} style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
          {link.label}
        </a>
      ))}
      <NormieToggle />
      <ColorThemePicker />
    </div>
  )
}

function MobileNavMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  useEffect(() => {
    if (!open) return

    const scrollY = window.scrollY
    document.body.classList.add('scroll-lock')
    document.body.style.top = `-${scrollY}px`

    return () => {
      document.body.classList.remove('scroll-lock')
      document.body.style.top = ''
      window.scrollTo(0, scrollY)
    }
  }, [open])

  if (!open) return null

  return (
    <>
      <div
        role="presentation"
        className="mobile-nav-backdrop"
        onClick={onClose}
      />
      <div id="mobile-nav-menu" className="mobile-nav-panel">
        {LINKS.map(link => (
          <a key={link.href} href={link.href} className="mobile-nav-link" onClick={onClose}>
            {link.label}
          </a>
        ))}
      </div>
    </>
  )
}

export default function NavBar() {
  const isMobile = useIsMobile()
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    if (!isMobile) setMenuOpen(false)
  }, [isMobile])

  return (
    <nav
      className={isMobile ? 'site-nav site-nav-bar' : 'site-nav-bar'}
      style={{
        borderBottom: '1px solid var(--border)',
        padding: isMobile ? '0 16px' : '0 24px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        height: '52px',
        position: 'sticky',
        top: 0,
        background: 'var(--bg)',
        zIndex: 20,
      }}
    >
      <a
        href="/"
        className="site-masthead"
        style={{
          fontFamily: 'var(--font-display)',
          fontWeight: 700,
          fontSize: '16px',
          color: 'var(--text-primary)',
          letterSpacing: '-0.02em',
          textDecoration: 'none',
        }}
      >
        The Build Report
      </a>

      {isMobile ? (
        <>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <NormieToggle header />
            <ColorThemePicker header />
            <button
              type="button"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-menu"
              onClick={() => setMenuOpen(o => !o)}
              style={{
                width: MIN_TAP,
                height: MIN_TAP,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--text-secondary)',
                fontSize: '18px',
                flexShrink: 0,
                WebkitAppearance: 'none',
              }}
            >
              {menuOpen ? '✕' : '☰'}
            </button>
          </div>
          <MobileNavMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
        </>
      ) : (
        <DesktopNavLinks />
      )}
    </nav>
  )
}
