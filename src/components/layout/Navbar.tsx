
import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Menu, X } from 'lucide-react'

import type { ReactElement } from 'react'

const navigationLinks = [
  { label: 'Work', href: '#work' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Contact', href: '#contact' },
]

function Navbar(): ReactElement {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  return (
    <motion.header
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, delay: 0.2 }}
      className="fixed inset-x-0 top-0 z-50 px-5 sm:px-8 lg:px-12"
    >
      <nav className="mx-auto flex h-20 max-w-[1440px] items-center justify-between border-b border-white/10">
        {/* Brand */}
        <a
          href="#home"
          onClick={closeMenu}
          className="group flex items-center gap-3"
          aria-label="Ahmed - Home"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#B7FF35] text-sm font-black text-black transition-transform duration-300 group-hover:rotate-12">
            A.
          </span>

          <span className="flex flex-col leading-none">
            <span className="text-sm font-bold tracking-[0.16em] text-white">
              AHMED
            </span>
            <span className="mt-1 text-[9px] tracking-[0.24em] text-white/40">
              VIDEO EDITOR
            </span>
          </span>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-9 md:flex">
          {navigationLinks.map((link, index) => (
            <a
              key={link.label}
              href={link.href}
              className="group relative py-2 text-[13px] font-medium tracking-wide text-white/55 transition-colors duration-300 hover:text-white"
            >
              {link.label}

              <span
                className={`absolute -bottom-0.5 left-0 h-px w-0 bg-[#B7FF35] transition-all duration-300 group-hover:w-full ${index === 0 ? '' : ''}`}
              />
            </a>
          ))}
        </div>

        {/* Desktop Contact CTA */}
        <a
          href="#contact"
          className="hidden items-center gap-2 rounded-full border border-white/20 px-5 py-3 text-xs font-semibold text-white transition-all duration-300 hover:border-[#B7FF35] hover:bg-[#B7FF35] hover:text-black md:flex"
        >
          Let's Talk
          <ArrowUpRight size={15} />
        </a>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white transition-colors hover:border-[#B7FF35] hover:text-[#B7FF35] md:hidden"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="absolute inset-x-5 top-[88px] rounded-2xl border border-white/10 bg-[#111111]/95 p-6 shadow-2xl backdrop-blur-xl md:hidden"
          >
            <div className="flex flex-col">
              {navigationLinks.map((link, index) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  onClick={closeMenu}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.06 }}
                  className="flex items-center justify-between border-b border-white/[0.07] py-4 text-lg font-medium text-white/80 transition-colors hover:text-[#B7FF35]"
                >
                  {link.label}
                  <ArrowUpRight size={17} className="text-white/30" />
                </motion.a>
              ))}

              <a
                href="#contact"
                onClick={closeMenu}
                className="mt-6 flex items-center justify-center gap-2 rounded-full bg-[#B7FF35] py-4 text-sm font-bold text-black transition-colors hover:bg-white"
              >
                Let's Talk
                <ArrowUpRight size={16} />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}

export default Navbar
