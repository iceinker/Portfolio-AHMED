
import type { ReactElement } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowUpRight,
  Check,
  Clapperboard,
  Crown,
  Zap,
} from 'lucide-react'

import SectionHeading from '../ui/SectionHeading'

interface PricingPlan {
  name: string
  subtitle: string
  price: string
  period: string
  features: string[]
  icon: ReactElement
  featured?: boolean
}

const plans: PricingPlan[] = [
  {
    name: 'Starter',
    subtitle: 'Clean and simple editing',
    price: '$10 per minute',
    period: '/ project',
    features: [
      'Simple transitions',
      'Basic animations and movement',
      'Background music',
      'Simple visual effects',
    ],
    icon: <Clapperboard size={21} />,
  },
  {
    name: 'Pro',
    subtitle: 'More creative detail',
    price: '$20 per minute',
    period: '/ project',
    features: [
      'Everything in Starter',
      'Occasional advanced animations',
      'Motion graphics and animated elements',
      'Creative transitions',
      'More frequent visual effects',
      'Zooms, highlights, and visual emphasis',
    ],
    icon: <Crown size={21} />,
    featured: true,
  },
  {
    name: 'Premium',
    subtitle: 'Full creative treatment',
    price: '$40 per minute',
    period: '/ project',
    features: [
      'Everything in Pro',
      'Frequent and elaborate animations',
      'Advanced motion graphics',
      'Creative transitions throughout',
      'Advanced visual effects',
      'Detailed visual compositions',
      'Dynamic pacing and engaging visual storytelling',
    ],
    icon: <Zap size={21} />,
  },
]

function Pricing(): ReactElement {
  return (
    <section
      id="pricing"
      className="relative border-t border-white/10 px-5 py-20 sm:px-8 sm:py-28 lg:px-12"
    >
      <div className="mx-auto max-w-[1440px]">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Pricing"
            title="Choose your editing level."
            description="Three levels of creative treatment, depending on the style and complexity your project needs."
            number="02 / 04"
          />

          <motion.a
            href="#contact"
            initial={{ opacity: 0, x: 15 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="group flex w-fit items-center gap-2 border-b border-white/20 pb-2 text-xs font-semibold text-white/55 transition-colors hover:border-[#B7FF35] hover:text-[#B7FF35]"
          >
            Need a custom quote?
            <ArrowUpRight
              size={15}
              className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </motion.a>
        </div>

        {/* Pricing Cards */}
        <div className="mt-12 grid grid-cols-1 gap-5 lg:grid-cols-3">
          {plans.map((plan, index) => {
            const isPremium = plan.name === 'Premium'
            const isHighlighted = plan.featured || isPremium

            return (
              <motion.article
                key={plan.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                animate={
                  isPremium
                    ? {
                        y: [0, -10, 0],
                        borderColor: [
                          'rgba(183,255,53,0.45)',
                          'rgba(183,255,53,1)',
                          'rgba(183,255,53,0.45)',
                        ],
                        boxShadow: [
                          '0 0 0 rgba(183,255,53,0)',
                          '0 12px 32px rgba(183,255,53,0.13)',
                          '0 0 0 rgba(183,255,53,0)',
                        ],
                      }
                    : undefined
                }
                transition={{
                  duration: 0.7,
                  delay: index * 0.12,
                  ease: [0.22, 1, 0.36, 1],
                  ...(isPremium && {
                    y: {
                      duration: 4,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    },
                    borderColor: {
                      duration: 4,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    },
                    boxShadow: {
                      duration: 4,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    },
                  }),
                }}
                className={`relative flex flex-col border p-6 sm:p-8 ${
                  isHighlighted
                    ? 'border-[#B7FF35]/60 bg-[#B7FF35]/[0.04]'
                    : 'border-white/10 bg-white/[0.02]'
                }`}
              >
                {plan.featured && (
                  <div className="absolute -top-px right-7 bg-[#B7FF35] px-4 py-2 text-[9px] font-bold uppercase tracking-[0.2em] text-[#080808]">
                    Recommended
                  </div>
                )}

                {/* Plan Icon */}
                <div
                  className={`mb-6 flex h-11 w-11 items-center justify-center border ${
                    isHighlighted
                      ? 'border-[#B7FF35]/40 text-[#B7FF35]'
                      : 'border-white/10 text-white/60'
                  }`}
                >
                  {plan.icon}
                </div>

                {/* Plan Name */}
                <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-white/40">
                  {plan.subtitle}
                </p>

                <h3 className="mt-2 text-2xl font-bold tracking-tight text-white">
                  {plan.name}
                </h3>

                {/* Price */}
                <div className="mt-6 flex items-baseline gap-2 border-b border-white/10 pb-6">
                  <span className="text-5xl font-bold tracking-[-0.06em] text-white">
                    {plan.price}
                  </span>
                  <span className="text-xs text-white/35">
                    {plan.period}
                  </span>
                </div>

                {/* Features */}
                <div className="flex-1 py-7">
                  <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/35">
                    Included
                  </p>

                  <ul className="space-y-4">
                    {plan.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-3 text-sm leading-relaxed text-white/65"
                      >
                        <Check
                          size={16}
                          className={`mt-0.5 shrink-0 ${
                            isHighlighted
                              ? 'text-[#B7FF35]'
                              : 'text-white/40'
                          }`}
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* CTA */}
                <a
                  href="#contact"
                  className={`group flex w-full items-center justify-between border px-5 py-4 text-xs font-semibold uppercase tracking-[0.15em] transition-all duration-300 ${
                    isHighlighted
                      ? 'border-[#B7FF35] bg-[#B7FF35] text-[#080808] hover:bg-transparent hover:text-[#B7FF35]'
                      : 'border-white/15 text-white hover:border-[#B7FF35] hover:text-[#B7FF35]'
                  }`}
                >
                  Choose {plan.name}
                  <ArrowUpRight
                    size={17}
                    className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </a>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Pricing
