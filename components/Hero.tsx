'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { useLang } from '@/contexts/LanguageContext'
import { content } from '@/lib/content'

const fadeUp = {
  hidden: { opacity: 0, y: 40, filter: 'blur(8px)' },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { delay: i * 0.18, duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] as const },
  }),
}

export default function Hero() {
  const { t } = useLang()

  return (
    <section id="home" className="min-h-screen flex items-center pt-20 relative z-[1]">
      {/* Radial gradient decorations */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 20% 30%, rgba(0, 212, 255, 0.08) 0%, transparent 50%), radial-gradient(circle at 80% 70%, rgba(14, 165, 233, 0.06) 0%, transparent 50%)',
        }}
      />

      <div className="max-w-[1200px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center w-full">
        {/* Content */}
        <div className="flex flex-col items-center lg:items-start text-center lg:text-left">
          <motion.div
            custom={0}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="inline-flex items-center gap-2 text-sm text-[var(--accent-primary)] bg-[rgba(0,212,255,0.1)] px-4 py-2 rounded-[20px] border border-[var(--border-accent)] mb-6"
          >
            <span className="w-2 h-2 bg-[var(--accent-primary)] rounded-full animate-[pulse_2s_infinite]" />
            <span>{t(content.hero.badge)}</span>
          </motion.div>

          <motion.h1
            custom={1}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="font-display font-bold mb-6"
          >
            <span className="block text-[clamp(1.25rem,3vw,1.75rem)] font-normal text-[var(--text-secondary)] mb-2">
              {t(content.hero.greeting)}
            </span>
            <span className="block text-[clamp(2.5rem,6vw,4.5rem)] section-title-gradient">
              {content.hero.name}
            </span>
          </motion.h1>

          <motion.h2
            custom={2}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="font-display text-[clamp(1.25rem,2.5vw,1.75rem)] font-medium mb-6 leading-relaxed"
          >
            <span className="block text-[var(--text-secondary)]">{t(content.hero.role)}</span>
            <span className="block text-[var(--accent-primary)]">{t(content.hero.focus)}</span>
          </motion.h2>

          <motion.p
            custom={3}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="text-lg text-[var(--text-muted)] mb-12 max-w-[600px]"
          >
            {t(content.hero.description)}
          </motion.p>

          <motion.div
            custom={4}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="flex gap-4 flex-wrap justify-center lg:justify-start"
          >
            <a
              href="https://github.com/AndresRJ18"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-7 py-3.5 font-body text-[0.95rem] font-semibold rounded-xl bg-[var(--accent-primary)] text-[var(--bg-primary)] shadow-[0_4px_20px_rgba(0,212,255,0.3)] hover:-translate-y-0.5 hover:shadow-[0_8px_30px_rgba(0,212,255,0.4)] transition-all duration-300 no-underline"
            >
              <i className="fab fa-github text-lg" />
              <span>GitHub</span>
            </a>
            <a
              href="https://www.linkedin.com/in/andres-rodas-802309272"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-7 py-3.5 font-body text-[0.95rem] font-semibold rounded-xl bg-transparent text-[var(--text-primary)] border-2 border-[var(--border-color)] hover:border-[var(--accent-primary)] hover:bg-[rgba(0,212,255,0.05)] hover:-translate-y-0.5 transition-all duration-300 no-underline"
            >
              <i className="fab fa-linkedin text-lg" />
              <span>LinkedIn</span>
            </a>
            <a
              href="/CV_Andres_Rodas_upch.pdf"
              target="_blank"
              className="inline-flex items-center gap-2 px-7 py-3.5 font-body text-[0.95rem] font-semibold rounded-xl bg-transparent text-[var(--text-primary)] border-2 border-[var(--border-color)] hover:border-[var(--accent-primary)] hover:bg-[rgba(0,212,255,0.05)] hover:-translate-y-0.5 transition-all duration-300 no-underline"
            >
              <i className="fas fa-file-pdf text-lg" />
              <span>{t(content.hero.downloadCV)}</span>
            </a>
          </motion.div>
        </div>

        {/* Visual */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="relative flex justify-center items-center order-first lg:order-last"
        >
          {/* Profile container */}
          <div className="relative w-[400px] h-[400px] flex justify-center items-center max-sm:w-[260px] max-sm:h-[260px]">
            {/* Glow */}
            <div
              className="absolute w-full h-full rounded-full animate-[breathe_4s_ease-in-out_infinite]"
              style={{ background: 'radial-gradient(circle, var(--accent-glow) 0%, transparent 70%)' }}
            />
            {/* Image */}
            <Image
              src="/assets/img/yo.png"
              alt="Andres Rodas"
              width={320}
              height={320}
              className="rounded-full object-cover border-4 border-[var(--border-accent)] shadow-[0_20px_60px_rgba(0,212,255,0.2)] relative z-[2] max-sm:w-[210px] max-sm:h-[210px]"
              priority
            />
            {/* Ring */}
            <div className="absolute w-[360px] h-[360px] border-2 border-[var(--accent-primary)] rounded-full animate-[rotate_20s_linear_infinite] opacity-30 max-sm:w-[245px] max-sm:h-[245px]">
              <span className="absolute -top-1 left-1/2 w-2 h-2 bg-[var(--accent-primary)] rounded-full shadow-[0_0_10px_var(--accent-primary)]" />
            </div>
          </div>

          {/* Floating tech icons */}
          <div className="absolute w-full h-full max-sm:hidden">
            <div
              className="absolute top-[10%] left-[10%] w-[60px] h-[60px] bg-[var(--bg-card)] border border-[var(--border-color)] rounded-xl flex items-center justify-center shadow-[0_8px_24px_rgba(0,0,0,0.1)] animate-[float_6s_ease-in-out_infinite]"
              style={{ animationDelay: '0s' }}
            >
              <i className="fab fa-aws text-[28px] text-[var(--accent-primary)]" />
            </div>
            <div
              className="absolute top-[60%] right-[10%] w-[60px] h-[60px] bg-[var(--bg-card)] border border-[var(--border-color)] rounded-xl flex items-center justify-center shadow-[0_8px_24px_rgba(0,0,0,0.1)] animate-[float_6s_ease-in-out_infinite]"
              style={{ animationDelay: '2s' }}
            >
              <i className="fas fa-brain text-[28px] text-[var(--accent-primary)]" />
            </div>
            <div
              className="absolute bottom-[10%] left-[20%] w-[60px] h-[60px] bg-[var(--bg-card)] border border-[var(--border-color)] rounded-xl flex items-center justify-center shadow-[0_8px_24px_rgba(0,0,0,0.1)] animate-[float_6s_ease-in-out_infinite]"
              style={{ animationDelay: '4s' }}
            >
              <i className="fas fa-cloud text-[28px] text-[var(--accent-primary)]" />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
