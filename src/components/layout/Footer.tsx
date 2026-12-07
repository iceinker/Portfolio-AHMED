
import type { ReactElement } from 'react'
import { ArrowUpRight } from 'lucide-react'

const footerLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Work', href: '#work' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Services', href: '#services' },
  { label: 'Contact', href: '#contact' },
]

function Footer(): ReactElement {
  return (
    <footer className="border-t border-white/10 px-5 py-8 sm:px-8 lg:px-12">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-7 sm:flex-row sm:items-center sm:justify-between">
        {/* Brand */}
        <a href="#home" className="group flex w-fit items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#B7FF35] text-sm font-black text-black transition-transform duration-300 group-hover:rotate-12">
            F.
          </span>

          <span className="flex flex-col leading-none">
            <span className="text-xs font-bold tracking-[0.16em] text-white">
              FFTSPUAMA
            </span>
            <span className="mt-1 text-[8px] tracking-[0.24em] text-white/35">
              VIDEO EDITOR
            </span>
          </span>
        </a>

        {/* Navigation */}
        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center gap-x-6 gap-y-3"
        >
          {footerLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-[11px] text-white/40 transition-colors hover:text-[#B7FF35]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Copyright */}
        <div className="flex items-center justify-between gap-4 border-t border-white/10 pt-5 sm:border-0 sm:pt-0">
          <p className="text-[10px] text-white/30">
            © {new Date().getFullYear()} FFTSPUAMA. All rights reserved.
          </p>

          <a
            href="#home"
            aria-label="Back to top"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-white/50 transition-all hover:border-[#B7FF35] hover:text-[#B7FF35]"
          >
            <ArrowUpRight size={15} />
          </a>
        </div>
      </div>
    </footer>
  )
}

export default Footer
