'use client'

import { createContext, useContext, useState, useEffect, useCallback, type ReactNode } from 'react'
import type { Lang, Bilingual } from '@/lib/content'

interface LanguageContextType {
  lang: Lang
  setLang: (lang: Lang) => void
  t: (bilingual: Bilingual) => string
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>('es')
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    const saved = localStorage.getItem('language') as Lang | null
    if (saved === 'es' || saved === 'en') {
      setLangState(saved)
    }
    setMounted(true)
  }, [])

  const setLang = useCallback((newLang: Lang) => {
    setLangState(newLang)
    localStorage.setItem('language', newLang)
    document.documentElement.lang = newLang
  }, [])

  const t = useCallback(
    (bilingual: Bilingual) => bilingual[lang],
    [lang]
  )

  // Avoid hydration mismatch: render Spanish by default on server, then switch on client
  const value: LanguageContextType = {
    lang: mounted ? lang : 'es',
    setLang,
    t,
  }

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLang() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLang must be used within LanguageProvider')
  return ctx
}
