
import type { ReactElement } from 'react'
import { motion } from 'framer-motion'
import {
  Clapperboard,
  Film,
  MonitorPlay,
  Scissors,
  Video,
  WandSparkles,
} from 'lucide-react'

import SectionHeading from '../ui/SectionHeading'

const services = [
  {
    number: '01',
    title: 'Video Editing',
    description:
      'Turning raw footage into polished videos with thoughtful cuts, smooth pacing, and a clear visual direction.',
    icon: Scissors,
    tags: ['Cutting', 'Pacing', 'Storytelling'],
  },
  {
    number: '02',
    title: 'Color Grading',
    description:
      'Creating the right atmosphere through color correction, contrast, and carefully crafted visual tones.',
    icon: WandSparkles,
    tags: ['Color Correction', 'Color Grading', 'Look Development'],
  },
  {
    number: '03',
    title: 'Motion Graphics',
    description:
      'Adding movement and visual interest through animated titles, graphic elements, and engaging transitions.',
    icon: MonitorPlay,
    tags: ['Titles', 'Animation', 'Transitions'],
  },
  {
    number: '04',
    title: 'Social Media Content',
    description:
      'Editing short-form videos designed for digital platforms, with strong openings and engaging pacing.',
    icon: Video,
    tags: ['Reels', 'Shorts', 'Social Content'],
  },
  {
    number: '05',
    title: 'Vlog Editing',
    description:
      'Combining imagery, sound, and rhythm to create immersive sequences with a cinematic feel.',
    icon: Film,
    tags: ['Visual Rhythm', 'Sound Design', 'Atmosphere'],
  },
  {
    number: '06',
    title: 'Commercial Videos',
    description:
      'Shaping promotional content that communicates a message clearly and gives a brand a strong visual presence.',
    icon: Clapperboard,
    tags: ['Promotional', 'Brand Content', 'Advertising'],
  },
]

function Services(): ReactElement {
  return (
    <section
      id="services"
      className="relative border-t border-white/10 px-5 py-28 sm:px-8 sm:py-36 lg:px-12"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="What I Do"
            title="The craft behind the content"
            description="From the first rough cut to the final export, I bring together the creative and technical elements that make a video work."
            number="03 / 04"
          />

          <span className="hidden pb-2 text-[10px] uppercase tracking-[0.25em] text-white/30 md:block">
            Creative Services / 2026
          </span>
        </div>

        {/* Services Grid */}
        <div className="mt-16 grid gap-px overflow-hidden border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => {
            const Icon = service.icon

            return (
              <motion.article
                key={service.number}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.6,
                  delay: (index % 3) * 0.08,
                }}
                className="group relative flex min-h-[290px] flex-col bg-[#0B0B0B] p-7 transition-colors duration-300 hover:bg-[#141414] sm:p-8"
              >
                <div className="flex items-start justify-between">
                  <div className="flex h-12 w-12 items-center justify-center border border-white/10 text-white/60 transition-all duration-300 group-hover:border-[#B7FF35]/40 group-hover:bg-[#B7FF35]/[0.07] group-hover:text-[#B7FF35]">
                    <Icon size={21} strokeWidth={1.5} />
                  </div>

                  <span className="text-xs tabular-nums text-white/25">
                    {service.number}
                  </span>
                </div>

                <div className="mt-10">
                  <h3 className="text-xl font-bold tracking-tight text-white transition-colors duration-300 group-hover:text-[#B7FF35]">
                    {service.title}
                  </h3>

                  <p className="mt-4 text-sm leading-[1.8] text-white/40">
                    {service.description}
                  </p>
                </div>

                <div className="mt-auto flex flex-wrap gap-2 pt-7">
                  {service.tags.map((tag) => (
                    <span
                      key={tag}
                      className="border border-white/10 px-2.5 py-1.5 text-[9px] uppercase tracking-wider text-white/35"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="absolute bottom-0 left-0 h-px w-0 bg-[#B7FF35] transition-all duration-500 group-hover:w-full" />
              </motion.article>
            )
          })}
        </div>

        {/* Contact CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-12 flex flex-col gap-5 border border-white/10 bg-white/[0.02] p-7 sm:flex-row sm:items-center sm:justify-between sm:p-9"
        >
          <div>
            <p className="text-lg font-semibold text-white">
              Have something different in mind?
            </p>
            <p className="mt-2 text-sm text-white/40">
              Let's talk about what we can create together.
            </p>
          </div>

          <a
            href="#contact"
            className="w-fit shrink-0 rounded-full bg-[#B7FF35] px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-black transition-colors duration-300 hover:bg-white"
          >
            Start a conversation
          </a>
        </motion.div>
      </div>
    </section>
  )
}

export default Services
