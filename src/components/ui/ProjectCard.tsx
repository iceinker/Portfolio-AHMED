
import type { ReactElement } from 'react'
import { motion } from 'framer-motion'

import type { Project } from '../../types/project'

interface ProjectCardProps {
  project: Project
  index: number
}

function ProjectCard({ project, index }: ProjectCardProps): ReactElement {
  const isVideo = Boolean(project.videoUrl)

  return (
    <motion.article
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.7,
        delay: (index % 3) * 0.1,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group min-w-0"
    >
      <div className="relative aspect-[16/10] overflow-hidden border border-white/10 bg-[#111111]">
        {isVideo ? (
          <video
            controls
            playsInline
            preload="metadata"
            poster={project.thumbnail || undefined}
            className="absolute inset-0 h-full w-full bg-black object-cover"
          >
            <source src={project.videoUrl} type="video/mp4" />
            Your browser does not support HTML video.
          </video>
        ) : project.thumbnail ? (
          <img
            src={project.thumbnail}
            alt={`${project.title} project preview`}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        ) : (
          <div
            className="absolute inset-0"
            style={{
              background: `radial-gradient(ellipse at 70% 35%, ${project.accent}35, transparent 55%), linear-gradient(145deg, #252525 0%, #111111 60%, #080808 100%)`,
            }}
          />
        )}
      </div>

      <div className="mt-5 flex items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/35">
            {project.category}
          </p>

          <h3 className="text-xl font-bold tracking-tight text-white transition-colors duration-300 group-hover:text-[#B7FF35] sm:text-2xl">
            {project.title}
          </h3>

          <p className="mt-3 max-w-md text-sm leading-relaxed text-white/40">
            {project.description}
          </p>
        </div>

        <span className="shrink-0 pt-1 text-xs tabular-nums text-white/30">
          {project.year}
        </span>
      </div>
    </motion.article>
  )
}

export default ProjectCard
