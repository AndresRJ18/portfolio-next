'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { useLang } from '@/contexts/LanguageContext'
import { content } from '@/lib/content'

export default function About() {
  const { t } = useLang()
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="about" className="py-24 relative z-[1] bg-[var(--bg-secondary)]">
      <div className="max-w-[1200px] mx-auto px-6" ref={ref}>
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        >
          <span className="section-label">{t(content.about.label)}</span>
          <h2 className="font-display text-[clamp(2rem,4vw,3.5rem)] font-bold section-title-gradient mb-6">
            {t(content.about.title)}
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-16 items-start">
          {/* Text */}
          <div className="flex flex-col gap-6">
            {[content.about.p1, content.about.p2, content.about.p3].map((p, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, y: 50, filter: 'blur(4px)' }}
                animate={inView ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {}}
                transition={{ duration: 0.7, delay: i * 0.15, ease: 'easeOut' }}
                className="text-lg text-[var(--text-secondary)] leading-relaxed"
              >
                {t(p)}
              </motion.p>
            ))}
          </div>

          {/* Stats */}
          <div className="flex flex-col gap-6 sm:flex-row lg:flex-col">
            {/* Stat card 1 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-[var(--bg-card)] border border-[var(--border-color)] rounded-xl p-8 text-center transition-all duration-300 hover:border-[var(--accent-primary)] hover:-translate-y-1 hover:shadow-[0_12px_32px_rgba(0,212,255,0.15)] sm:flex-1 lg:flex-none"
            >
              <div className="text-[2.5rem] mb-4">
                <i className="fas fa-cloud text-[var(--accent-primary)]" />
              </div>
              <div className="font-display text-[2.5rem] font-bold text-[var(--accent-primary)] mb-2">
                {content.about.stat1Value}
              </div>
              <div className="text-sm text-[var(--text-secondary)] uppercase tracking-wider">
                {t(content.about.stat1Label)}
              </div>
            </motion.div>

            {/* Stat card 2 — projects with floating icons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.35 }}
              className="relative overflow-hidden bg-[var(--bg-card)] border border-[var(--border-color)] rounded-xl p-8 text-center transition-all duration-300 hover:border-[var(--accent-primary)] hover:-translate-y-1 hover:shadow-[0_12px_32px_rgba(0,212,255,0.15)] sm:flex-1 lg:flex-none"
            >
              {/* Background floating icons */}
              <div className="absolute inset-0 grid grid-cols-3 grid-rows-2 p-[10px] gap-1 pointer-events-none">
                {['fa-shirt', 'fa-microphone', 'fa-cloud-sun', 'fa-file-alt', 'fa-headphones', 'fa-link'].map(
                  (icon) => (
                    <i
                      key={icon}
                      className={`fas ${icon} flex items-center justify-center text-2xl text-[var(--accent-primary)] opacity-10`}
                    />
                  )
                )}
              </div>
              <div className="relative z-[1] font-display text-[2.5rem] font-bold text-[var(--accent-primary)] mb-2">
                {content.about.stat2Value}
              </div>
              <div className="relative z-[1] text-sm text-[var(--text-secondary)] uppercase tracking-wider">
                {t(content.about.stat2Label)}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
