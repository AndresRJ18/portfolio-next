'use client'

import { useRef, useState, useCallback } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import Image from 'next/image'
import { useLang } from '@/contexts/LanguageContext'
import { content, projects, type ProjectData } from '@/lib/content'

function ProjectCard({ project, onHover, onLeave }: {
  project: ProjectData
  onHover: () => void
  onLeave: () => void
}) {
  const { t } = useLang()

  return (
    <div
      className="bg-[var(--bg-card)] border border-[var(--border-color)] rounded-2xl overflow-hidden transition-all duration-300 hover:border-[var(--accent-primary)] cursor-pointer"
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
    >
      <div className="grid grid-cols-2 h-[190px] overflow-hidden rounded-[inherit] max-sm:h-[140px]">
        {/* Left: banner image */}
        <div className="flex items-center justify-center overflow-hidden">
          <Image
            src={project.previewImg}
            alt={`${project.title} preview`}
            width={400}
            height={300}
            className="w-full h-full object-cover object-top transition-transform duration-300 hover:scale-105"
            unoptimized
          />
        </div>
        {/* Right: text */}
        <div className="p-5 pl-4 flex flex-col justify-center gap-2 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <h3 className="font-display text-xl font-bold text-[var(--text-primary)]">
              {project.title}
            </h3>
            {project.hackathon && (
              <span className="hackathon-badge">
                <i className="fas fa-trophy" /> {project.hackathon}
              </span>
            )}
          </div>
          <p className="text-sm text-[var(--accent-primary)] font-semibold leading-snug line-clamp-2">
            {t(project.subtitle)}
          </p>
        </div>
      </div>

      {/* Mobile expanded info */}
      <div className="hidden max-md:flex flex-col border-t border-[var(--border-color)] p-5 gap-3">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 flex-wrap min-w-0">
            <h3 className="font-display text-lg font-bold text-[var(--text-primary)]">
              {project.title}
            </h3>
            {project.hackathon && (
              <span className="hackathon-badge">
                <i className="fas fa-trophy" /> {project.hackathon}
              </span>
            )}
          </div>
          <ProjectActionButtons project={project} />
        </div>
        <p className="text-sm text-[var(--accent-primary)] font-semibold">{t(project.subtitle)}</p>
        <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{t(project.description)}</p>
        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="text-[0.8rem] px-3.5 py-1.5 bg-[rgba(0,212,255,0.08)] border border-[var(--accent-primary)] rounded-full text-[var(--accent-primary)]"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

function ProjectActionButtons({ project }: { project: ProjectData }) {
  return (
    <div className="flex gap-2 shrink-0">
      {project.links.github && (
        <a
          href={project.links.github}
          target="_blank"
          rel="noopener noreferrer"
          title="GitHub"
          className="w-[30px] h-[30px] inline-flex items-center justify-center bg-[var(--bg-tertiary)] border border-[var(--border-color)] rounded-md text-[var(--text-muted)] text-sm no-underline transition-all duration-200 hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] hover:bg-[rgba(0,212,255,0.08)]"
        >
          <i className="fab fa-github" />
        </a>
      )}
      {project.links.gitlab && (
        <a
          href={project.links.gitlab}
          target="_blank"
          rel="noopener noreferrer"
          title="GitLab"
          className="w-[30px] h-[30px] inline-flex items-center justify-center bg-[var(--bg-tertiary)] border border-[var(--border-color)] rounded-md text-[var(--text-muted)] text-sm no-underline transition-all duration-200 hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] hover:bg-[rgba(0,212,255,0.08)]"
        >
          <i className="fab fa-gitlab" />
        </a>
      )}
      {project.links.demo && (
        <a
          href={project.links.demo}
          target="_blank"
          rel="noopener noreferrer"
          title="Live Demo"
          className="w-[30px] h-[30px] inline-flex items-center justify-center bg-[var(--bg-tertiary)] border border-[var(--border-color)] rounded-md text-[var(--text-muted)] text-sm no-underline transition-all duration-200 hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] hover:bg-[rgba(0,212,255,0.08)]"
        >
          <i className="fas fa-external-link-alt" />
        </a>
      )}
      {project.links.aws && (
        <a
          href={project.links.aws}
          target="_blank"
          rel="noopener noreferrer"
          title="AWS Post"
          className="w-[30px] h-[30px] inline-flex items-center justify-center bg-[var(--bg-tertiary)] border border-[var(--border-color)] rounded-md text-[var(--text-muted)] text-sm no-underline transition-all duration-200 hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] hover:bg-[rgba(0,212,255,0.08)]"
        >
          <i className="fab fa-aws" />
        </a>
      )}
    </div>
  )
}

function ProjectOverlay({ project, onLeave }: { project: ProjectData; onLeave: () => void }) {
  const { t } = useLang()
  const [gifLoaded, setGifLoaded] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.28, ease: 'easeOut' }}
      className="absolute inset-0 z-[100] grid grid-cols-[55%_45%] bg-[var(--bg-card)] border border-[var(--accent-primary)] rounded-2xl overflow-hidden shadow-[0_25px_80px_rgba(0,0,0,0.6),0_0_0_1px_rgba(0,212,255,0.2)]"
      onMouseLeave={onLeave}
    >
      {/* Media panel (left) */}
      <div className="relative overflow-hidden">
        <div className={`absolute inset-0 ${project.bannerClass}`} />
        <div
          className={`absolute inset-0 transition-opacity duration-500 ${
            gifLoaded ? 'opacity-100' : 'opacity-0'
          }`}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={project.gifSrc}
            alt={`${project.title} demo`}
            className="w-full h-full object-cover"
            onLoad={() => setGifLoaded(true)}
          />
        </div>
        {/* Shimmer while loading */}
        {!gifLoaded && (
          <div
            className="absolute inset-0 animate-[shimmer_1.5s_infinite] z-[1]"
            style={{
              background:
                'linear-gradient(90deg, var(--bg-tertiary) 25%, rgba(255,255,255,0.04) 50%, var(--bg-tertiary) 75%)',
              backgroundSize: '200% 100%',
            }}
          />
        )}
      </div>

      {/* Info panel (right) */}
      <div className="p-8 flex flex-col justify-center gap-3 overflow-y-auto">
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-2 flex-wrap min-w-0">
            <h3 className="text-2xl font-bold font-display text-[var(--text-primary)] m-0">
              {project.title}
            </h3>
            {project.hackathon && (
              <span className="hackathon-badge">
                <i className="fas fa-trophy" /> {project.hackathon}
              </span>
            )}
          </div>
          <ProjectActionButtons project={project} />
        </div>

        <p className="text-[0.9rem] text-[var(--accent-primary)] font-semibold m-0">
          {t(project.subtitle)}
        </p>

        <p className="text-[0.85rem] text-[var(--text-secondary)] leading-relaxed m-0">
          {t(project.description)}
        </p>

        <div className="flex flex-wrap gap-2 mt-1">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="text-[0.8rem] px-3.5 py-1.5 bg-[rgba(0,212,255,0.08)] border border-[var(--accent-primary)] rounded-full text-[var(--accent-primary)]"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  )
}

