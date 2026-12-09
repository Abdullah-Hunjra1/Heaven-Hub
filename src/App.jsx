
import { useEffect } from 'react'

import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Collections from './components/Collections'
import FeaturedResidence from './components/FeaturedResidence'
import PropertyWalkthrough from './components/PropertyWalkthrough'

const App = () => {
  useEffect(() => {
    const loadScripts = async () => {
      await import('./scripts/hero.js')
      await import('./scripts/glass.js')
      await import('./scripts/tour.js')
      await import('./scripts/pager.js')
    }

    loadScripts().catch((error) => {
      console.error('Template scripts failed to load:', error)
    })
  }, [])

  return (
    <main className="w-full overflow-x-clip">
      <Hero>
        <Navbar />
        <Collections />
        <FeaturedResidence />
      </Hero>

      <PropertyWalkthrough />
    </main>
  )
}

export default App
