import { useMemo, useState } from 'react'
import { ContactCTA } from './components/ContactCTA'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { Navbar } from './components/Navbar'
import { Process } from './components/Process'
import { Services } from './components/Services'
import { NAV_LINKS } from './data/services'
import { useActiveSection } from './hooks/useActiveSection'

/**
 * Root Application Component
 *
 * Orchestrates the landing page sections (Navigation, Hero, Services,
 * Process, Contact/CTA, Footer) using semantic HTML landmarks and shared
 * interaction state between Services, Process, and the Contact inquiry form.
 */
function App() {
  const sectionIds = useMemo(() => NAV_LINKS.map((link) => link.id), [])
  const activeSection = useActiveSection(sectionIds)

  // Shared state connecting Hero/Services/Process/Footer actions to Contact & Filter controls
  const [activeCategory, setActiveCategory] = useState('all')
  const [selectedService, setSelectedService] = useState('')

  return (
    <div className="flex min-h-screen flex-col bg-brand-grey text-brand-black">
      <Navbar activeSection={activeSection} />

      <main id="main-content" className="flex-1">
        <Hero onExploreCategory={setActiveCategory} />

        <Services
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          onSelectService={setSelectedService}
        />

        <Process onSelectService={setSelectedService} />

        <ContactCTA
          selectedService={selectedService}
          onSelectService={setSelectedService}
        />
      </main>

      <Footer onSelectService={setSelectedService} />
    </div>
  )
}

export default App
