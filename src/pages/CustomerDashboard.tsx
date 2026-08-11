import { useState } from 'react'
import { useLang } from '../i18n'
import { adminQuotes, type QuoteStatus } from '../data'
import { ArrowRight, MessageCircle, CreditCard, X } from '../components/Icons'
import MessageThread from '../components/MessageThread'

type Page = 'home' | 'fleet' | 'quote' | 'dashboard' | 'admin'

interface DashboardProps {
  onNavigate: (p: Page) => void
}

const statusConfig: Record<QuoteStatus, { label: string; labelZh: string; bg: string; text: string }> = {
  new:         { label: 'Submitted',       labelZh: '已提交',    bg: 'rgba(0,113,227,0.08)',   text: '#0071E3' },
  contacted:   { label: 'In Review',       labelZh: '审核中',    bg: 'rgba(100,116,139,0.08)', text: '#475569' },
  quoted:      { label: 'Quote Ready',     labelZh: '报价已发',  bg: 'rgba(139,92,246,0.1)',   text: '#7C3AED' },
  negotiating: { label: 'Negotiating',     labelZh: '协商中',    bg: 'rgba(245,158,11,0.1)',   text: '#D97706' },
  accepted:    { label: 'Accepted',        labelZh: '已接受',    bg: 'rgba(16,185,129,0.1)',   text: '#059669' },
  confirmed:   { label: 'Confirmed',       labelZh: '已确认',    bg: 'rgba(16,185,129,0.12)',  text: '#047857' },
  rejected:    { label: 'Declined',        labelZh: '已拒绝',    bg: 'rgba(239,68,68,0.08)',   text: '#DC2626' },
  closed:      { label: 'Closed',          labelZh: '已关闭',    bg: 'rgba(100,116,139,0.08)', text: '#6B7280' },
}

const channelLabel: Record<string, string> = {
  wechat: 'WeChat', whatsapp: 'WhatsApp', email: 'Email',
}

