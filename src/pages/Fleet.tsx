import { useState } from 'react'
import { useLang } from '../i18n'
import { vehicles, type VehicleCategory } from '../data'
import { Users, X, ArrowRight, Shield } from '../components/Icons'

type Page = 'home' | 'fleet' | 'quote' | 'dashboard' | 'admin'

interface FleetProps {
  onNavigate: (p: Page) => void
}

const categoryLabel: Record<VehicleCategory, { en: string; zh: string }> = {
  sedan: { en: 'Sedan / Hybrid', zh: '轿车/混动' },
  suv: { en: 'SUV / 4WD', zh: 'SUV/四驱' },
  van: { en: 'Van / Group', zh: '厢式/团体' },
  luxury: { en: 'Luxury', zh: '豪华车' },
}

export default function Fleet({ onNavigate }: FleetProps) {
  const { t, lang } = useLang()
  const [filter, setFilter] = useState<VehicleCategory | 'all'>('all')
  const [selected, setSelected] = useState<string | null>(null)

  const filtered = filter === 'all' ? vehicles : vehicles.filter(v => v.category === filter)
  const selectedVehicle = vehicles.find(v => v.id === selected)

  const filters: { key: VehicleCategory | 'all'; label: string }[] = [
    { key: 'all', label: t.fleet.filterAll },
    { key: 'sedan', label: t.fleet.filterSedan },
    { key: 'suv', label: t.fleet.filterSuv },
    { key: 'van', label: t.fleet.filterVan },
    { key: 'luxury', label: t.fleet.filterLuxury },
  ]

  return (
    <div className={lang === 'zh' ? 'zh' : ''} style={{ background: 'var(--background)', minHeight: '100vh' }}>
      {/* Header */}
      <div className="py-16 px-5 sm:px-8" style={{ background: '#1D1D1F' }}>
        <div className="max-w-7xl mx-auto">
          <h1
            className="text-white font-semibold tracking-tight mb-2"
            style={{ fontSize: 'clamp(32px, 5vw, 52px)', letterSpacing: '-0.04em' }}
          >
            {t.fleet.title}
          </h1>
          <p className="text-sm" style={{ color: 'rgba(255,255,255,0.45)' }}>{t.fleet.sub}</p>
        </div>
      </div>

      {/* Filter bar */}
      <div
        className="sticky top-14 z-40"
        style={{
          background: 'var(--nav-blur)',
          backdropFilter: 'saturate(180%) blur(20px)',
          WebkitBackdropFilter: 'saturate(180%) blur(20px)',
          borderBottom: '1px solid rgba(0,0,0,0.07)',
        }}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex gap-1 py-2.5 overflow-x-auto">
            {filters.map(f => (
              <button
                key={f.key}
                onClick={() => setFilter(f.key)}
                className="shrink-0 px-4 py-1.5 rounded-full text-sm font-medium transition-all"
                style={
                  filter === f.key
                    ? { background: 'var(--primary)', color: 'white' }
                    : { color: 'var(--muted-foreground)', background: 'transparent' }
                }
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Grid */}
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map(v => (
            <div
              key={v.id}
              onClick={() => setSelected(v.id)}
              className="group rounded-2xl overflow-hidden cursor-pointer transition-all hover:shadow-xl hover:-translate-y-0.5"
              style={{
                background: 'var(--card)',
                boxShadow: selected === v.id
                  ? '0 0 0 2px var(--primary), 0 8px 24px rgba(0,0,0,0.1)'
                  : '0 1px 3px rgba(0,0,0,0.07)',
              }}
            >
              <div className="relative overflow-hidden" style={{ height: 220, background: '#E8E8ED' }}>
                <img
                  src={v.image}
                  alt={v.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.15) 0%, transparent 50%)' }} />
                <div className="absolute top-3 left-3 flex gap-2">
                  <span
                    className="text-xs font-medium px-2.5 py-1 rounded-full"
                    style={{ background: 'rgba(0,0,0,0.5)', color: 'white', backdropFilter: 'blur(8px)' }}
                  >
                    {lang === 'zh' ? categoryLabel[v.category].zh : categoryLabel[v.category].en}
                  </span>
                </div>
                {v.withDriver && (
                  <div className="absolute bottom-3 right-3">
                    <span
                      className="text-xs font-medium px-2 py-1 rounded-full flex items-center gap-1"
                      style={{ background: 'rgba(0,0,0,0.45)', color: 'rgba(255,255,255,0.85)', backdropFilter: 'blur(8px)' }}
                    >
                      <Shield size={10} color="rgba(255,255,255,0.7)" />
                      {lang === 'zh' ? '可配司机' : 'Driver avail.'}
                    </span>
                  </div>
                )}
              </div>

              <div className="p-5">
                <h3 className="font-semibold text-base tracking-tight mb-1">{v.name}</h3>
                <p className="text-sm mb-4 leading-relaxed" style={{ color: 'var(--muted-foreground)' }}>
                  {lang === 'zh' ? v.descriptionZh : v.description}
                </p>

                <div className="flex flex-wrap gap-1.5 mb-4">
                  {v.features.slice(0, 4).map(f => (
                    <span
                      key={f}
                      className="text-xs px-2 py-0.5 rounded-full"
                      style={{ background: 'var(--muted)', color: 'var(--muted-foreground)' }}
                    >
                      {f}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between pt-4" style={{ borderTop: '1px solid var(--border)' }}>
                  <div>
                    <span className="text-xs" style={{ color: 'var(--muted-foreground)' }}>{t.fleet.from} </span>
                    <span className="font-semibold text-xl tracking-tight" style={{ color: 'var(--primary)' }}>
                      LKR {v.pricePerDay.toLocaleString()}
                    </span>
                    <span className="text-xs" style={{ color: 'var(--muted-foreground)' }}>{t.fleet.perDay}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs" style={{ color: 'var(--muted-foreground)' }}>
                    <Users size={13} />
                    {v.seats}
                  </div>
                </div>

                <button
                  onClick={e => { e.stopPropagation(); onNavigate('quote') }}
                  className="mt-4 w-full py-2.5 rounded-full text-sm font-medium text-white transition-opacity hover:opacity-85"
                  style={{ background: 'var(--primary)' }}
                >
                  {t.fleet.requestQuote}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Detail sheet */}
      {selectedVehicle && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4"
          style={{ background: 'rgba(0,0,0,0.4)', backdropFilter: 'blur(8px)' }}
          onClick={() => setSelected(null)}
        >
          <div
            className="w-full max-w-lg rounded-2xl overflow-hidden shadow-2xl"
            style={{ background: 'var(--card)' }}
            onClick={e => e.stopPropagation()}
          >
            <div className="relative" style={{ height: 240, background: '#E8E8ED' }}>
              <img src={selectedVehicle.image} alt={selectedVehicle.name} className="w-full h-full object-cover" />
              <button
                onClick={() => setSelected(null)}
                className="absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center transition-colors"
                style={{ background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(8px)', color: 'white' }}
              >
                <X size={14} color="white" />
              </button>
            </div>
            <div className="p-6">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h2 className="text-xl font-semibold tracking-tight">{selectedVehicle.name}</h2>
                  <p className="text-sm mt-1" style={{ color: 'var(--muted-foreground)' }}>
                    {lang === 'zh' ? selectedVehicle.descriptionZh : selectedVehicle.description}
                  </p>
                </div>
                <div className="text-right shrink-0 ml-4">
                  <div className="text-2xl font-semibold tracking-tight" style={{ color: 'var(--primary)' }}>
                    LKR {selectedVehicle.pricePerDay.toLocaleString()}
                  </div>
                  <div className="text-xs" style={{ color: 'var(--muted-foreground)' }}>{t.fleet.perDay}</div>
                </div>
              </div>

              <div className="flex items-center gap-3 mb-5 text-sm" style={{ color: 'var(--muted-foreground)' }}>
                <span className="flex items-center gap-1.5"><Users size={14} /> {selectedVehicle.seats} {t.fleet.seats}</span>
                <span style={{ color: 'var(--border)' }}>|</span>
                <span>{selectedVehicle.withDriver ? t.fleet.withDriver : t.fleet.noDriver}</span>
              </div>

              <div className="flex flex-wrap gap-2 mb-6">
                {selectedVehicle.features.map(f => (
                  <span key={f} className="text-xs px-3 py-1 rounded-full border" style={{ borderColor: 'var(--border)' }}>
                    {f}
                  </span>
                ))}
              </div>

              <button
                onClick={() => { setSelected(null); onNavigate('quote') }}
                className="w-full py-3 rounded-full text-sm font-medium text-white flex items-center justify-center gap-2 transition-opacity hover:opacity-85"
                style={{ background: 'var(--primary)' }}
              >
                {t.fleet.requestQuote}
                <ArrowRight size={15} color="white" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
