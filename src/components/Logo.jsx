import logoOnDark from '../assets/artis-logo.png'
import logoOnLight from '../assets/artis-logo-on-light.png'

export default function Logo({
  className = 'h-12 w-auto',
  alt = 'ARTIS SYSTEMS LIMITED',
  on = 'light',
}) {
  return (
    <img
      src={on === 'dark' ? logoOnDark : logoOnLight}
      alt={alt}
      className={`block bg-transparent object-contain object-left ${className}`}
    />
  )
}
