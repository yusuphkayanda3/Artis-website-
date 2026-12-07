import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { LayoutDashboard, LogOut, MessageSquare, Users, FileText, ExternalLink } from 'lucide-react'
import Logo from '../../components/Logo'
import { setAdminToken } from '../../lib/api'

const LINKS = [
  { to: '/admin', label: 'Overview', icon: LayoutDashboard, end: true },
  { to: '/admin/quotes', label: 'Quotes', icon: FileText },
  { to: '/admin/visitors', label: 'Visitors', icon: Users },
  { to: '/admin/chats', label: 'Chats', icon: MessageSquare },
]

export default function AdminLayout() {
  const navigate = useNavigate()

  const logout = () => {
    setAdminToken('')
    navigate('/admin/login')
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <aside className="fixed inset-y-0 left-0 hidden w-64 flex-col bg-brand-navy text-white lg:flex">
        <div className="border-b border-white/10 px-4 py-5">
          <Logo className="h-14 w-auto max-w-[240px]" on="dark" />
        </div>
        <nav className="flex-1 space-y-1 p-3">
          {LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium ${
                  isActive ? 'bg-white/15 text-white' : 'text-white/75 hover:bg-white/10 hover:text-white'
                }`
              }
            >
              <link.icon size={18} />
              {link.label}
            </NavLink>
          ))}
        </nav>
        <div className="space-y-1 border-t border-white/10 p-3">
          <a href="/" className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-white/75 hover:bg-white/10">
            <ExternalLink size={18} />
            View site
          </a>
          <button
            type="button"
            onClick={logout}
            className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-white/75 hover:bg-white/10"
          >
            <LogOut size={18} />
            Sign out
          </button>
        </div>
      </aside>

      <div className="lg:pl-64">
        <header className="sticky top-0 z-20 flex items-center justify-between border-b border-slate-200 bg-white px-4 py-3 lg:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <Logo className="h-10 w-auto max-w-[180px] lg:hidden" on="light" />
            <div>
              <p className="text-[11px] font-semibold tracking-[0.18em] text-brand uppercase">
                ARTIS SYSTEMS LIMITED
              </p>
              <h1 className="text-lg font-bold text-brand-navy">Monitoring dashboard</h1>
            </div>
          </div>
          <div className="flex items-center gap-2 lg:hidden">
            {LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.end}
                className={({ isActive }) =>
                  `rounded-full px-3 py-1.5 text-xs font-semibold ${
                    isActive ? 'bg-brand text-white' : 'bg-slate-100 text-slate-600'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </div>
        </header>
        <main className="p-4 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
