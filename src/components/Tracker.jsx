import { useEffect } from 'react'
import { track } from '../lib/api'

export default function Tracker() {
  useEffect(() => {
    track('visit', { section: 'home' })

    const onHash = () => {
      const section = window.location.hash.replace('#', '') || 'home'
      track('visit', { section })
    }
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  return null
}
