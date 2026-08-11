import { useLang } from '../i18n'
import { Mail, Phone, MapPin, MessageCircle } from './Icons'

type Page = 'home' | 'fleet' | 'quote' | 'dashboard' | 'admin'

interface FooterProps {
  onNavigate: (p: Page) => void
}

export default function Footer({ onNavigate }: FooterProps) {
  const { t, lang } = useLang()

  return (
    <footer
      className={lang === 'zh' ? 'zh' : ''}
      style={{ background: '#1D1D1F', color: 'rgba(255,255,255,0.6)' }}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
                <rect width="32" height="32" rx="9" fill="white" fillOpacity="0.12"/>
                <path d="M6 19h20M9 19v-3.5l2.5-4.5h9l2.5 4.5V19" stroke="white" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
                <circle cx="10.5" cy="19.5" r="1.8" fill="transparent" stroke="white" strokeWidth="1.5"/>
                <circle cx="21.5" cy="19.5" r="1.8" fill="transparent" stroke="white" strokeWidth="1.5"/>
              </svg>
              <span className="font-semibold text-white" style={{ letterSpacing: '-0.02em' }}>Rentora</span>
            </div>
            <p className="text-sm leading-relaxed">{t.footer.tagline}</p>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-widest mb-4 text-white opacity-40">
              {t.footer.quickLinks}
            </h4>
            <div className="flex flex-col gap-2.5">
              {[
                { p: 'home' as Page, label: t.nav.home },
                { p: 'fleet' as Page, label: t.nav.fleet },
                { p: 'quote' as Page, label: t.nav.requestQuote },
              ].map(({ p, label }) => (
                <button
                  key={p}
                  onClick={() => onNavigate(p)}
                  className="text-sm text-left hover:text-white transition-colors"
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-widest mb-4 text-white opacity-40">
              {t.footer.contact}
            </h4>
            <div className="flex flex-col gap-3 text-sm">
              <div className="flex items-start gap-2.5">
                <MapPin size={15} className="mt-0.5 shrink-0 opacity-50" />
                <span>{t.footer.address}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone size={15} className="shrink-0 opacity-50" />
                <span>{t.footer.phone}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail size={15} className="shrink-0 opacity-50" />
                <span>{t.footer.email}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <MessageCircle size={15} className="shrink-0 opacity-50" />
                <span>{t.footer.wechat}</span>
              </div>
            </div>
          </div>
        </div>

        <div
          className="mt-12 pt-6 text-xs text-center"
          style={{ borderTop: '1px solid rgba(255,255,255,0.08)', color: 'rgba(255,255,255,0.25)' }}
        >
          &copy; {t.footer.copyright}
        </div>
      </div>
    </footer>
  )
}
