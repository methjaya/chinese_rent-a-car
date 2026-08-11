import { useState } from 'react'
import { useLang } from '../i18n'
import { adminQuotes, vehicles, type QuoteStatus, type QuoteRequest } from '../data'
import { X, Plus, MessageCircle, ChevronRight, Bell, Settings } from '../components/Icons'
import MessageThread from '../components/MessageThread'

const statusConfig: Record<QuoteStatus, { label: string; labelZh: string; bg: string; text: string }> = {
  new:         { label: 'New',          labelZh: '新申请',   bg: 'rgba(0,113,227,0.1)',    text: '#0071E3' },
  contacted:   { label: 'In Review',   labelZh: '审核中',   bg: 'rgba(100,116,139,0.08)', text: '#6B7280' },
  quoted:      { label: 'Quoted',      labelZh: '已报价',   bg: 'rgba(139,92,246,0.1)',   text: '#7C3AED' },
  negotiating: { label: 'Negotiating', labelZh: '协商中',   bg: 'rgba(245,158,11,0.1)',   text: '#D97706' },
  accepted:    { label: 'Accepted',    labelZh: '已接受',   bg: 'rgba(16,185,129,0.1)',   text: '#059669' },
  confirmed:   { label: 'Confirmed',   labelZh: '已确认',   bg: 'rgba(16,185,129,0.12)',  text: '#047857' },
  rejected:    { label: 'Declined',    labelZh: '已拒绝',   bg: 'rgba(239,68,68,0.08)',   text: '#DC2626' },
  closed:      { label: 'Closed',      labelZh: '已关闭',   bg: 'rgba(100,116,139,0.06)', text: '#9CA3AF' },
}

const channelLabel: Record<string, { short: string }> = {
  wechat: { short: 'WeChat' },
  whatsapp: { short: 'WhatsApp' },
  email: { short: 'Email' },
}

