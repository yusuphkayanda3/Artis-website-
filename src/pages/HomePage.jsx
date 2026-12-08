import { useState } from 'react'
import TopBar from '../components/TopBar'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import HowWeWork from '../components/HowWeWork'
import About from '../components/About'
import Services from '../components/Services'
import Clients from '../components/Clients'
import Projects from '../components/Projects'
import Contact from '../components/Contact'
import Footer from '../components/Footer'
import FloatingActions from '../components/FloatingActions'
import QuoteModal from '../components/QuoteModal'
import MapModal from '../components/MapModal'
import TeamModal from '../components/TeamModal'
import Tracker from '../components/Tracker'
import { track } from '../lib/api'

export default function HomePage() {
  const [quoteOpen, setQuoteOpen] = useState(false)
  const [quoteService, setQuoteService] = useState('')
  const [mapOpen, setMapOpen] = useState(false)
  const [teamOpen, setTeamOpen] = useState(false)

  const openQuote = (service = '') => {
    if (service) track('event', { type: 'service_quote', label: service, section: 'services' })
    else track('event', { type: 'quote_open', label: 'Get a quote', section: 'home' })
    setQuoteService(service)
    setQuoteOpen(true)
  }

  const openMap = () => {
    track('event', { type: 'map_open', label: 'Sukari, Dar es Salaam — 3rd Floor', section: 'contact' })
    setMapOpen(true)
  }

  return (
    <div className="min-h-screen bg-white">
      <a
        href="#home"
        className="skip-link"
      >
        Skip to content
      </a>
      <Tracker />
      <TopBar onOpenMap={openMap} />
      <Navbar onQuote={() => openQuote()} />
      <main>
        <Hero onQuote={() => openQuote()} />
        <HowWeWork />
        <About
          onMeetTeam={() => {
            track('event', { type: 'team_open', label: 'Meet the team', section: 'about' })
            setTeamOpen(true)
          }}
        />
        <Services onQuote={openQuote} />
        <Clients />
        <Projects />
        <Contact onQuote={openQuote} onOpenMap={openMap} />
      </main>
      <Footer />
      <FloatingActions />
      <QuoteModal
        open={quoteOpen}
        service={quoteService}
        onServiceChange={setQuoteService}
        onClose={() => setQuoteOpen(false)}
      />
      <MapModal open={mapOpen} onClose={() => setMapOpen(false)} />
      <TeamModal open={teamOpen} onClose={() => setTeamOpen(false)} />
    </div>
  )
}
