'use client'

import { useCallback } from 'react'
import { useLang } from '@/contexts/LanguageContext'
import { content } from '@/lib/content'

const navItems = [
  { href: 'home', label: content.nav.home },
  { href: 'about', label: content.nav.about },
  { href: 'skills', label: content.nav.skills },
  { href: 'projects', label: content.nav.projects },
  { href: 'contact', label: content.nav.contact },
]

export default function Footer() {
  const { t } = useLang()

  const scrollTo = useCallback((id: string) => {
    const el = document.getElementById(id)
    if (el) {
      const offset = el.offsetTop - 80
      window.scrollTo({ top: offset, behavior: 'smooth' })
    }
  }, [])

  return (
    <footer className="py-16 pb-8 bg-[var(--bg-card)] border-t border-[var(--border-color)] relative z-[1]">
      <div className="max-w-[1200px] mx-auto px-6">
        {/* Top section */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_2fr_1fr] gap-12 items-start mb-12 text-center lg:text-left">
          {/* Brand */}
          <div className="flex flex-col gap-4 items-center lg:items-start">
            <div className="font-display text-2xl font-bold flex items-center gap-1">
              <span className="text-[var(--accent-primary)]">&lt;</span>
              <span className="text-[var(--text-primary)]">AR</span>
              <span className="text-[var(--accent-primary)]">/&gt;</span>
            </div>
            <p className="text-sm text-[var(--text-muted)] m-0">
              {t(content.footer.tagline)}
            </p>
          </div>

          {/* Links */}
          <div className="flex justify-center gap-8 flex-wrap">
            {navItems.map((item) => (
              <button
                key={item.href}
                onClick={() => scrollTo(item.href)}
                className="text-[0.95rem] text-[var(--text-secondary)] bg-transparent border-none cursor-pointer transition-colors duration-200 hover:text-[var(--accent-primary)]"
              >
                {t(item.label)}
              </button>
            ))}
          </div>

          {/* Social */}
          <div className="flex justify-center lg:justify-end gap-4">
            <a
              href="https://github.com/AndresRJ18"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="w-10 h-10 flex items-center justify-center bg-[var(--bg-tertiary)] border border-[var(--border-color)] rounded-full text-[var(--text-secondary)] no-underline transition-all duration-300 hover:border-[var(--accent-primary)] hover:bg-[rgba(0,212,255,0.1)] hover:text-[var(--accent-primary)] hover:-translate-y-1"
            >
              <i className="fab fa-github text-xl" />
            </a>
            <a
              href="https://www.linkedin.com/in/andres-rodas-802309272"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="w-10 h-10 flex items-center justify-center bg-[var(--bg-tertiary)] border border-[var(--border-color)] rounded-full text-[var(--text-secondary)] no-underline transition-all duration-300 hover:border-[var(--accent-primary)] hover:bg-[rgba(0,212,255,0.1)] hover:text-[var(--accent-primary)] hover:-translate-y-1"
            >
              <i className="fab fa-linkedin text-xl" />
            </a>
          </div>
        </div>

        {/* Bottom */}
        <div className="flex justify-between items-center pt-8 border-t border-[var(--border-color)] text-sm text-[var(--text-muted)] flex-wrap gap-4">
          <p className="m-0">
            &copy; {new Date().getFullYear()} Andres Rodas.{' '}
            <span>{t(content.footer.rights)}</span>
          </p>
          <p className="m-0 flex items-center gap-2">
            <i className="fas fa-server text-[var(--accent-primary)]" />
            <span>{t(content.footer.hosted)}</span>
          </p>
        </div>
      </div>
    </footer>
  )
}
