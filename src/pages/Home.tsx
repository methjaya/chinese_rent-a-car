import { useLang } from '../i18n'
import { vehicles } from '../data'
import { Car, Users, ArrowRight, Globe, Shield, MapPin, MessageCircle, Mail, Phone } from '../components/Icons'

type Page = 'home' | 'fleet' | 'quote' | 'dashboard' | 'admin'

interface HomeProps {
  onNavigate: (p: Page) => void
}

const categoryLabel: Record<string, { en: string; zh: string }> = {
  sedan: { en: 'Sedan', zh: '轿车' },
  suv: { en: 'SUV / 4WD', zh: 'SUV/四驱' },
  van: { en: 'Van', zh: '厢式车' },
  luxury: { en: 'Luxury', zh: '豪华车' },
}

export default function Home({ onNavigate }: HomeProps) {
  const { t, lang } = useLang()
  const featured = vehicles.slice(0, 3)

  return (
    <div className={lang === 'zh' ? 'zh' : ''}>
      {/* Hero */}
      <section className="relative overflow-hidden" style={{ background: '#1D1D1F', minHeight: '90vh' }}>
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1715525873402-a1f939144ce3?w=1800&h=1000&fit=crop&auto=format"
            alt="Sri Lanka scenic road"
            className="w-full h-full object-cover"
            style={{ opacity: 0.22 }}
          />
        </div>
        {/* Subtle radial glow */}
        <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse 70% 60% at 30% 60%, rgba(0,113,227,0.18) 0%, transparent 70%)' }} />

        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 pt-28 pb-24">
          <div className="max-w-2xl">
            <div
              className="inline-flex items-center gap-2 rounded-full text-xs font-medium px-3 py-1.5 mb-8"
              style={{ background: 'rgba(255,255,255,0.08)', color: 'rgba(255,255,255,0.6)', border: '1px solid rgba(255,255,255,0.12)' }}
            >
              <span className="w-1.5 h-1.5 rounded-full" style={{ background: '#30D158' }} />
              {lang === 'zh' ? '斯里兰卡高端租车平台' : 'Sri Lanka Premium Rentals'}
            </div>

            <h1
              className="text-white mb-6"
              style={{ fontSize: 'clamp(42px, 6vw, 72px)', fontWeight: 600, letterSpacing: '-0.04em', lineHeight: 1.06 }}
            >
              {lang === 'zh' ? (
                <>畅游斯里兰卡，<br />尽在掌控。</>
              ) : (
                <>Drive Sri Lanka,<br />Your Way.</>
              )}
            </h1>

            <p className="text-lg leading-relaxed mb-10" style={{ color: 'rgba(255,255,255,0.55)', maxWidth: 480 }}>
              {t.taglineSub}
            </p>

            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => onNavigate('fleet')}
                className="flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium text-white transition-opacity hover:opacity-85"
                style={{ background: 'var(--primary)' }}
              >
                {t.home.heroCta}
                <ArrowRight size={15} color="white" />
              </button>
              <button
                onClick={() => onNavigate('quote')}
                className="px-6 py-3 rounded-full text-sm font-medium transition-colors"
                style={{ background: 'rgba(255,255,255,0.08)', color: 'white', border: '1px solid rgba(255,255,255,0.15)' }}
              >
                {t.home.heroQuote}
              </button>
            </div>

            {/* Stats row */}
            <div className="flex gap-10 mt-16 pt-10" style={{ borderTop: '1px solid rgba(255,255,255,0.1)' }}>
              {[
                { val: '150+', label: lang === 'zh' ? '精选车型' : 'Vehicles' },
                { val: '5,000+', label: lang === 'zh' ? '满意旅客' : 'Travelers' },
                { val: '24/7', label: lang === 'zh' ? '全天候支持' : 'Support' },
                { val: '4.9', label: lang === 'zh' ? '平均评分' : 'Avg. rating' },
              ].map(s => (
                <div key={s.label}>
                  <div className="text-white font-semibold" style={{ fontSize: 22, letterSpacing: '-0.03em' }}>{s.val}</div>
                  <div className="text-xs mt-0.5" style={{ color: 'rgba(255,255,255,0.35)' }}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Featured vehicles */}
      <section className="py-24" style={{ background: 'var(--background)' }}>
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex items-end justify-between mb-12">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest mb-2" style={{ color: 'var(--primary)' }}>
                {lang === 'zh' ? '精选车型' : 'Featured'}
              </p>
              <h2 className="text-3xl font-semibold tracking-tight">{t.home.featuredTitle}</h2>
              <p className="text-sm mt-1.5" style={{ color: 'var(--muted-foreground)' }}>{t.home.featuredSub}</p>
            </div>
            <button
              onClick={() => onNavigate('fleet')}
              className="hidden sm:flex items-center gap-1.5 text-sm font-medium transition-opacity hover:opacity-70"
              style={{ color: 'var(--primary)' }}
            >
              {lang === 'zh' ? '查看全部' : 'View all'}
              <ArrowRight size={15} />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {featured.map(v => (
              <div
                key={v.id}
                onClick={() => onNavigate('fleet')}
                className="group rounded-2xl overflow-hidden cursor-pointer transition-all hover:shadow-xl hover:-translate-y-0.5"
                style={{ background: 'var(--card)', boxShadow: '0 1px 3px rgba(0,0,0,0.07)' }}
              >
                <div className="relative overflow-hidden" style={{ height: 220, background: '#E8E8ED' }}>
                  <img
                    src={v.image}
                    alt={v.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.2) 0%, transparent 50%)' }} />
                  <span
                    className="absolute top-3 left-3 text-xs font-medium px-2.5 py-1 rounded-full"
                    style={{ background: 'rgba(0,0,0,0.55)', color: 'white', backdropFilter: 'blur(8px)' }}
                  >
                    {lang === 'zh' ? categoryLabel[v.category].zh : categoryLabel[v.category].en}
                  </span>
                </div>
                <div className="p-5">
                  <h3 className="font-semibold text-base tracking-tight mb-1">{v.name}</h3>
                  <p className="text-sm mb-4 leading-relaxed" style={{ color: 'var(--muted-foreground)' }}>
                    {lang === 'zh' ? v.descriptionZh : v.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-xs" style={{ color: 'var(--muted-foreground)' }}>{t.fleet.from} </span>
                      <span className="font-semibold text-lg tracking-tight" style={{ color: 'var(--primary)' }}>
                        LKR {v.pricePerDay.toLocaleString()}
                      </span>
                      <span className="text-xs" style={{ color: 'var(--muted-foreground)' }}>{t.fleet.perDay}</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-xs" style={{ color: 'var(--muted-foreground)' }}>
                      <Users size={13} />
                      {v.seats} {t.fleet.seats}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-24" style={{ background: 'var(--card)' }}>
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="max-w-lg mb-16">
            <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: 'var(--primary)' }}>
              {lang === 'zh' ? '流程' : 'Process'}
            </p>
            <h2 className="text-3xl font-semibold tracking-tight">{t.home.howTitle}</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-px" style={{ background: 'var(--border)' }}>
            {[
              { icon: Car, title: t.home.step1, desc: t.home.step1Desc, num: '01' },
              { icon: MessageCircle, title: t.home.step2, desc: t.home.step2Desc, num: '02' },
              { icon: MapPin, title: t.home.step3, desc: t.home.step3Desc, num: '03' },
            ].map(({ icon: Icon, title, desc, num }) => (
              <div key={num} className="relative p-10" style={{ background: 'var(--card)' }}>
                <div
                  className="text-xs font-semibold mb-8 tabular-nums"
                  style={{ color: 'var(--muted-foreground)', letterSpacing: '0.05em' }}
                >
                  {num}
                </div>
                <div className="w-10 h-10 rounded-2xl flex items-center justify-center mb-5" style={{ background: 'var(--muted)' }}>
                  <Icon size={18} color="var(--primary)" />
                </div>
                <h3 className="text-base font-semibold mb-2 tracking-tight">{title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--muted-foreground)' }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust */}
      <section className="py-24" style={{ background: 'var(--background)' }}>
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-semibold tracking-tight">{t.home.trustTitle}</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { Icon: Globe, title: t.home.trust1, desc: t.home.trust1Desc },
              { Icon: Car, title: t.home.trust2, desc: t.home.trust2Desc },
              { Icon: MapPin, title: t.home.trust3, desc: t.home.trust3Desc },
              { Icon: Shield, title: t.home.trust4, desc: t.home.trust4Desc },
            ].map(({ Icon, title, desc }) => (
              <div
                key={title}
                className="p-7 rounded-2xl"
                style={{ background: 'var(--card)', boxShadow: '0 1px 3px rgba(0,0,0,0.06)' }}
              >
                <div className="w-9 h-9 rounded-xl flex items-center justify-center mb-4" style={{ background: 'rgba(0,113,227,0.08)' }}>
                  <Icon size={17} color="var(--primary)" />
                </div>
                <h4 className="font-semibold text-sm mb-1.5 tracking-tight">{title}</h4>
                <p className="text-xs leading-relaxed" style={{ color: 'var(--muted-foreground)' }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact channels */}
      <section className="py-24" style={{ background: '#1D1D1F' }}>
        <div className="max-w-7xl mx-auto px-5 sm:px-8 text-center">
          <h2
            className="text-white font-semibold tracking-tight mb-4"
            style={{ fontSize: 'clamp(28px, 4vw, 44px)', letterSpacing: '-0.03em' }}
          >
            {t.home.channelTitle}
          </h2>
          <p className="text-sm mb-12 max-w-md mx-auto" style={{ color: 'rgba(255,255,255,0.45)' }}>
            {t.home.channelDesc}
          </p>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 max-w-3xl mx-auto mb-12">
            {[
              { Icon: MessageCircle, label: t.home.wechat, sub: 'RentoraLK' },
              { Icon: Phone, label: t.home.whatsapp, sub: '+94 11 234 5678' },
              { Icon: Mail, label: t.home.email, sub: 'bookings@rentora.lk' },
              { Icon: Phone, label: t.home.phone, sub: '+94 11 234 5678' },
            ].map(({ Icon, label, sub }) => (
              <div
                key={label}
                className="flex flex-col items-center gap-2 p-5 rounded-2xl cursor-pointer transition-colors"
                style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)' }}
              >
                <Icon size={20} color="rgba(255,255,255,0.5)" />
                <span className="text-sm font-medium text-white">{label}</span>
                <span className="text-xs" style={{ color: 'rgba(255,255,255,0.3)' }}>{sub}</span>
              </div>
            ))}
          </div>

          <button
            onClick={() => onNavigate('quote')}
            className="px-8 py-3.5 rounded-full text-sm font-medium text-white transition-opacity hover:opacity-85"
            style={{ background: 'var(--primary)' }}
          >
            {t.nav.requestQuote}
          </button>
        </div>
      </section>
    </div>
  )
}
