
import type { ReactElement } from 'react'
import { motion } from 'framer-motion'
import { Image as ImageIcon, Play } from 'lucide-react'

import { featuredProjects } from '../../data/projects'
import ProjectCard from '../ui/ProjectCard'

const ease = [0.22, 1, 0.36, 1] as const

const imageProjects = featuredProjects.filter(
  (project) => !project.videoUrl,
)

const videoProjects = featuredProjects.filter(
  (project) => Boolean(project.videoUrl),
)

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
}

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 24,
    filter: 'blur(5px)',
  },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: {
      duration: 0.7,
      ease,
    },
  },
}

interface ProjectGalleryProps {
  title: string
  projects: typeof featuredProjects
  type: 'image' | 'video'
}

function ProjectGallery({
  title,
  projects,
  type,
}: ProjectGalleryProps): ReactElement {
  const isVideo = type === 'video'

  return (
    <div className={isVideo ? 'mt-24 sm:mt-32' : ''}>
      {/* Gallery Heading */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.65, ease }}
        className={`mb-8 flex items-center justify-between border-b pb-5 sm:mb-10 ${
          isVideo
            ? 'border-[#B7FF35]/20'
            : 'border-white/10'
        }`}
      >
        <div className="flex items-center gap-4">
          <div
            className={`flex h-10 w-10 items-center justify-center border ${
              isVideo
                ? 'border-[#B7FF35]/30 bg-[#B7FF35]/[0.06] text-[#B7FF35]'
                : 'border-white/10 bg-white/[0.03] text-white/60'
            }`}
          >
            {isVideo ? <Play size={17} /> : <ImageIcon size={17} />}
          </div>

          <div>
            <p
              className={`mb-1 text-[9px] font-semibold uppercase tracking-[0.25em] ${
                isVideo ? 'text-[#B7FF35]' : 'text-white/40'
              }`}
            >
              {isVideo ? '02 — Motion' : '01 — Stills'}
            </p>

            <h3 className="text-xl font-semibold tracking-tight text-white sm:text-2xl">
              {title}
            </h3>
          </div>
        </div>

        <span className="text-[10px] font-medium tabular-nums tracking-wider text-white/35">
          {String(projects.length).padStart(2, '0')} PROJECTS
        </span>
      </motion.div>

      {/* Project Grid */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.08 }}
        className={`grid grid-cols-1 gap-x-7 gap-y-12 sm:grid-cols-2 sm:gap-y-14 xl:grid-cols-3 xl:gap-x-8 ${
          isVideo ? 'rounded-sm border border-white/[0.06] bg-white/[0.015] p-3 sm:p-5' : ''
        }`}
      >
        {projects.map((project, index) => (
          <motion.div
            key={project.id}
            variants={cardVariants}
            className="min-w-0"
          >
            {/* Project Metadata */}
            <div className="mb-3 flex items-center justify-between">
              <span
                className={`text-[10px] font-medium uppercase tracking-[0.16em] ${
                  isVideo ? 'text-[#B7FF35]/70' : 'text-white/35'
                }`}
              >
                {String(index + 1).padStart(2, '0')}
                <span className="mx-2 text-white/20">/</span>
                {isVideo ? 'VIDEO' : 'IMAGE'}
              </span>

              <span className="text-[10px] tracking-wider text-white/35">
                {project.year}
              </span>
            </div>

            {/* Project Card */}
            <div
              className={`transition-all duration-500 ${
                isVideo
                  ? 'border border-white/[0.06] bg-[#0D0D0D] p-2 hover:border-[#B7FF35]/30'
                  : 'border border-white/[0.04] bg-white/[0.015] p-1 hover:border-white/15'
              }`}
            >
              <ProjectCard
                project={project}
                index={index}
              />
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  )
}

function Work(): ReactElement {
  return (
    <section
      id="work"
      className="relative isolate overflow-hidden border-t border-white/10 px-5 py-20 sm:px-8 sm:py-24 lg:px-12"
    >
      {/* Ambient Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-20 -z-10 h-80 w-80 rounded-full bg-[#B7FF35]/[0.035] blur-[120px]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 bottom-0 -z-10 h-96 w-96 rounded-full bg-[#B7FF35]/[0.025] blur-[140px]"
      />

      <div className="mx-auto max-w-[1440px]">
        {/* Main Heading */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.65, ease }}
          className="mb-12 flex items-end justify-between gap-4 border-b border-white/10 pb-5 sm:mb-16 sm:pb-6"
        >
          <div>
            <div className="mb-3 flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[#B7FF35]" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#B7FF35]">
                Selected Work
              </span>
            </div>

            <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Portfolio<span className="text-[#B7FF35]">.</span>
            </h2>
          </div>

          <span className="pb-1 text-[10px] font-medium uppercase tracking-[0.2em] text-white/35 sm:text-xs">
            01 / 04
          </span>
        </motion.div>

        {featuredProjects.length > 0 ? (
          <>
            <ProjectGallery
              title="thumbnail Gallery"
              projects={imageProjects}
              type="image"
            />

            <ProjectGallery
              title="Video Projects"
              projects={videoProjects}
              type="video"
            />
          </>
        ) : (
          <div className="border border-white/10 px-6 py-12 text-center">
            <p className="text-sm text-white/45">
              No projects available.
            </p>
          </div>
        )}
      </div>
    </section>
  )
}

export default Work
