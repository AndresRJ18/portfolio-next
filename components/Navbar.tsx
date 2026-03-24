'use client'

import { useState, useEffect, useCallback } from 'react'
import { useTheme } from 'next-themes'
import { useLang } from '@/contexts/LanguageContext'
import { content } from '@/lib/content'

const navItems = [
  { href: 'home', label: content.nav.home },
  { href: 'about', label: content.nav.about },
  { href: 'skills', label: content.nav.skills },
  { href: 'projects', label: content.nav.projects },
  { href: 'contact', label: content.nav.contact },
]

export default function Navbar() {
  const { lang, setLang, t } = useLang()
  const { theme, setTheme } = useTheme()
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const [mobileOpen, setMobileOpen] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)

      const sections = document.querySelectorAll('section[id]')
      const scrollPos = window.scrollY + 200
      sections.forEach((section) => {
        const el = section as HTMLElement
        const top = el.offsetTop
        const height = el.offsetHeight
        const id = el.getAttribute('id')
        if (id && scrollPos >= top && scrollPos < top + height) {
          setActiveSection(id)
        }
      })
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollTo = useCallback((id: string) => {
    const el = document.getElementById(id)
    if (el) {
      const offset = el.offsetTop - 80
      window.scrollTo({ top: offset, behavior: 'smooth' })
    }
    setMobileOpen(false)
  }, [])

  // Close mobile menu on outside click
  useEffect(() => {
    if (!mobileOpen) return
    const handler = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      if (!target.closest('.nav-menu-mobile') && !target.closest('.mobile-toggle-btn')) {
        setMobileOpen(false)
      }
    }
    document.addEventListener('click', handler)
    return () => document.removeEventListener('click', handler)
  }, [mobileOpen])

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-[1000] backdrop-blur-[12px] border-b transition-all duration-300 ${
        scrolled ? 'shadow-[0_4px_20px_rgba(0,0,0,0.1)]' : ''
      }`}
      style={{
        background:
          mounted && theme === 'light'
            ? 'rgba(248, 245, 242, 0.9)'
            : 'rgba(10, 14, 23, 0.8)',
        borderColor: 'var(--border-color)',
      }}
    >
      <div className="max-w-[1200px] mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <div
          className="font-display text-2xl font-bold flex items-center gap-1 cursor-pointer z-[2]"
          onClick={() => scrollTo('home')}
        >
          <span className="text-[var(--accent-primary)]">&lt;</span>
          <span className="text-[var(--text-primary)]">AR</span>
          <span className="text-[var(--accent-primary)]">/&gt;</span>
        </div>

        {/* Desktop Nav */}
        <ul className="hidden md:flex list-none gap-8 z-[2]">
          {navItems.map((item) => (
            <li key={item.href}>
              <button
                onClick={() => scrollTo(item.href)}
                className={`font-body text-[0.95rem] font-medium py-2 relative transition-colors duration-200 bg-transparent border-none cursor-pointer ${
                  activeSection === item.href
                    ? 'text-[var(--text-primary)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {t(item.label)}
                <span
                  className={`absolute bottom-0 left-0 h-[2px] bg-[var(--accent-primary)] transition-all duration-300 ${
                    activeSection === item.href ? 'w-full' : 'w-0'
                  }`}
                />
              </button>
            </li>
          ))}
        </ul>

        {/* Controls */}
        <div className="flex items-center gap-4 z-[2]">
          {/* Language Toggle */}
          <button
            className="flex items-center gap-2 bg-transparent border border-[var(--border-color)] rounded-lg px-3 py-2 font-display text-sm cursor-pointer transition-all duration-200 hover:border-[var(--accent-primary)]"
            onClick={() => setLang(lang === 'es' ? 'en' : 'es')}
            aria-label="Change language"
          >
            <span
              className={`transition-colors duration-200 cursor-pointer ${
                lang === 'es'
                  ? 'text-[var(--accent-primary)] font-semibold'
                  : 'text-[var(--text-muted)]'
              }`}
            >
              ES
            </span>
            <span className="text-[var(--border-color)]">|</span>
            <span
              className={`transition-colors duration-200 cursor-pointer ${
                lang === 'en'
                  ? 'text-[var(--accent-primary)] font-semibold'
                  : 'text-[var(--text-muted)]'
              }`}
            >
              EN
            </span>
          </button>

          {/* Theme Toggle */}
          <button
            className="flex items-center justify-center w-10 h-10 bg-transparent border border-[var(--border-color)] rounded-lg cursor-pointer transition-all duration-200 hover:border-[var(--accent-primary)] hover:bg-[rgba(0,212,255,0.1)]"
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            aria-label="Toggle theme"
          >
            {mounted && theme === 'light' ? (
              <svg
                className="w-5 h-5 text-[var(--text-secondary)]"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
              </svg>
            ) : (
              <svg
                className="w-5 h-5 text-[var(--text-secondary)]"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <circle cx="12" cy="12" r="5" />
                <line x1="12" y1="1" x2="12" y2="3" />
                <line x1="12" y1="21" x2="12" y2="23" />
                <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
                <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
                <line x1="1" y1="12" x2="3" y2="12" />
                <line x1="21" y1="12" x2="23" y2="12" />
                <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
                <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
              </svg>
            )}
          </button>

          {/* Mobile Hamburger */}
          <button
            className="mobile-toggle-btn flex md:hidden flex-col gap-[5px] bg-transparent border-none cursor-pointer p-2"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            <span
              className={`block w-6 h-[2px] bg-[var(--text-primary)] transition-all duration-300 ${
                mobileOpen ? 'translate-y-[7px] rotate-45' : ''
              }`}
            />
            <span
              className={`block w-6 h-[2px] bg-[var(--text-primary)] transition-all duration-300 ${
                mobileOpen ? 'opacity-0' : ''
              }`}
            />
            <span
              className={`block w-6 h-[2px] bg-[var(--text-primary)] transition-all duration-300 ${
                mobileOpen ? '-translate-y-[7px] -rotate-45' : ''
              }`}
            />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`nav-menu-mobile md:hidden fixed top-[70px] left-0 right-0 bg-[var(--bg-secondary)] flex flex-col p-8 border-t border-[var(--border-color)] shadow-[0_8px_24px_rgba(0,0,0,0.2)] z-[999] transition-transform duration-300 ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {navItems.map((item) => (
          <button
            key={item.href}
            onClick={() => scrollTo(item.href)}
            className={`text-left font-body text-base font-medium py-3 bg-transparent border-none cursor-pointer transition-colors duration-200 ${
              activeSection === item.href
                ? 'text-[var(--accent-primary)]'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            {t(item.label)}
          </button>
        ))}
      </div>
    </nav>
  )
}
