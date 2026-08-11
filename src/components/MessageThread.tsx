import { useState, useRef, useEffect } from 'react'
import { Send } from './Icons'
import { useLang } from '../i18n'

export interface Message {
  id: string
  from: 'customer' | 'admin'
  senderName: string
  text: string
  timestamp: string
  type?: 'text' | 'quote-offer' | 'quote-accepted' | 'system'
  amount?: number
}

const initialMessages: Message[] = [
  {
    id: 'm1',
    from: 'admin',
    senderName: 'Rentora Team',
    text: 'Hello! Thank you for your quote request. We have reviewed your trip details for Aug 20–24, Kandy to Ella via the highland route.',
    timestamp: '2026-08-08 09:30',
    type: 'text',
  },
  {
    id: 'm2',
    from: 'admin',
    senderName: 'Rentora Team',
    text: 'Our best offer for the Mitsubishi Montero Sport (self-drive, 4 nights) is:',
    timestamp: '2026-08-08 09:31',
    type: 'quote-offer',
    amount: 64000,
  },
  {
    id: 'm3',
    from: 'customer',
    senderName: 'Kamil Rasheed',
    text: 'Thank you for the quick response. The Montero looks great, but the price is a bit above my budget. Would you consider LKR 55,000 for the 4 nights? I am flexible on pickup time.',
    timestamp: '2026-08-08 11:15',
    type: 'text',
  },
  {
    id: 'm4',
    from: 'admin',
    senderName: 'Rentora Team',
    text: 'We appreciate your flexibility. We can offer LKR 59,000 including full insurance, GPS, and a free child seat. This is our best rate for this period.',
    timestamp: '2026-08-08 13:45',
    type: 'quote-offer',
    amount: 59000,
  },
]

interface MessageThreadProps {
  quoteId: string
  isAdmin?: boolean
}

export default function MessageThread({ quoteId, isAdmin = false }: MessageThreadProps) {
  const { lang } = useLang()
  const [messages, setMessages] = useState<Message[]>(initialMessages)
  const [draft, setDraft] = useState('')
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const send = () => {
    const text = draft.trim()
    if (!text) return
    const msg: Message = {
      id: 'm' + Date.now(),
      from: isAdmin ? 'admin' : 'customer',
      senderName: isAdmin ? 'Rentora Team' : 'Kamil Rasheed',
      text,
      timestamp: new Date().toLocaleString('en-GB', { year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' }).replace(',', ''),
      type: 'text',
    }
    setMessages(m => [...m, msg])
    setDraft('')
  }

  const handleKey = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      send()
    }
  }

  return (
    <div className={`flex flex-col ${lang === 'zh' ? 'zh' : ''}`} style={{ height: '100%', minHeight: 320 }}>
      {/* Header */}
      <div className="px-4 py-3 border-b flex items-center gap-2" style={{ borderColor: 'var(--border)' }}>
        <div className="w-2 h-2 rounded-full bg-green-500" />
        <span className="text-xs font-medium" style={{ color: 'var(--muted-foreground)' }}>
          {lang === 'zh' ? '协商记录' : 'Negotiation thread'} · {quoteId}
        </span>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-4 flex flex-col gap-3" style={{ minHeight: 200, maxHeight: 340 }}>
        {messages.map(m => {
          const isSelf = isAdmin ? m.from === 'admin' : m.from === 'customer'
          return (
            <div key={m.id} className={`flex flex-col ${isSelf ? 'items-end' : 'items-start'}`}>
              {!isSelf && (
                <span className="text-xs mb-1 ml-1" style={{ color: 'var(--muted-foreground)' }}>{m.senderName}</span>
              )}
              <div
                className="max-w-[78%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed"
                style={isSelf
                  ? { background: 'var(--primary)', color: 'white', borderBottomRightRadius: 6 }
                  : { background: '#E9E9EB', color: 'var(--foreground)', borderBottomLeftRadius: 6 }
                }
              >
                {m.type === 'quote-offer' && m.amount ? (
                  <div>
                    <div className="text-xs font-medium mb-1 opacity-75">
                      {lang === 'zh' ? '报价' : 'Quote offer'}
                    </div>
                    <div className="text-lg font-semibold">LKR {m.amount.toLocaleString()}</div>
                    {m.text && <div className="text-xs mt-1 opacity-80">{m.text}</div>}
                  </div>
                ) : (
                  m.text
                )}
              </div>
              <span className="text-xs mt-1 mx-1" style={{ color: 'var(--muted-foreground)', fontSize: 11 }}>
                {m.timestamp}
              </span>
            </div>
          )
        })}
        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <div className="px-4 pb-4 pt-2 border-t" style={{ borderColor: 'var(--border)' }}>
        {isAdmin && (
          <div className="flex gap-2 mb-2">
            <button
              className="text-xs px-3 py-1.5 rounded-full border font-medium transition-colors hover:bg-muted"
              style={{ borderColor: 'var(--border)', color: 'var(--muted-foreground)' }}
              onClick={() => setDraft('Our revised offer is: LKR ')}
            >
              {lang === 'zh' ? '发送报价' : 'Send offer'}
            </button>
            <button
              className="text-xs px-3 py-1.5 rounded-full border font-medium transition-colors hover:bg-muted"
              style={{ borderColor: 'var(--border)', color: 'var(--muted-foreground)' }}
              onClick={() => setDraft('We are pleased to accept your terms. ')}
            >
              {lang === 'zh' ? '接受条件' : 'Accept terms'}
            </button>
          </div>
        )}
        <div className="flex items-end gap-2">
          <textarea
            rows={1}
            value={draft}
            onChange={e => setDraft(e.target.value)}
            onKeyDown={handleKey}
            placeholder={lang === 'zh' ? '输入消息，Enter 发送…' : 'Message… Enter to send'}
            className="flex-1 resize-none rounded-2xl border px-4 py-2.5 text-sm outline-none transition-colors"
            style={{
              borderColor: 'var(--border)',
              background: 'var(--background)',
              color: 'var(--foreground)',
              maxHeight: 120,
              lineHeight: 1.5,
            }}
          />
          <button
            onClick={send}
            disabled={!draft.trim()}
            className="w-9 h-9 rounded-full flex items-center justify-center transition-all shrink-0 disabled:opacity-30"
            style={{ background: 'var(--primary)', color: 'white' }}
          >
            <Send size={15} color="white" />
          </button>
        </div>
      </div>
    </div>
  )
}
