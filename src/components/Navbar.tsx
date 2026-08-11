import { useState } from 'react'
import { useLang } from '../i18n'
import { Menu, X, User, LogOut } from './Icons'

type Page = 'home' | 'fleet' | 'quote' | 'dashboard' | 'admin'

interface NavbarProps {
  currentPage: Page
  onNavigate: (p: Page) => void
  isLoggedIn: boolean
  onAuthClick: () => void
  onLogout: () => void
  isAdmin?: boolean
}

const RentoraLogo = () => (
  <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
    {/* Rounded square base */}
    <rect width="32" height="32" rx="9" fill="#1D1D1F"/>
    {/* Stylized minimal car — roofline + body + wheels */}
    <path d="M6 19h20M9 19v-3.5l2.5-4.5h9l2.5 4.5V19" stroke="white" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
    <circle cx="10.5" cy="19.5" r="1.8" fill="#1D1D1F" stroke="white" strokeWidth="1.5"/>
    <circle cx="21.5" cy="19.5" r="1.8" fill="#1D1D1F" stroke="white" strokeWidth="1.5"/>
    {/* Windshield highlight */}
    <path d="M12.5 14.5l1.5-2.5h4l1.5 2.5" stroke="white" strokeWidth="1.3" strokeLinecap="round" strokeOpacity="0.5"/>
  </svg>
)

export default function Navbar({ currentPage, onNavigate, isLoggedIn, onAuthClick, onLogout, isAdmin }: NavbarProps) {
  const { lang, setLang, t } = useLang()
  const [menuOpen, setMenuOpen] = useState(false)

  const nav = (p: Page, label: string) => (
    <button
      key={p}
      onClick={() => { onNavigate(p); setMenuOpen(false) }}
      className="text-sm transition-colors"
      style={{
        color: currentPage === p ? 'var(--primary)' : 'var(--foreground)',
        fontWeight: currentPage === p ? 500 : 400,
        opacity: currentPage === p ? 1 : 0.75,
      }}
    >
      {label}
    </button>
  )

  return (
    <nav
      className="sticky top-0 z-50"
      style={{
        background: 'var(--nav-blur)',
        backdropFilter: 'saturate(180%) blur(20px)',
        WebkitBackdropFilter: 'saturate(180%) blur(20px)',
        borderBottom: '1px solid rgba(0,0,0,0.08)',
      }}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex items-center h-14 gap-8">
          {/* Logo */}
          <button onClick={() => onNavigate('home')} className="flex items-center gap-2.5 shrink-0">
            <RentoraLogo />
            <span className="font-semibold tracking-tight" style={{ fontSize: 17, color: 'var(--foreground)' }}>
              Rentora
            </span>
          </button>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-6 flex-1">
            {nav('home', t.nav.home)}
            {nav('fleet', t.nav.fleet)}
            {isLoggedIn && nav('dashboard', t.nav.dashboard)}
            {isAdmin && nav('admin', t.nav.admin)}
          </div>

          {/* Right */}
          <div className="hidden md:flex items-center gap-3 ml-auto">
            {/* Lang toggle */}
            <div
              className="flex rounded-full text-xs overflow-hidden"
              style={{ background: 'rgba(0,0,0,0.06)' }}
            >
              {(['en', 'zh'] as const).map(l => (
                <button
                  key={l}
                  onClick={() => setLang(l)}
                  className="px-3 py-1.5 font-medium transition-all"
                  style={{
                    background: lang === l ? 'white' : 'transparent',
                    color: lang === l ? 'var(--foreground)' : 'var(--muted-foreground)',
                    borderRadius: '999px',
                    margin: 2,
                    boxShadow: lang === l ? '0 1px 3px rgba(0,0,0,0.12)' : 'none',
                  }}
                >
                  {l === 'en' ? 'EN' : '中文'}
                </button>
              ))}
            </div>

            {isLoggedIn ? (
              <div className="flex items-center gap-2">
                <button
                  onClick={() => onNavigate('quote')}
                  className="text-sm px-4 py-1.5 rounded-full font-medium text-white transition-opacity hover:opacity-85"
                  style={{ background: 'var(--primary)' }}
                >
                  {t.nav.requestQuote}
                </button>
                <button
                  onClick={onLogout}
                  className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-black/5 transition-colors"
                  title={t.nav.logout}
                  style={{ color: 'var(--muted-foreground)' }}
                >
                  <LogOut size={16} />
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <button
                  onClick={onAuthClick}
                  className="text-sm font-medium transition-opacity hover:opacity-70"
                  style={{ color: 'var(--primary)' }}
                >
                  {t.nav.login}
                </button>
                <button
                  onClick={() => onNavigate('quote')}
                  className="text-sm px-4 py-1.5 rounded-full font-medium text-white transition-opacity hover:opacity-85"
                  style={{ background: 'var(--primary)' }}
                >
                  {t.nav.requestQuote}
                </button>
              </div>
            )}
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden ml-auto w-8 h-8 flex items-center justify-center rounded-full hover:bg-black/5 transition-colors"
            style={{ color: 'var(--foreground)' }}
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="md:hidden py-4 border-t flex flex-col gap-1" style={{ borderColor: 'var(--border)' }}>
            {[
              { p: 'home' as Page, label: t.nav.home },
              { p: 'fleet' as Page, label: t.nav.fleet },
              ...(isLoggedIn ? [{ p: 'dashboard' as Page, label: t.nav.dashboard }] : []),
              ...(isAdmin ? [{ p: 'admin' as Page, label: t.nav.admin }] : []),
            ].map(({ p, label }) => (
              <button
                key={p}
                onClick={() => { onNavigate(p); setMenuOpen(false) }}
                className="text-left px-2 py-2.5 rounded-xl text-sm hover:bg-black/5 transition-colors"
                style={{ color: 'var(--foreground)', fontWeight: currentPage === p ? 500 : 400 }}
              >
                {label}
              </button>
            ))}
            <div className="flex items-center gap-2 px-2 pt-3 border-t mt-2" style={{ borderColor: 'var(--border)' }}>
              {(['en', 'zh'] as const).map(l => (
                <button
                  key={l}
                  onClick={() => setLang(l)}
                  className="text-xs px-3 py-1.5 rounded-full font-medium border transition-colors"
                  style={{
                    borderColor: lang === l ? 'var(--primary)' : 'var(--border)',
                    color: lang === l ? 'var(--primary)' : 'var(--muted-foreground)',
                  }}
                >
                  {l === 'en' ? 'EN' : '中文'}
                </button>
              ))}
              <div className="ml-auto">
                {isLoggedIn ? (
                  <button onClick={onLogout} className="text-xs" style={{ color: 'var(--muted-foreground)' }}>
                    {t.nav.logout}
                  </button>
                ) : (
                  <button onClick={() => { onAuthClick(); setMenuOpen(false) }} className="text-xs" style={{ color: 'var(--primary)' }}>
                    {t.nav.login}
                  </button>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