export default function CustomerDashboard({ onNavigate }: DashboardProps) {
  const { lang } = useLang()
  const [activeThread, setActiveThread] = useState<string | null>(null)

  const myQuotes = adminQuotes.slice(0, 3)

  const t_status = (s: QuoteStatus) => lang === 'zh' ? statusConfig[s].labelZh : statusConfig[s].label

  return (
    <div className={lang === 'zh' ? 'zh' : ''} style={{ background: 'var(--background)', minHeight: '100vh' }}>
      {/* Header */}
      <div className="py-14 px-5 sm:px-8" style={{ background: '#1D1D1F' }}>
        <div className="max-w-5xl mx-auto">
          <p className="text-xs font-medium uppercase tracking-widest mb-3" style={{ color: 'rgba(255,255,255,0.35)' }}>
            {lang === 'zh' ? '我的账户' : 'My Account'}
          </p>
          <h1
            className="text-white font-semibold tracking-tight mb-1.5"
            style={{ fontSize: 36, letterSpacing: '-0.04em' }}
          >
            {lang === 'zh' ? '我的报价申请' : 'My Quote Requests'}
          </h1>
          <p className="text-sm" style={{ color: 'rgba(255,255,255,0.4)' }}>chen.wei@example.com</p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-5 sm:px-8 py-10">
        <div className="flex items-center justify-between mb-6">
          <span className="text-sm" style={{ color: 'var(--muted-foreground)' }}>
            {myQuotes.length} {lang === 'zh' ? '个申请' : 'requests'}
          </span>
          <button
            onClick={() => onNavigate('quote')}
            className="flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium text-white transition-opacity hover:opacity-85"
            style={{ background: 'var(--primary)' }}
          >
            {lang === 'zh' ? '新申请' : 'New request'}
            <ArrowRight size={14} color="white" />
          </button>
        </div>

        <div className="flex flex-col gap-4">
          {myQuotes.map(q => {
            const cfg = statusConfig[q.status]
            const nights = q.pickupDate && q.returnDate
              ? Math.round((new Date(q.returnDate).getTime() - new Date(q.pickupDate).getTime()) / 86400000)
              : 0
            const isNegotiating = q.status === 'negotiating'
            const threadOpen = activeThread === q.id

            return (
              <div
                key={q.id}
                className="rounded-2xl overflow-hidden transition-shadow hover:shadow-md"
                style={{ background: 'var(--card)', boxShadow: '0 1px 3px rgba(0,0,0,0.07)' }}
              >
                <div className="p-5 sm:p-6">
                  <div className="flex items-start justify-between gap-4 flex-wrap">
                    <div className="flex-1">
                      <div className="flex items-center gap-2.5 mb-2 flex-wrap">
                        <span className="text-xs font-mono" style={{ color: 'var(--muted-foreground)' }}>{q.id}</span>
                        <span
                          className="text-xs font-medium px-2.5 py-0.5 rounded-full"
                          style={{ background: cfg.bg, color: cfg.text }}
                        >
                          {t_status(q.status)}
                        </span>
                        {isNegotiating && (
                          <span className="text-xs font-medium px-2 py-0.5 rounded-full" style={{ background: 'rgba(245,158,11,0.08)', color: '#D97706' }}>
                            {lang === 'zh' ? '需要您的回复' : 'Your reply needed'}
                          </span>
                        )}
                      </div>

                      <h3 className="font-semibold text-base tracking-tight mb-2">{q.vehicleName}</h3>

                      <div className="flex flex-wrap gap-x-5 gap-y-1 text-xs" style={{ color: 'var(--muted-foreground)' }}>
                        <span>{q.pickupDate} — {q.returnDate} · {nights} {lang === 'zh' ? '晚' : 'nights'}</span>
                        <span>{q.pickupLocation}</span>
                        <span>{channelLabel[q.channel]}: {q.channelId}</span>
                      </div>
                    </div>

                    <div className="flex flex-col items-end gap-2.5">
                      {q.quotedPrice && (
                        <div className="text-right">
                          <div
                            className="font-semibold tracking-tight"
                            style={{ fontSize: 22, color: 'var(--primary)', letterSpacing: '-0.03em' }}
                          >
                            LKR {q.quotedPrice.toLocaleString()}
                          </div>
                          <div className="text-xs" style={{ color: 'var(--muted-foreground)' }}>
                            {lang === 'zh' ? '报价金额' : 'Quoted'}
                          </div>
                        </div>
                      )}

                      <div className="flex gap-2 flex-wrap justify-end">
                        {q.status === 'accepted' && (
                          <button
                            className="flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-medium text-white transition-opacity hover:opacity-85"
                            style={{ background: 'var(--primary)' }}
                          >
                            <CreditCard size={13} color="white" />
                            {lang === 'zh' ? '立即付款' : 'Pay Now'}
                          </button>
                        )}
                        {q.status === 'quoted' && (
                          <>
                            <button
                              className="px-4 py-2 rounded-full text-xs font-medium border transition-colors hover:bg-muted"
                              style={{ borderColor: 'var(--border)', color: 'var(--foreground)' }}
                              onClick={() => setActiveThread(threadOpen ? null : q.id)}
                            >
                              {lang === 'zh' ? '协商' : 'Negotiate'}
                            </button>
                            <button
                              className="px-4 py-2 rounded-full text-xs font-medium text-white transition-opacity hover:opacity-85"
                              style={{ background: 'var(--primary)' }}
                            >
                              {lang === 'zh' ? '接受报价' : 'Accept'}
                            </button>
                          </>
                        )}
                        {isNegotiating && (
                          <button
                            onClick={() => setActiveThread(threadOpen ? null : q.id)}
                            className="flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-medium text-white transition-opacity hover:opacity-85"
                            style={{ background: '#D97706' }}
                          >
                            <MessageCircle size={13} color="white" />
                            {lang === 'zh' ? '查看协商' : 'Open thread'}
                          </button>
                        )}
                      </div>
                    </div>
                  </div>

                  {q.notes && (
                    <div className="mt-4 pt-4 text-xs" style={{ borderTop: '1px solid var(--border)', color: 'var(--muted-foreground)' }}>
                      {lang === 'zh' ? '备注：' : 'Notes: '}{q.notes}
                    </div>
                  )}
                </div>

                {/* Inline negotiation thread */}
                {threadOpen && (
                  <div style={{ borderTop: '1px solid var(--border)' }}>
                    <div className="flex items-center justify-between px-5 pt-4 pb-0">
                      <h4 className="text-sm font-medium" style={{ color: 'var(--foreground)' }}>
                        {lang === 'zh' ? '协商记录' : 'Negotiation thread'}
                      </h4>
                      <button
                        onClick={() => setActiveThread(null)}
                        className="w-6 h-6 rounded-full flex items-center justify-center hover:bg-muted transition-colors"
                        style={{ color: 'var(--muted-foreground)' }}
                      >
                        <X size={12} />
                      </button>
                    </div>
                    <MessageThread quoteId={q.id} isAdmin={false} />
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
