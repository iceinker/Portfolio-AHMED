
import type { ReactElement } from 'react'

import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'

import Hero from './components/sections/Hero'
import Work from './components/sections/Work'
import Pricing from './components/sections/Pricing'
import Services from './components/sections/Services'
import Contact from './components/sections/Contact'

function App(): ReactElement {
  return (
    <main
      id="home"
      className="min-h-screen overflow-x-hidden bg-[#080808] text-white"
    >
      <Navbar />

      <Hero />
      <Work />
      <Pricing />
      <Services />
      <Contact />

      <Footer />
    </main>
  )
}

export default App
