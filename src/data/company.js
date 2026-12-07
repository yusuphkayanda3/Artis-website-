export const COMPANY = {
  name: 'ARTIS SYSTEMS LIMITED',
  shortName: 'ARTIS',
  address: 'Sukari House,3rd Floor,Sokoine/Ohio street,Dar es salaam',
  operations: 'Zanzibar, Mainland',
  email: 'info@artissystems.co.tz',
  whatsapp: '255759002135',
  website: 'https://artissystems.co.tz',
  pitch:
    'Your technology partner that listens to your needs, explains the work clearly, solves and stays!',
  activeProject: 'Active Projects: ICT/Data Link - Elyon Ltd',
  map: {
    lat: -6.8163,
    lng: 39.2894,
    query: 'Sukari House, Ohio Street, Dar es Salaam, Tanzania',
  },
}

export function mapEmbedUrl() {
  const { lat, lng } = COMPANY.map
  const pad = 0.08
  const bbox = [lng - pad, lat - pad, lng + pad, lat + pad].join(',')
  return `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${lat}%2C${lng}`
}

export function mapOpenUrl() {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(COMPANY.map.query)}`
}

export const CLIENTS = [
  {
    id: 'elyon-holdings',
    name: 'Elyon Holdings',
  },
  {
    id: 'adundo-travels',
    name: 'Adundo Travels Limited',
  },
  {
    id: 'avowal',
    name: 'Avowal',
  },
]

export function quoteDetails(quote) {
  return [
    `Quote request — ${COMPANY.name}`,
    '',
    `Name: ${quote.name || '—'}`,
    `Email: ${quote.email || '—'}`,
    `Phone: ${quote.phone || '—'}`,
    `Contacts: ${quote.contacts || '—'}`,
    `Address: ${quote.address || '—'}`,
    `Service: ${quote.service || '—'}`,
    quote.message ? `Message: ${quote.message}` : '',
  ]
    .filter((line) => line !== '')
    .join('\n')
}

export function whatsappQuoteUrl(quote) {
  const phone = String(COMPANY.whatsapp || '').replace(/\D/g, '')
  const text = encodeURIComponent(quoteDetails(quote))
  return phone ? `https://wa.me/${phone}?text=${text}` : `https://wa.me/?text=${text}`
}

export function emailQuoteUrl(quote) {
  const subject = encodeURIComponent(`Quote request: ${quote.service || COMPANY.name}`)
  const body = encodeURIComponent(quoteDetails(quote))
  return `mailto:${COMPANY.email}?subject=${subject}&body=${body}`
}

export function whatsappChatUrl() {
  const phone = String(COMPANY.whatsapp || '').replace(/\D/g, '')
  const text = encodeURIComponent(
    `Hello ${COMPANY.name}, I would like to talk about a workplace that needs your team.`,
  )
  return phone ? `https://wa.me/${phone}?text=${text}` : `https://wa.me/?text=${text}`
}

export function whatsappDisplay() {
  const digits = String(COMPANY.whatsapp || '').replace(/\D/g, '')
  if (digits.startsWith('255') && digits.length === 12) {
    return `+255 ${digits.slice(3, 6)} ${digits.slice(6, 9)} ${digits.slice(9)}`
  }
  return digits ? `+${digits}` : ''
}

export const TEAM = [
  {
    id: 'yusuph-kayanda',
    name: 'Yusuph Kayanda',
    role: 'Chief Executive Officer',
    level: 'Director',
    group: 'directors',
    photo: 'yusuph',
    bio: 'He is a seasoned technology and telecommunications professional with over 15 years of experience across the IT and Telecom industry. Throughout his career, he has made significant contributions to technology innovation, digital transformation, IT infrastructure, telecommunications solutions, and technology-integrated business development.',
  },
  {
    id: 'winfrida-itumbili',
    name: 'Winfrida Paul Itumbili',
    role: 'Company Secretary',
    level: 'Director',
    group: 'directors',
    photo: 'winfrida',
    bio: 'She is a dedicated professional Company Secretary committed to supporting effective corporate administration, organizational governance, and business operations.\n\nIn her role as Company Secretary, Winfrida contributes to maintaining strong administrative and governance structures, coordinating corporate documentation, supporting regulatory compliance, and facilitating effective communication between management and relevant stakeholders.',
  },
  {
    id: 'julias-haule',
    name: 'Julias Henrich Haule',
    role: 'Chief Technical Officer',
    group: 'technical',
    photo: 'julias',
    bio: 'Julias leads the technical side of ARTIS SYSTEMS LIMITED. He oversees systems design, ICT and data links, installations, and the quality of work on site so every project is built to run clearly and stay supported.',
  },
]

export const SERVICES = [
  {
    id: 'managed-it',
    title: 'Managed IT Services',
    group: 'IT',
    summary: 'Keep your computers and systems working every day, with a team you can call when something slows down.',
    details: ['Helpdesk support', 'System monitoring', 'Preventive maintenance'],
  },
  {
    id: 'security-systems',
    title: 'Security Systems',
    group: 'Security',
    summary: 'Watch, control, and protect your premises so people and property stay safer.',
    details: ['CCTV cameras', 'Biometric access', 'Electric fence'],
  },
  {
    id: 'it-solutions',
    title: 'IT Solutions',
    group: 'IT',
    summary: 'Put the right tools in place so daily operations are clearer, faster, and easier to run.',
    details: ['Business systems', 'Operations support', 'IT consulting'],
  },
  {
    id: 'web-mobile',
    title: 'Web & Mobile Development',
    group: 'Development',
    summary: 'Give customers and staff a site or app that is simple to use and easy to keep updated.',
    details: ['Web development', 'Mobile apps', 'Support & updates'],
  },
  {
    id: 'networking',
    title: 'Networking',
    group: 'Networking',
    summary: 'Connect offices, rooms, and devices with a stable ICT / data link people can actually rely on.',
    details: ['ICT / data link', 'LAN', 'Structured cabling'],
  },
  {
    id: 'ai-automation',
    title: 'AI Automation',
    group: 'AI',
    summary: 'Let smart tools handle repetitive work so your team spends less time on routine tasks and more on customers.',
    details: ['Customer chatbots', 'Workflow automation', 'Reports & data integration'],
  },
]

/*
 * Other staff (shown under Management on the Team section).
 * Add one object per person. `photo` is optional: put the image in src/assets
 * and register it in the PHOTOS map in src/components/Team.jsx. With no photo
 * the card shows the person's initials instead.
 *
 * {
 *   id: 'jane-doe',
 *   name: 'Jane Doe',
 *   role: 'Network Engineer',
 *   department: 'Networking',   // optional small tag
 *   photo: 'jane',              // optional
 * },
 */
export const STAFF = [
  {
    id: 'twalibu-sabur',
    name: 'Twalibu Sabur',
    role: 'Project Manager/Safety',
    department: 'Zanzibar Branch',
    photo: 'twalibu',
  },
  {
    id: 'neema-kayanda',
    name: 'Neema Kayanda',
    role: 'Head of Customer Experience',
    department: 'Customer Care',
    photo: 'neema',
  },
  {
    id: 'bill-yusuph',
    name: 'Bill Yusuph',
    role: 'Head of Marketing',
    department: 'Marketing',
    photo: 'bill',
  },
]