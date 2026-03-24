'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { useLang } from '@/contexts/LanguageContext'
import { content } from '@/lib/content'

export default function Contact() {
  const { t } = useLang()
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  const contactMethods = [
    {
      href: 'https://mail.google.com/mail/?view=cm&fs=1&to=me@andresrodas.cloud',
      icon: 'fas fa-envelope',
      label: t(content.contact.emailLabel),
      value: 'me@andresrodas.cloud',
    },
    {
      href: 'https://www.linkedin.com/in/andres-rodas-802309272',
      icon: 'fab fa-linkedin',
      label: 'LinkedIn',
      value: 'andres-rodas-802309272',
    },
    {
      href: 'https://github.com/AndresRJ18',
      icon: 'fab fa-github',
      label: 'GitHub',
      value: 'AndresRJ18',
    },
  ]

  return (
    <section id="contact" className="py-24 relative z-[1]">
      <div className="max-w-[1200px] mx-auto px-6" ref={ref}>
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        >
          <span className="section-label">{t(content.contact.label)}</span>
          <h2 className="font-display text-[clamp(2rem,4vw,3.5rem)] font-bold section-title-gradient mb-6">
            {t(content.contact.title)}
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-[1.5fr_1fr] gap-16 items-center">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="text-xl text-[var(--text-secondary)] mb-12 leading-relaxed"
            >
              {t(content.contact.text)}
            </motion.p>

            <div className="flex flex-col gap-6">
              {contactMethods.map((method, i) => (
                <motion.a
                  key={method.label}
                  href={method.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.1 * (i + 1) }}
                  className="flex items-center gap-6 p-6 bg-[var(--bg-card)] border border-[var(--border-color)] rounded-xl no-underline transition-all duration-300 hover:border-[var(--accent-primary)] hover:translate-x-2 hover:shadow-[0_8px_24px_rgba(0,212,255,0.15)]"
                >
                  <div className="w-[50px] h-[50px] bg-[rgba(0,212,255,0.1)] rounded-xl flex items-center justify-center shrink-0">
                    <i className={`${method.icon} text-2xl text-[var(--accent-primary)]`} />
                  </div>
                  <div className="flex flex-col gap-1">
                    <span className="text-sm text-[var(--text-muted)] uppercase tracking-wider">
                      {method.label}
                    </span>
                    <span className="text-base text-[var(--text-primary)] font-medium break-all">
                      {method.value}
                    </span>
                  </div>
                </motion.a>
              ))}
            </div>
          </div>

          {/* Cloud decoration */}
          <div className="hidden lg:flex justify-center items-center">
            <div className="w-[300px] h-[300px] text-[var(--accent-primary)] opacity-20 animate-[float_8s_ease-in-out_infinite]">
              <svg viewBox="0 0 200 180" xmlns="http://www.w3.org/2000/svg" fill="currentColor" className="w-full h-full">
                <path d="M158,100 H48 C30,100,15,85,15,67 C15,50,28,36,45,34.5 C43.8,31.5,43,28.3,43,25 C43,11.2,54.2,0,68,0 C69.2,0,70.4,0.1,71.6,0.3 C77.8,-10,89.4,-17,103,-15 C119,-13,131,0,132,16 C135.5,14.7,139.4,14,143.5,14 C160,14,173.5,27.5,173.5,44 C173.5,47,173,49.8,172,52.4 C185,56,195,68,195,82 C195,92.8,183,100,158,100 Z" />
                <line x1="68" y1="100" x2="68" y2="122" stroke="currentColor" strokeWidth="2.5" opacity="0.5" />
                <line x1="105" y1="100" x2="105" y2="130" stroke="currentColor" strokeWidth="2.5" opacity="0.5" />
                <line x1="142" y1="100" x2="142" y2="122" stroke="currentColor" strokeWidth="2.5" opacity="0.5" />
                <circle cx="68" cy="128" r="6" opacity="0.5" />
                <circle cx="105" cy="136" r="6" opacity="0.5" />
                <circle cx="142" cy="128" r="6" opacity="0.5" />
                <line x1="68" y1="128" x2="105" y2="136" stroke="currentColor" strokeWidth="1" opacity="0.2" />
                <line x1="105" y1="136" x2="142" y2="128" stroke="currentColor" strokeWidth="1" opacity="0.2" />
              </svg>
            </div>
          </div>
        </div>
      </div>

    </section>
  )
}
