
import type { ReactElement } from 'react'

import Navbar from './components/layout/Navbar'

function App(): ReactElement {
  return (
    <main id="home" className="min-h-screen overflow-x-hidden bg-[#080808] text-white">
      <Navbar />

      {/* Hero Section */}
      <section
        id="hero"
        className="relative flex min-h-screen items-center justify-center px-5 pb-16 pt-32 sm:px-8 lg:px-12"
      >
        <div className="mx-auto w-full max-w-[1440px]">
          <p className="mb-8 flex items-center gap-3 text-xs font-medium uppercase tracking-[0.3em] text-white/45">
            <span className="h-2 w-2 rounded-full bg-[#B7FF35]" />
            Independent Video Editor
          </p>

          <h1 className="max-w-6xl text-5xl font-black leading-[0.95] tracking-[-0.065em] sm:text-7xl lg:text-[110px]">
            I MAKE
            <br />
            STORIES
            <br />
            <span className="text-[#B7FF35]">MOVE.</span>
          </h1>

          <div className="mt-12 flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
            <p className="max-w-md text-base leading-relaxed text-white/50 sm:text-lg">
              Transforming raw footage into compelling visual experiences
              through creative editing, rhythm, and storytelling.
            </p>

            <a
              href="#work"
              className="group flex w-fit items-center gap-4 border-b border-[#B7FF35] pb-3 text-sm font-semibold text-white transition-colors hover:text-[#B7FF35]"
            >
              Explore my work
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#B7FF35] text-black transition-transform duration-300 group-hover:rotate-45">
                ↗
              </span>
            </a>
          </div>
        </div>

        {/* Decorative Background Element */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-[-10%] top-1/2 -z-0 h-[500px] w-[500px] -translate-y-1/2 rounded-full bg-[#B7FF35]/[0.04] blur-[120px]"
        />

        <span className="absolute bottom-8 right-8 hidden text-[10px] uppercase tracking-[0.25em] text-white/25 sm:block">
          Scroll to explore ↓
        </span>
      </section>

      {/* Upcoming Sections */}
      <section
        id="work"
        className="min-h-[50vh] border-t border-white/10 px-5 py-24 sm:px-8 lg:px-12"
      >
        <div className="mx-auto max-w-[1440px]">
          <p className="text-xs uppercase tracking-[0.3em] text-[#B7FF35]">
            01 / Portfolio
          </p>
          <h2 className="mt-5 text-4xl font-bold tracking-tight sm:text-6xl">
            Selected Work<span className="text-[#B7FF35]">.</span>
          </h2>
          <p className="mt-5 max-w-lg text-white/45">
            A collection of projects that showcase my editing style and
            creative approach.
          </p>
        </div>
      </section>

      <section
        id="about"
        className="min-h-[40vh] border-t border-white/10 px-5 py-24 sm:px-8 lg:px-12"
      >
        <div className="mx-auto max-w-[1440px]">
          <p className="text-xs uppercase tracking-[0.3em] text-[#B7FF35]">
            02 / About
          </p>
          <h2 className="mt-5 text-4xl font-bold tracking-tight sm:text-6xl">
            Behind the edits<span className="text-[#B7FF35]">.</span>
          </h2>
        </div>
      </section>

      <section
        id="services"
        className="min-h-[40vh] border-t border-white/10 px-5 py-24 sm:px-8 lg:px-12"
      >
        <div className="mx-auto max-w-[1440px]">
          <p className="text-xs uppercase tracking-[0.3em] text-[#B7FF35]">
            03 / Expertise
          </p>
          <h2 className="mt-5 text-4xl font-bold tracking-tight sm:text-6xl">
            What I do<span className="text-[#B7FF35]">.</span>
          </h2>
        </div>
      </section>

      <section
        id="contact"
        className="min-h-[50vh] border-t border-white/10 px-5 py-24 sm:px-8 lg:px-12"
      >
        <div className="mx-auto max-w-[1440px]">
          <p className="text-xs uppercase tracking-[0.3em] text-[#B7FF35]">
            04 / Contact
          </p>
          <h2 className="mt-5 text-4xl font-bold tracking-tight sm:text-6xl">
            Let's work together<span className="text-[#B7FF35]">.</span>
          </h2>
        </div>
      </section>
    </main>
  )
}

export default App
