export const COMPANY = {
  name: 'artis|Software | AI | Automation | Security systems',
  shortName: 'ARTIS',
  address: 'Sukari House,3rd Floor,Sokoine/Ohio street,Dar es salaam',
  operations: 'Zanzibar, Mainland',
  email: 'info@artissystems.co.tz',
  whatsapp: '255759002135',
  website: 'https://artissystems.co.tz',
  pitch:
    'Your technology partner that listens to your business needs, explains the work clearly, solves and stays!',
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
    bio: 'He is a founder and CEO,a seasoned technology and telecommunications professional with over 1O years of experience across the IT and Telecom industry. Throughout his career, he has made significant contributions to technology innovation, digital transformation, IT infrastructure, telecommunications solutions, and technology-integrated business development.',
  },
  {
    id: 'winfrida-itumbili',
    name: 'Winfrida  Itumbili',
    role: 'Company Secretary',
    level: 'Director',
    group: 'directors',
    photo: 'winfrida',
    bio: 'She is a Co-founder and dedicated Company Secretary committed to supporting effective corporate administration, organizational governance, and business operations.\n\nIn her role as Company Secretary, Winfrida contributes to maintaining strong administrative and governance structures, coordinating corporate documentation, supporting regulatory compliance, and facilitating effective communication between management and relevant stakeholders.',
  },
  {
    id: 'samwel-shigongo',
    name: 'Samwel Shigongo',
    role: 'Board Member',
    level: 'Director',
    group: 'directors',
    photo: 'samwel',
    bio: "Samwel Shigongo is a Certified Public Surveyor with seven years of professional experience in project management, strategic planning, and leadership.\n\nAs a Board Director – Strategy & Corporate Development at Artis Systems Limited, Samwel contributes to the company's strategic direction, long-term development, and corporate growth initiatives. His role focuses on strategic planning, identifying growth opportunities, strengthening organizational structures, and providing strategic guidance to support the company's business objectives.",
  },
  {
    id: 'julias-haule',
    name: 'Julias Henrich Haule',
    role: 'Chief Technical Officer',
    group: 'technical',
    photo: 'julias',
    bio: 'Julias leads the technical side of Artis Systems Limited. He oversees systems design, ICT and data links, installations, and the quality of work on site so every project is built to run clearly and stay supported.',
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
    role: 'Project Manager',
    department: 'Zanzibar Branch',
    photo: 'twalibu',
     bio: 'An experienced Project Manager based in Zanzibar, responsible for coordinating, supervising, and overseeing project execution to ensure successful delivery within established timelines, quality standards, and operational requirements..\n\nIn addition to his project management responsibilities, he provides strategic oversight of Health, Safety and Environment (HSE) across all company projects, ensuring that safety procedures, risk management measures, and regulatory compliance standards are consistently implemented.',
  },
  {
    id: 'neema-kayanda',
    name: 'Neema Kayanda',
    role: 'Chief Customer Experience Officer',
    department: '',
    photo: 'neema',
    bio: 'She serves as the Chief Customer Experience Officer at Artis Systems Limited, where she leads the companys customer experience strategy,focusing on building strong client relationships, enhancing customer satisfaction, and ensuring exceptional service delivery..\n\n She oversees customer engagement, client relations, service quality, and customer support initiatives, ensuring that every interaction with Artis reflects the companys commitment to professionalism, reliability, and customer value.',

  },
  {
    id: 'bill-yusuph',
    name: 'Bill Frank',
    role: 'Head of Marketing',
    department: 'Marketing',
    photo: 'bill',
  },
]

/* Projects shown in the "Our projects" section. */
export const PROJECTS = [
  {
    id: 'adundo-travels',
    name: 'Adundo Travels Limited',
    url: 'https://adundotravels.co.tz',
    summary: 'Flights, hotel reservations, car rental, visa assistance and safaris across Tanzania and beyond.',
  },
  {
    id: 'avowal',
    name: 'Avowal',
    url: '', // add the website address to make this card clickable
    summary: 'Currency processing equipment such as multi-pocket sorters, with an online shop and solutions.',
  },
  {
    id: 'tanves-enterprises',
    name: 'Tanves Enterprises',
    url: '', // add the website address to make this card clickable
    summary: 'Supplier of veterinary equipment, agricultural equipment and pet accessories.',
  },
]