export default function AdminDashboard() {
  const { t, lang } = useLang()
  const [tab, setTab] = useState<'quotes' | 'fleet'>('quotes')
  const [selected, setSelected] = useState<QuoteRequest | null>(null)
  const [quotes, setQuotes] = useState(adminQuotes)
  const [threadOpen, setThreadOpen] = useState(false)

  const statusOptions: QuoteStatus[] = ['new', 'contacted', 'quoted', 'negotiating', 'accepted', 'confirmed', 'rejected', 'closed']
  const t_status = (s: QuoteStatus) => lang === 'zh' ? statusConfig[s].labelZh : statusConfig[s].label

  const updateStatus = (id: string, status: QuoteStatus) => {
    setQuotes(qs => qs.map(q => q.id === id ? { ...q, status } : q))
    if (selected?.id === id) setSelected(s => s ? { ...s, status } : s)
  }

  const stats = [
    { label: lang === 'zh' ? '总申请数' : 'Total requests', value: String(quotes.length) },
    { label: lang === 'zh' ? '今日新增' : 'New today', value: String(quotes.filter(q => q.status === 'new').length) },
    { label: lang === 'zh' ? '已确认' : 'Confirmed', value: String(quotes.filter(q => q.status === 'confirmed').length) },
    { label: lang === 'zh' ? '预估收入' : 'Est. revenue', value: 'LKR ' + quotes.filter(q => q.quotedPrice).reduce((s, q) => s + (q.quotedPrice || 0), 0).toLocaleString() },
  ]

  return (
    <div className={lang === 'zh' ? 'zh' : ''} style={{ background: 'var(--background)', minHeight: '100vh' }}>
      {/* Top bar */}
      <div
        className="sticky top-0 z-40 px-5 sm:px-8"
        style={{
          background: 'var(--nav-blur)',
          backdropFilter: 'saturate(180%) blur(20px)',
          borderBottom: '1px solid rgba(0,0,0,0.07)',
        }}
      >
        <div className="max-w-screen-xl mx-auto flex items-center h-14 gap-4">
          <div className="flex-1">
            <h1 className="text-sm font-semibold tracking-tight">{t.admin.title}</h1>
            <p className="text-xs" style={{ color: 'var(--muted-foreground)' }}>
              {lang === 'zh' ? '2026年8月11日' : 'August 11, 2026'}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-black/5 transition-colors" style={{ color: 'var(--muted-foreground)' }}>
              <Bell size={16} />
            </button>
            <button className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-black/5 transition-colors" style={{ color: 'var(--muted-foreground)' }}>
              <Settings size={16} />
            </button>
            <div className="w-7 h-7 rounded-full flex items-center justify-center text-white text-xs font-semibold ml-1" style={{ background: 'var(--primary)' }}>
              A
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-screen-xl mx-auto px-5 sm:px-8 py-8">
        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {stats.map(s => (
            <div
              key={s.label}
              className="rounded-2xl p-5"
              style={{ background: 'var(--card)', boxShadow: '0 1px 2px rgba(0,0,0,0.06)' }}
            >
              <div className="text-2xl font-semibold tracking-tight mb-1" style={{ color: 'var(--primary)', letterSpacing: '-0.03em' }}>
                {s.value}
              </div>
              <div className="text-xs" style={{ color: 'var(--muted-foreground)' }}>{s.label}</div>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex gap-4 mb-6" style={{ borderBottom: '1px solid var(--border)' }}>
          {([['quotes', t.admin.quotes], ['fleet', t.admin.fleet]] as const).map(([key, label]) => (
            <button
              key={key}
              onClick={() => setTab(key)}
              className="pb-3 text-sm font-medium border-b-2 transition-colors -mb-px"
              style={{
                borderColor: tab === key ? 'var(--primary)' : 'transparent',
                color: tab === key ? 'var(--primary)' : 'var(--muted-foreground)',
              }}
            >
              {label}
            </button>
          ))}
        </div>

        {tab === 'quotes' && (
          <div className="flex gap-6 items-start">
            {/* Table */}
            <div className="flex-1 min-w-0 rounded-2xl overflow-hidden" style={{ background: 'var(--card)', boxShadow: '0 1px 2px rgba(0,0,0,0.06)' }}>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr style={{ borderBottom: '1px solid var(--border)' }}>
                      {[t.admin.table.id, t.admin.table.customer, t.admin.table.vehicle, t.admin.table.dates, t.admin.table.channel, t.admin.table.status, ''].map((h, i) => (
                        <th
                          key={i}
                          className="text-left px-5 py-3.5 text-xs font-medium"
                          style={{ color: 'var(--muted-foreground)' }}
                        >
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {quotes.map((q, i) => {
                      const cfg = statusConfig[q.status]
                      const isSelected = selected?.id === q.id
                      return (
                        <tr
                          key={q.id}
                          onClick={() => { setSelected(isSelected ? null : q); setThreadOpen(false) }}
                          className="cursor-pointer transition-colors"
                          style={{
                            borderTop: i > 0 ? '1px solid var(--border)' : 'none',
                            background: isSelected ? 'rgba(0,113,227,0.04)' : 'transparent',
                          }}
                          onMouseEnter={e => { if (!isSelected) (e.currentTarget as HTMLTableRowElement).style.background = 'var(--muted)' }}
                          onMouseLeave={e => { if (!isSelected) (e.currentTarget as HTMLTableRowElement).style.background = 'transparent' }}
                        >
                          <td className="px-5 py-3.5">
                            <span className="text-xs font-mono" style={{ color: 'var(--muted-foreground)' }}>{q.id}</span>
                          </td>
                          <td className="px-5 py-3.5">
                            <div className="font-medium text-sm">{q.customer}</div>
                            <div className="text-xs" style={{ color: 'var(--muted-foreground)' }}>{q.nationality}</div>
                          </td>
                          <td className="px-5 py-3.5 text-xs max-w-[130px]">
                            <div className="truncate">{q.vehicleName}</div>
                          </td>
                          <td className="px-5 py-3.5 text-xs whitespace-nowrap" style={{ color: 'var(--muted-foreground)' }}>
                            {q.pickupDate}<br />{q.returnDate}
                          </td>
                          <td className="px-5 py-3.5 text-xs" style={{ color: 'var(--muted-foreground)' }}>
                            {channelLabel[q.channel].short}
                          </td>
                          <td className="px-5 py-3.5">
                            <span
                              className="text-xs font-medium px-2.5 py-0.5 rounded-full whitespace-nowrap"
                              style={{ background: cfg.bg, color: cfg.text }}
                            >
                              {t_status(q.status)}
                            </span>
                          </td>
                          <td className="px-5 py-3.5">
                            <ChevronRight size={14} color="var(--muted-foreground)" />
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Detail panel */}
            {selected && (
              <div className="w-80 shrink-0 flex flex-col gap-4">
                {/* Info card */}
                <div
                  className="rounded-2xl overflow-hidden"
                  style={{ background: 'var(--card)', boxShadow: '0 1px 2px rgba(0,0,0,0.06)' }}
                >
                  <div className="px-5 pt-5 pb-4 flex items-center justify-between border-b" style={{ borderColor: 'var(--border)' }}>
                    <span className="text-xs font-mono" style={{ color: 'var(--muted-foreground)' }}>{selected.id}</span>
                    <button
                      onClick={() => setSelected(null)}
                      className="w-6 h-6 rounded-full flex items-center justify-center hover:bg-muted"
                      style={{ color: 'var(--muted-foreground)' }}
                    >
                      <X size={12} />
                    </button>
                  </div>

                  <div className="px-5 py-4 flex flex-col gap-3">
                    {[
                      [lang === 'zh' ? '客户' : 'Customer', `${selected.customer} · ${selected.nationality}`],
                      [lang === 'zh' ? '车型' : 'Vehicle', selected.vehicleName],
                      [lang === 'zh' ? '日期' : 'Dates', `${selected.pickupDate} – ${selected.returnDate}`],
                      [lang === 'zh' ? '地点' : 'Location', selected.pickupLocation],
                      [lang === 'zh' ? '联系方式' : 'Contact', `${channelLabel[selected.channel].short}: ${selected.channelId}`],
                    ].map(([k, v]) => (
                      <div key={k}>
                        <div className="text-xs mb-0.5" style={{ color: 'var(--muted-foreground)' }}>{k}</div>
                        <div className="text-sm font-medium break-all">{v}</div>
                      </div>
                    ))}

                    {selected.quotedPrice && (
                      <div className="pt-3 mt-1" style={{ borderTop: '1px solid var(--border)' }}>
                        <div className="text-xs mb-0.5" style={{ color: 'var(--muted-foreground)' }}>
                          {lang === 'zh' ? '当前报价' : 'Current quote'}
                        </div>
                        <div
                          className="font-semibold tracking-tight"
                          style={{ fontSize: 22, color: 'var(--primary)', letterSpacing: '-0.03em' }}
                        >
                          LKR {selected.quotedPrice.toLocaleString()}
                        </div>
                      </div>
                    )}

                    {selected.notes && (
                      <div className="pt-3" style={{ borderTop: '1px solid var(--border)' }}>
                        <div className="text-xs mb-1" style={{ color: 'var(--muted-foreground)' }}>
                          {lang === 'zh' ? '备注' : 'Notes'}
                        </div>
                        <div className="text-sm">{selected.notes}</div>
                      </div>
                    )}
                  </div>

                  <div className="px-5 pb-5 flex flex-col gap-2.5 border-t pt-4" style={{ borderColor: 'var(--border)' }}>
                    <label className="text-xs font-medium" style={{ color: 'var(--muted-foreground)' }}>
                      {t.admin.updateStatus}
                    </label>
                    <select
                      className="rounded-xl border px-3 py-2 text-sm outline-none"
                      style={{ borderColor: 'var(--border)', background: 'var(--background)', color: 'var(--foreground)', fontFamily: 'inherit' }}
                      value={selected.status}
                      onChange={e => updateStatus(selected.id, e.target.value as QuoteStatus)}
                    >
                      {statusOptions.map(s => (
                        <option key={s} value={s}>{t_status(s)}</option>
                      ))}
                    </select>
                    <button
                      className="w-full py-2.5 rounded-full text-xs font-medium text-white transition-opacity hover:opacity-85"
                      style={{ background: 'var(--primary)' }}
                    >
                      {t.admin.sendQuote}
                    </button>

                    {/* Negotiation thread toggle */}
                    <button
                      onClick={() => setThreadOpen(!threadOpen)}
                      className="w-full py-2.5 rounded-full text-xs font-medium border flex items-center justify-center gap-2 transition-colors hover:bg-muted"
                      style={{
                        borderColor: selected.status === 'negotiating' ? '#D97706' : 'var(--border)',
                        color: selected.status === 'negotiating' ? '#D97706' : 'var(--muted-foreground)',
                      }}
                    >
                      <MessageCircle size={13} color={selected.status === 'negotiating' ? '#D97706' : 'var(--muted-foreground)'} />
                      {lang === 'zh' ? '协商记录' : 'Negotiation thread'}
                      {selected.status === 'negotiating' && (
                        <span className="w-1.5 h-1.5 rounded-full" style={{ background: '#D97706' }} />
                      )}
                    </button>
                  </div>
                </div>

                {/* Inline thread */}
                {threadOpen && (
                  <div
                    className="rounded-2xl overflow-hidden"
                    style={{ background: 'var(--card)', boxShadow: '0 1px 2px rgba(0,0,0,0.06)' }}
                  >
                    <MessageThread quoteId={selected.id} isAdmin={true} />
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {tab === 'fleet' && (
          <div>
            <div className="flex justify-end mb-5">
              <button
                className="flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium text-white transition-opacity hover:opacity-85"
                style={{ background: 'var(--primary)' }}
              >
                <Plus size={14} color="white" />
                {t.admin.addVehicle}
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {vehicles.map(v => (
                <div
                  key={v.id}
                  className="rounded-2xl overflow-hidden"
                  style={{ background: 'var(--card)', boxShadow: '0 1px 2px rgba(0,0,0,0.06)' }}
                >
                  <div className="overflow-hidden" style={{ height: 180, background: '#E8E8ED' }}>
                    <img src={v.image} alt={v.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="p-5">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className="font-semibold text-sm tracking-tight">{v.name}</h3>
                        <p className="text-xs mt-0.5" style={{ color: 'var(--muted-foreground)' }}>
                          {v.seats} {lang === 'zh' ? '座' : 'seats'} · {v.category}
                        </p>
                      </div>
                      <div className="text-right">
                        <div className="font-semibold tracking-tight" style={{ color: 'var(--primary)', letterSpacing: '-0.02em' }}>
                          LKR {v.pricePerDay.toLocaleString()}
                        </div>
                        <div className="text-xs" style={{ color: 'var(--muted-foreground)' }}>
                          {lang === 'zh' ? '/天' : '/day'}
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-2 pt-3" style={{ borderTop: '1px solid var(--border)' }}>
                      <button
                        className="flex-1 py-2 rounded-full text-xs font-medium border transition-colors hover:bg-muted"
                        style={{ borderColor: 'var(--border)', color: 'var(--foreground)' }}
                      >
                        {lang === 'zh' ? '编辑' : 'Edit'}
                      </button>
                      <button
                        className="flex-1 py-2 rounded-full text-xs font-medium text-white transition-opacity hover:opacity-85"
                        style={{ background: 'var(--primary)' }}
                      >
                        {lang === 'zh' ? '查看报价' : 'Quotes'}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
