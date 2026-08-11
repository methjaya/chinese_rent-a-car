import { useState } from 'react'
import { useLang } from '../i18n'
import { X, Mail, User } from './Icons'

interface AuthModalProps {
  onClose: () => void
  onSuccess: () => void
}

export default function AuthModal({ onClose, onSuccess }: AuthModalProps) {
  const { t, lang } = useLang()
  const [mode, setMode] = useState<'signin' | 'create'>('signin')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')

  const inputBase: React.CSSProperties = {
    width: '100%',
    borderRadius: 12,
    border: '1px solid var(--border)',
    padding: '12px 14px',
    fontSize: 15,
    outline: 'none',
    background: 'var(--background)',
    color: 'var(--foreground)',
    transition: 'border-color 0.15s',
    fontFamily: 'inherit',
  }

  const handle = (e: React.FormEvent) => {
    e.preventDefault()
    onSuccess()
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: 'rgba(0,0,0,0.4)', backdropFilter: 'blur(8px)' }}
      onClick={onClose}
    >
      <div
        className={`w-full max-w-sm rounded-2xl shadow-2xl overflow-hidden ${lang === 'zh' ? 'zh' : ''}`}
        style={{ background: 'var(--card)' }}
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-7 pt-7 pb-5 flex items-start justify-between">
          <div>
            <div className="w-10 h-10 rounded-2xl flex items-center justify-center mb-4" style={{ background: 'var(--primary)' }}>
              <User size={18} color="white" />
            </div>
            <h2 className="text-xl font-semibold tracking-tight">
              {mode === 'signin' ? t.auth.signIn : t.auth.createAccount}
            </h2>
            <p className="text-sm mt-0.5" style={{ color: 'var(--muted-foreground)' }}>
              {mode === 'signin' ? 'Welcome back to Rentora' : 'Join Rentora to get personalized quotes'}
            </p>
          </div>
          <button
            onClick={onClose}
            className="w-7 h-7 rounded-full flex items-center justify-center hover:bg-black/5 transition-colors mt-1"
            style={{ color: 'var(--muted-foreground)' }}
          >
            <X size={14} />
          </button>
        </div>

        <form onSubmit={handle} className="px-7 pb-7 flex flex-col gap-3">
          {mode === 'create' && (
            <div>
              <label className="block text-xs font-medium mb-1.5" style={{ color: 'var(--muted-foreground)' }}>
                {t.auth.name}
              </label>
              <input
                type="text"
                style={inputBase}
                value={name}
                onChange={e => setName(e.target.value)}
                onFocus={e => (e.target.style.borderColor = 'var(--primary)')}
                onBlur={e => (e.target.style.borderColor = 'var(--border)')}
                required
              />
            </div>
          )}
          <div>
            <label className="block text-xs font-medium mb-1.5" style={{ color: 'var(--muted-foreground)' }}>
              {t.auth.email}
            </label>
            <input
              type="email"
              style={inputBase}
              value={email}
              onChange={e => setEmail(e.target.value)}
              onFocus={e => (e.target.style.borderColor = 'var(--primary)')}
              onBlur={e => (e.target.style.borderColor = 'var(--border)')}
              required
            />
          </div>
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="text-xs font-medium" style={{ color: 'var(--muted-foreground)' }}>
                {t.auth.password}
              </label>
              {mode === 'signin' && (
                <button type="button" className="text-xs" style={{ color: 'var(--primary)' }}>
                  {t.auth.forgotPassword}
                </button>
              )}
            </div>
            <input
              type="password"
              style={inputBase}
              value={password}
              onChange={e => setPassword(e.target.value)}
              onFocus={e => (e.target.style.borderColor = 'var(--primary)')}
              onBlur={e => (e.target.style.borderColor = 'var(--border)')}
              required
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 rounded-full text-sm font-medium text-white mt-2 transition-opacity hover:opacity-85 active:scale-[0.98]"
            style={{ background: 'var(--primary)' }}
          >
            {mode === 'signin' ? t.auth.signInAction : t.auth.createAction}
          </button>

          <div className="text-center text-xs pt-1" style={{ color: 'var(--muted-foreground)' }}>
            {mode === 'signin' ? t.auth.noAccount : t.auth.hasAccount}{' '}
            <button
              type="button"
              onClick={() => setMode(mode === 'signin' ? 'create' : 'signin')}
              className="font-medium"
              style={{ color: 'var(--primary)' }}
            >
              {mode === 'signin' ? t.auth.switchCreate : t.auth.switchSignIn}
            </button>
          </div>

          <div
            className="flex items-center gap-3 pt-3 mt-1 text-xs"
            style={{ borderTop: '1px solid var(--border)', color: 'var(--muted-foreground)' }}
          >
            <Mail size={13} className="shrink-0 opacity-50" />
            <span>
              {lang === 'zh'
                ? '也可微信联系 RentoraLK 直接预订'
                : 'You can also reach us on WeChat: RentoraLK'}
            </span>
          </div>
        </form>
      </div>
    </div>
  )
}
