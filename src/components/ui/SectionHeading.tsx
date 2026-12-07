
import type { ReactElement } from 'react'
import { motion } from 'framer-motion'

interface SectionHeadingProps {
  eyebrow: string
  title: string
  description?: string
  number?: string
  align?: 'left' | 'center'
}

function SectionHeading({
  eyebrow,
  title,
  description,
  number,
  align = 'left',
}: SectionHeadingProps): ReactElement {
  const centered = align === 'center'

  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={`flex flex-col ${
        centered ? 'items-center text-center' : 'items-start text-left'
      }`}
    >
      {/* Eyebrow */}
      <div className="mb-6 flex items-center gap-3">
        <span className="h-px w-8 bg-[#B7FF35]" />

        <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#B7FF35]">
          {eyebrow}
        </span>

        {number && (
          <>
            <span className="h-px w-8 bg-white/15" />

            <span className="text-[10px] tabular-nums tracking-wider text-white/30">
              {number}
            </span>
          </>
        )}
      </div>

      {/* Heading */}
      <h2 className="max-w-4xl text-4xl font-black leading-[0.95] tracking-[-0.06em] text-white sm:text-5xl lg:text-7xl">
        {title}
        <span className="text-[#B7FF35]">.</span>
      </h2>

      {/* Description */}
      {description && (
        <p className="mt-6 max-w-xl text-sm leading-[1.9] text-white/45 sm:text-base">
          {description}
        </p>
      )}
    </motion.div>
  )
}

export default SectionHeading
