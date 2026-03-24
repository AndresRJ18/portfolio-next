'use client'

import { useEffect, useRef } from 'react'

interface Particle {
  x: number
  y: number
  vx: number
  vy: number
  radius: number
}

export default function ParticleCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animId: number
    const particleCount = 60
    const maxDistance = 150
    let particles: Particle[] = []
    const mouse = { x: null as number | null, y: null as number | null }

    function resize() {
      canvas!.width = window.innerWidth
      canvas!.height = window.innerHeight
    }

    function createParticles() {
      particles = []
      for (let i = 0; i < particleCount; i++) {
        particles.push({
          x: Math.random() * canvas!.width,
          y: Math.random() * canvas!.height,
          vx: (Math.random() - 0.5) * 0.5,
          vy: (Math.random() - 0.5) * 0.5,
          radius: Math.random() * 2 + 1,
        })
      }
    }

    function getTheme() {
      return document.documentElement.getAttribute('data-theme') || 'dark'
    }

    function getParticleColor() {
      return getTheme() === 'dark' ? 'rgba(0, 212, 255, 0.6)' : 'rgba(0, 119, 204, 0.6)'
    }

    function getLineColor(opacity: number) {
      return getTheme() === 'dark'
        ? `rgba(0, 212, 255, ${opacity * 0.3})`
        : `rgba(0, 119, 204, ${opacity * 0.3})`
    }

    function getAccentColor(opacity: number) {
      return getTheme() === 'dark'
        ? `rgba(0, 212, 255, ${opacity * 0.8})`
        : `rgba(0, 119, 204, ${opacity * 0.8})`
    }

    function animate() {
      ctx!.clearRect(0, 0, canvas!.width, canvas!.height)

      particles.forEach((particle, i) => {
        particle.x += particle.vx
        particle.y += particle.vy

        if (particle.x < 0 || particle.x > canvas!.width) particle.vx *= -1
        if (particle.y < 0 || particle.y > canvas!.height) particle.vy *= -1

        ctx!.beginPath()
        ctx!.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2)
        ctx!.fillStyle = getParticleColor()
        ctx!.fill()

        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[j].x - particle.x
          const dy = particles[j].y - particle.y
          const distance = Math.sqrt(dx * dx + dy * dy)

          if (distance < maxDistance) {
            const opacity = 1 - distance / maxDistance
            ctx!.beginPath()
            ctx!.strokeStyle = getLineColor(opacity)
            ctx!.lineWidth = 0.5
            ctx!.moveTo(particle.x, particle.y)
            ctx!.lineTo(particles[j].x, particles[j].y)
            ctx!.stroke()
          }
        }

        if (mouse.x !== null && mouse.y !== null) {
          const dx = mouse.x - particle.x
          const dy = mouse.y - particle.y
          const distance = Math.sqrt(dx * dx + dy * dy)

          if (distance < 150) {
            const opacity = 1 - distance / 150
            ctx!.beginPath()
            ctx!.strokeStyle = getAccentColor(opacity)
            ctx!.lineWidth = 1
            ctx!.moveTo(particle.x, particle.y)
            ctx!.lineTo(mouse.x, mouse.y)
            ctx!.stroke()
          }
        }
      })

      animId = requestAnimationFrame(animate)
    }

    resize()
    createParticles()
    animate()

    const handleResize = () => {
      resize()
      createParticles()
    }

    const handleMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX
      mouse.y = e.clientY
    }

    const handleMouseLeave = () => {
      mouse.x = null
      mouse.y = null
    }

    window.addEventListener('resize', handleResize)
    window.addEventListener('mousemove', handleMouseMove)
    window.addEventListener('mouseleave', handleMouseLeave)

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', handleResize)
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('mouseleave', handleMouseLeave)
    }
  }, [])

  return <canvas ref={canvasRef} className="particle-canvas" />
}
