'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { useLang } from '@/contexts/LanguageContext'
import { content, skills } from '@/lib/content'

export default function Skills() {
  const { t } = useLang()
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="skills" className="py-24 relative z-[1]">
      <div className="max-w-[1200px] mx-auto px-6" ref={ref}>
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        >
          <span className="section-label">{t(content.skills.label)}</span>
          <h2 className="font-display text-[clamp(2rem,4vw,3.5rem)] font-bold section-title-gradient mb-6">
            {t(content.skills.title)}
          </h2>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skills.map((skill, i) => (
            <motion.div
              key={skill.icon}
              initial={{ opacity: 0, y: 60, filter: 'blur(6px)' }}
              animate={inView ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {}}
              transition={{ duration: 0.7, delay: i * 0.12, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="group relative overflow-hidden bg-[var(--bg-card)] border border-[var(--border-color)] rounded-2xl p-8 transition-all duration-300 hover:border-[var(--border-accent)] hover:-translate-y-2 hover:shadow-[0_16px_48px_rgba(0,212,255,0.15)]"
            >
              {/* Top accent bar */}
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[var(--accent-primary)] to-[var(--accent-secondary)] scale-x-0 origin-left transition-transform duration-500 group-hover:scale-x-100" />

              {/* Icon */}
              <div className="w-[60px] h-[60px] bg-[rgba(0,212,255,0.1)] rounded-xl flex items-center justify-center mb-6">
                <i className={`fas ${skill.icon} text-[32px] text-[var(--accent-primary)]`} />
              </div>

              {/* Title */}
              <h3 className="font-display text-2xl font-bold text-[var(--text-primary)] mb-4">
                {t(skill.title)}
              </h3>

              {/* Description */}
              <p className="text-base text-[var(--text-secondary)] mb-6 leading-relaxed">
                {t(skill.description)}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-2">
                {skill.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[0.8rem] px-3.5 py-1.5 bg-[var(--bg-tertiary)] border border-[var(--border-color)] rounded-full text-[var(--text-secondary)] transition-all duration-200 hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] hover:bg-[rgba(0,212,255,0.1)]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
