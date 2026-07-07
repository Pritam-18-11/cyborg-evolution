import { useEffect, useState } from 'react'
import LoadingScreen from './components/LoadingScreen.jsx'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Abilities from './components/Abilities.jsx'
import Timeline from './components/Timeline.jsx'
import Footer from './components/Footer.jsx'
import CursorField from './components/CursorField.jsx'

/**
 * App
 * Root component. Handles the boot-loading state and renders the
 * single-page layout: Navbar + Hero + About + Abilities + Timeline + Footer.
 * CursorField renders a sitewide neural-synapse cursor effect that ties
 * every section back to the "neural intelligence" theme.
 */
export default function App() {
  const [loading, setLoading] = useState(true)

  // Lock scroll while loading
  useEffect(() => {
    document.body.style.overflow = loading ? 'hidden' : 'auto'
  }, [loading])

  return (
    <>
      <LoadingScreen onComplete={() => setLoading(false)} />

      <CursorField />

      <Navbar />

      <main className="relative bg-void">
        <Hero />
        <About />
        <Abilities />
        <Timeline />
        <Footer />
      </main>
    </>
  )
}