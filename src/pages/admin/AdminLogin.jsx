import { useEffect, useRef, useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { AlertCircle, ArrowLeft, Eye, EyeOff, Loader2, Lock, ShieldCheck } from 'lucide-react'
import Logo from '../../components/Logo'
import { adminToken, api, setAdminToken } from '../../lib/api'

export default function AdminLogin() {
  const navigate = useNavigate()
  const passwordRef = useRef(null)
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [capsOn, setCapsOn] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    passwordRef.current?.focus()
  }, [])

  if (adminToken()) return <Navigate to="/admin" replace />

  const submit = async (event) => {
    event.preventDefault()
    if (!password.trim() || loading) return
    setLoading(true)
    setError('')
    try {
      const data = await api('/api/admin/login', {
        method: 'POST',
        body: JSON.stringify({ password }),
      })
      setAdminToken(data.token)
      navigate('/admin')
    } catch (err) {
      setError(err.message === 'Invalid password' ? 'Incorrect password. Try again.' : 'Could not reach the monitor. Check that the API is running.')
      setPassword('')
      requestAnimationFrame(() => passwordRef.current?.focus())
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-brand-navy text-white">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(0,174,255,0.22),transparent_36%),radial-gradient(circle_at_80%_80%,rgba(0,102,204,0.28),transparent_40%)]" />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.08]"
        style={{
          backgroundImage:
            'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />

      <div className="relative mx-auto grid min-h-screen max-w-6xl items-center gap-10 px-4 py-10 lg:grid-cols-2 lg:px-8">
        <section className="hidden lg:block">
          <div className="inline-flex">
            <Logo className="h-20 w-auto max-w-[380px] sm:h-24" on="dark" />
          </div>
          <p className="mt-8 inline-flex items-center gap-2 rounded-full border border-brand-cyan/40 bg-white/5 px-3 py-1 text-[11px] font-semibold tracking-[0.18em] text-brand-cyan uppercase">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-cyan shadow-[0_0_8px_#00aeff]" />
            Operations console
          </p>
          <h1 className="mt-5 max-w-md text-4xl font-extrabold leading-tight tracking-tight">
            Monitor ARTIS SYSTEMS LIMITED in real time.
          </h1>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-white/70">
            Review visits, quote requests, chats, and service interest from one secure admin workspace.
          </p>
          <ul className="mt-8 space-y-3 text-sm text-white/80">
            {[
              'Live traffic and unique visitors',
              'Quote pipeline with status control',
              'Chat sessions from the public site',
            ].map((item) => (
              <li key={item} className="flex items-center gap-3">
                <ShieldCheck size={16} className="text-brand-cyan" />
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section className="mx-auto w-full max-w-md">
          <div className="mb-6 flex items-center justify-between lg:hidden">
            <div className="inline-flex">
              <Logo className="h-14 w-auto max-w-[260px]" on="dark" />
            </div>
            <Link to="/" className="text-xs font-semibold text-white/70 hover:text-white">
              View site
            </Link>
          </div>

          <form
            onSubmit={submit}
            className="rounded-3xl border border-white/10 bg-white p-7 text-slate-900 shadow-[0_24px_80px_rgba(0,0,0,0.28)] sm:p-8"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[11px] font-semibold tracking-[0.2em] text-brand uppercase">
                  Admin access
                </p>
                <h2 className="mt-1 text-2xl font-extrabold text-brand-navy">Sign in</h2>
                <p className="mt-1 text-sm text-slate-500">
                  Restricted to ARTIS monitoring staff.
                </p>
              </div>
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand/10 text-brand">
                <Lock size={18} />
              </span>
            </div>

            <label className="mt-7 block text-sm font-medium text-slate-700">
              Account
              <input
                value="Administrator"
                readOnly
                className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-3 text-sm text-slate-600 outline-none"
              />
            </label>

            <label className="mt-4 block text-sm font-medium text-slate-700">
              Password
              <span className="relative mt-1.5 block">
                <input
                  ref={passwordRef}
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  autoComplete="current-password"
                  onChange={(e) => {
                    setPassword(e.target.value)
                    if (error) setError('')
                  }}
                  onKeyUp={(e) => setCapsOn(e.getModifierState?.('CapsLock'))}
                  required
                  className={`w-full rounded-xl border px-3.5 py-3 pr-12 text-sm outline-none transition ${
                    error
                      ? 'border-red-400 bg-red-50 focus:border-red-500'
                      : 'border-slate-300 focus:border-brand focus:ring-2 focus:ring-brand/15'
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  className="absolute inset-y-0 right-0 flex w-12 items-center justify-center text-slate-400 hover:text-brand-navy"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </span>
            </label>

            {capsOn && (
              <p className="mt-2 text-xs font-medium text-amber-600">Caps Lock is on.</p>
            )}

            {error && (
              <p className="mt-3 flex items-start gap-2 rounded-xl bg-red-50 px-3 py-2.5 text-sm text-red-700">
                <AlertCircle size={16} className="mt-0.5 shrink-0" />
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading || !password.trim()}
              className="btn-brand mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl py-3.5 text-sm font-bold tracking-wide text-white uppercase disabled:cursor-not-allowed disabled:opacity-55"
            >
              {loading ? (
                <>
                  <Loader2 size={16} className="animate-spin" />
                  Authenticating
                </>
              ) : (
                'Enter dashboard'
              )}
            </button>

            <Link
              to="/"
              className="mt-5 hidden items-center justify-center gap-2 text-sm font-medium text-slate-500 hover:text-brand-navy lg:flex"
            >
              <ArrowLeft size={14} />
              Back to public site
            </Link>
          </form>
        </section>
      </div>
    </div>
  )
}