export default function Projects() {
  const { t } = useLang()
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })
  const [hoveredProject, setHoveredProject] = useState<ProjectData | null>(null)
  const hideTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const handleHover = useCallback((project: ProjectData) => {
    if (hideTimerRef.current) clearTimeout(hideTimerRef.current)
    setHoveredProject(project)
  }, [])

  const handleLeave = useCallback(() => {
    hideTimerRef.current = setTimeout(() => {
      setHoveredProject(null)
    }, 120)
  }, [])

  const handleOverlayEnter = useCallback(() => {
    if (hideTimerRef.current) clearTimeout(hideTimerRef.current)
  }, [])

  return (
    <section id="projects" className="py-24 relative z-[1] bg-[var(--bg-secondary)]">
      <div className="max-w-[1200px] mx-auto px-6" ref={ref}>
        {/* Header */}
        <div className="text-center mb-16">
          <span className="section-label">{t(content.projects.label)}</span>
          <h2 className="font-display text-[clamp(2rem,4vw,3.5rem)] font-bold section-title-gradient mb-6">
            {t(content.projects.title)}
          </h2>
        </div>

        {/* Grid */}
        <div className="relative grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1 }}
            >
              <ProjectCard
                project={project}
                onHover={() => handleHover(project)}
                onLeave={handleLeave}
              />
            </motion.div>
          ))}

          {/* Desktop overlay */}
          <AnimatePresence>
            {hoveredProject && (
              <div
                className="hidden md:block"
                onMouseEnter={handleOverlayEnter}
                onMouseLeave={handleLeave}
              >
                <ProjectOverlay
                  key={hoveredProject.id}
                  project={hoveredProject}
                  onLeave={handleLeave}
                />
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
