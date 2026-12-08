
import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowDown, ArrowUpRight } from 'lucide-react'

import { heroSlides } from '../../data/projects'

import type { ReactElement } from 'react'

const headlineTransition = {
  duration: 0.75,
  ease: [0.22, 1, 0.36, 1] as const,
}

function Hero(): ReactElement {
  const [activeSlide, setActiveSlide] = useState(0)

  useEffect(() => {
    if (heroSlides.length <= 1) return

    const interval = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % heroSlides.length)
    }, 2500)

    return () => window.clearInterval(interval)
  }, [])

  const activeProject = heroSlides[activeSlide]

  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center overflow-hidden px-5 pb-20 pt-32 sm:px-8 lg:px-12"
    >
      {/* Ambient Background Glow */}
      <motion.div
        aria-hidden="true"
        animate={{
          x: [0, 70, -35, 0],
          y: [0, -45, 35, 0],
          scale: [1, 1.15, 0.95, 1],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="pointer-events-none absolute -right-40 top-1/4 h-[600px] w-[600px] rounded-full bg-[#B7FF35]/[0.07] blur-[150px]"
      />

      <motion.div
        aria-hidden="true"
        animate={{
          x: [0, -35, 25, 0],
          y: [0, 35, -20, 0],
          opacity: [0.2, 0.4, 0.25, 0.2],
        }}
        transition={{
          duration: 22,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="pointer-events-none absolute -left-64 bottom-0 h-[500px] w-[500px] rounded-full bg-[#B7FF35]/[0.06] blur-[160px]"
      />

      <div className="relative mx-auto grid w-full max-w-[1440px] items-center gap-16 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12">
        {/* Hero Content */}
        <div className="relative z-10">
          {/* Availability Label */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="mb-9 flex items-center gap-3"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#B7FF35] opacity-40" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#B7FF35]" />
            </span>

            <span className="text-[10px] font-semibold uppercase tracking-[0.28em] text-white/55 sm:text-xs">
              Independent Video Editor
            </span>
          </motion.div>

          {/* Main Headline */}
          <h1 className="text-[clamp(3.8rem,8.5vw,8.5rem)] font-black leading-[0.86] tracking-[-0.075em]">
            <motion.span
              initial={{ opacity: 0, y: 45, filter: 'blur(8px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ ...headlineTransition, delay: 0.25 }}
              className="block"
            >
              HI
            </motion.span>

            <motion.span
              initial={{ opacity: 0, y: 45, filter: 'blur(8px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ ...headlineTransition, delay: 0.4 }}
              className="block"
            >
              I AM
            </motion.span>

            <motion.span
              initial={{ opacity: 0, y: 55, filter: 'blur(12px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ ...headlineTransition, delay: 0.6 }}
              className="relative block text-[#B7FF35]"
            >
              FFTSPUAMA
            </motion.span>
          </h1>

          {/* Animated Accent Line */}
          <motion.div
            initial={{ width: 0, opacity: 0 }}
            animate={{ width: 'min(220px, 55%)', opacity: 1 }}
            transition={{
              duration: 0.9,
              delay: 1.1,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mt-6 h-[3px] rounded-full bg-[#B7FF35] shadow-[0_0_18px_rgba(183,255,53,0.5)]"
          />

          {/* Introduction */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 1.15 }}
            className="mt-8 max-w-md text-sm leading-[1.9] text-white/50 sm:text-base"
          >
            I turn raw footage into compelling visual experiences.
            Every frame has a purpose. Every cut tells a story.
          </motion.p>

          {/* Call To Action */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 1.3 }}
            className="mt-10 flex flex-wrap items-center gap-6"
          >
            <a
              href="#work"
              className="group flex items-center gap-4 rounded-full bg-[#B7FF35] px-7 py-4 text-xs font-bold uppercase tracking-wider text-black transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-[0_8px_35px_rgba(183,255,53,0.2)]"
            >
              Explore my work

              <ArrowUpRight
                size={17}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </a>
          </motion.div>
        </div>

        {/* Project Thumbnail Slideshow */}
        <motion.div
          initial={{ opacity: 0, scale: 0.88, x: 45, filter: 'blur(10px)' }}
          animate={{ opacity: 1, scale: 1, x: 0, filter: 'blur(0px)' }}
          transition={{
            duration: 1.1,
            delay: 0.45,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="relative mx-auto w-full max-w-[560px] lg:ml-auto"
        >
          {/* Hover Glow */}
          <div className="pointer-events-none absolute -inset-3 rounded-lg bg-[#B7FF35]/0 opacity-0 blur-2xl transition-all duration-700 group-hover:bg-[#B7FF35]/10" />

          <div className="group relative aspect-[16/10] overflow-hidden rounded-sm border border-white/10 bg-[#141414] transition-all duration-500 hover:border-[#B7FF35]/40 hover:shadow-[0_0_45px_rgba(183,255,53,0.09)]">
            {/* Slideshow Image */}
            <AnimatePresence mode="wait">
              {activeProject && (
                <motion.img
                  key={activeProject.id}
                  src={activeProject.thumbnail}
                  alt={`${activeProject.title} project preview`}
                  initial={{ opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{
                    duration: 0.45,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="absolute inset-0 h-full w-full object-contain p-3 transition-transform duration-700 group-hover:scale-[1.025] sm:p-5"
                />
              )}
            </AnimatePresence>

            {/* Image Overlay */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/95 via-black/10 to-black/30" />

            {/* Top Label */}
            <div className="absolute left-6 top-5 z-10 flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[#B7FF35]" />
              <span className="text-[9px] font-semibold uppercase tracking-[0.3em] text-white/80">
                Selected Work
              </span>
            </div>

            {/* Project Number */}
            <div className="absolute right-6 top-5 z-10 text-[10px] font-medium tracking-[0.2em] text-white/70">
              {String(activeSlide + 1).padStart(2, '0')} /{' '}
              {String(heroSlides.length).padStart(2, '0')}
            </div>

            {/* Project Information */}
            {activeProject && (
              <div className="absolute inset-x-0 bottom-0 z-10 p-5 sm:p-7">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeProject.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.4 }}
                  >
                    <p className="text-[9px] font-semibold uppercase tracking-[0.3em] text-[#B7FF35]">
                      {activeProject.category}
                    </p>

                    <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                      {activeProject.title}
                    </h2>

                    <p className="mt-1 text-[10px] text-white/50">
                      {activeProject.videoUrl
                        ? 'Video Project'
                        : 'Featured Project'}
                    </p>
                  </motion.div>
                </AnimatePresence>

                {/* Slideshow Navigation */}
                <div className="mt-5 flex items-center justify-between border-t border-white/20 pt-4">
                  <div className="flex items-center gap-2">
                    {heroSlides.map((project, index) => (
                      <button
                        key={project.id}
                        type="button"
                        onClick={() => setActiveSlide(index)}
                        aria-label={`Show project ${index + 1}: ${project.title}`}
                        aria-current={
                          activeSlide === index ? 'true' : undefined
                        }
                        className={`h-1 rounded-full transition-all duration-300 ${
                          activeSlide === index
                            ? 'w-8 bg-[#B7FF35]'
                            : 'w-3 bg-white/40 hover:bg-white/80'
                        }`}
                      />
                    ))}
                  </div>

                  <a
                    href="#work"
                    aria-label="Explore selected work"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/40 text-white transition-all duration-300 hover:border-[#B7FF35] hover:bg-[#B7FF35] hover:text-black"
                  >
                    <ArrowUpRight size={17} />
                  </a>
                </div>
              </div>
            )}
          </div>

          {/* Floating Side Label */}
          <div className="absolute -right-3 top-1/2 hidden -translate-y-1/2 rotate-90 sm:block">
            <span className="text-[9px] uppercase tracking-[0.4em] text-white/25">
              EDIT / CREATE / REPEAT
            </span>
          </div>

          <span className="absolute -bottom-8 left-0 text-[9px] uppercase tracking-[0.3em] text-white/30">
            01 — Creative Portfolio
          </span>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.a
        href="#work"
        animate={{ y: [0, 7, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 items-center gap-3 text-[9px] uppercase tracking-[0.3em] text-white/35 transition-colors hover:text-[#B7FF35] sm:flex"
      >
        Scroll to explore
        <ArrowDown size={13} />
      </motion.a>
    </section>
  )
}

export default Hero
