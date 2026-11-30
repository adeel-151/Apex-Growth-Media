import { useEffect, useMemo, useState } from 'react'
import { CapabilitiesMarquee } from './components/CapabilitiesMarquee'
import { ContactCTA } from './components/ContactCTA'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { Navbar } from './components/Navbar'
import { PageLoader } from './components/PageLoader'
import { Process } from './components/Process'
import { ServiceDetailsPage } from './components/ServiceDetailsPage'
import { Services } from './components/Services'
import { NAV_LINKS, SERVICES } from './data/services'
import { useActiveSection } from './hooks/useActiveSection'

function getServiceIdFromHash() {
  if (typeof window === 'undefined') return null
  const match = window.location.hash.match(/^#service\/([a-z0-9-]+)$/i)
  if (!match) return null
  const found = SERVICES.find((service) => service.id === match[1])
  return found ? found.id : null
}

/**
 * Root Application Component
 *
 * Orchestrates the landing page sections and hash-synced Service Details
 * pages (#service/:id) with browser back/forward support and shared state.
 */
function App() {
  const sectionIds = useMemo(() => NAV_LINKS.map((link) => link.id), [])
  const observedActiveSection = useActiveSection(sectionIds)

  const [isLoaded, setIsLoaded] = useState(false)
  const [activeServicePageId, setActiveServicePageId] = useState(
    getServiceIdFromHash,
  )
  const [activeCategory, setActiveCategory] = useState('all')
  const [selectedService, setSelectedService] = useState('')

  // Keep React view synchronized when user uses browser Back/Forward
  useEffect(() => {
    const syncFromHash = () => {
      const nextServiceId = getServiceIdFromHash()
      setActiveServicePageId(nextServiceId)
      if (nextServiceId) {
        window.scrollTo({ top: 0, behavior: 'smooth' })
      }
    }
    window.addEventListener('hashchange', syncFromHash)
    window.addEventListener('popstate', syncFromHash)
    return () => {
      window.removeEventListener('hashchange', syncFromHash)
      window.removeEventListener('popstate', syncFromHash)
    }
  }, [])

  const handleOpenService = (serviceId) => {
    setActiveServicePageId(serviceId)
    window.history.pushState(null, '', `#service/${serviceId}`)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleNavigateSection = (sectionId) => {
    if (activeServicePageId && sectionId !== 'contact') {
      setActiveServicePageId(null)
      window.history.pushState(null, '', `#${sectionId}`)
      window.requestAnimationFrame(() => {
        const el = document.getElementById(sectionId)
        if (el) el.scrollIntoView({ behavior: 'smooth' })
      })
      return
    }

    const el = document.getElementById(sectionId)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const handleBookFromDetails = (serviceTitle) => {
    setSelectedService(serviceTitle)
    const el = document.getElementById('contact')
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  const activeDetailService = activeServicePageId
    ? SERVICES.find((service) => service.id === activeServicePageId)
    : null

  const activeSection = activeDetailService
    ? 'services'
    : observedActiveSection

  return (
    <div className="flex min-h-screen flex-col bg-brand-grey text-brand-black">
      {!isLoaded && <PageLoader onDone={() => setIsLoaded(true)} />}

      <Navbar
        activeSection={activeSection}
        onNavigateSection={handleNavigateSection}
      />

      <main id="main-content" className="flex-1">
        {activeDetailService ? (
          <>
            <ServiceDetailsPage
              key={activeDetailService.id}
              service={activeDetailService}
              onBackToServices={() => handleNavigateSection('services')}
              onOpenService={handleOpenService}
              onBookService={handleBookFromDetails}
            />

            <ContactCTA
              selectedService={selectedService || activeDetailService.title}
              onSelectService={setSelectedService}
            />
          </>
        ) : (
          <>
            <Hero />

            <CapabilitiesMarquee onExploreCategory={setActiveCategory} />

            <Services
              activeCategory={activeCategory}
              onCategoryChange={setActiveCategory}
              onSelectService={setSelectedService}
              onOpenService={handleOpenService}
            />

            <Process onSelectService={setSelectedService} />

            <ContactCTA
              selectedService={selectedService}
              onSelectService={setSelectedService}
            />
          </>
        )}
      </main>

      <Footer
        onOpenService={handleOpenService}
        onNavigateSection={handleNavigateSection}
      />
    </div>
  )
}

export default App
