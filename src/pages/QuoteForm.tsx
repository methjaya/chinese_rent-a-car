import { useState } from 'react'
import { useLang } from '../i18n'
import { Check, ArrowLeft, ArrowRight, User, MessageCircle, Mail, Phone } from '../components/Icons'

type Page = 'home' | 'fleet' | 'quote' | 'dashboard' | 'admin'
type Channel = 'wechat' | 'whatsapp' | 'email'

interface QuoteFormProps {
  isLoggedIn: boolean
  onAuthClick: () => void
  onNavigate: (p: Page) => void
}

export default function QuoteForm({ isLoggedIn, onAuthClick, onNavigate }: QuoteFormProps) {
  const { t, lang } = useLang()
  const [step, setStep] = useState(1)
  const [submitted, setSubmitted] = useState(false)

  const [form, setForm] = useState({
    pickupDate: '', returnDate: '', pickupLocation: '',
    returnSame: true, returnLocation: '',
    vehicleType: 'suv', driver: 'with', passengers: '2', notes: '',
    name: '', email: '', phone: '', wechat: '', nationality: 'Chinese',
    channel: 'wechat' as Channel,
    backupPhone: '', backupEmail: '', backupWechat: '',
  })

  const set = (k: keyof typeof form, v: string | boolean) => setForm(f => ({ ...f, [k]: v }))

  const steps = [t.quote.step1, t.quote.step2, t.quote.step3, t.quote.step4]

  const inputStyle: React.CSSProperties = {
    width: '100%',
    borderRadius: 12,
    border: '1px solid var(--border)',
    padding: '11px 14px',
    fontSize: 15,
    outline: 'none',
    background: 'var(--background)',
    color: 'var(--foreground)',
    fontFamily: 'inherit',
    transition: 'border-color 0.15s',
  }

  const focusBlue = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    e.target.style.borderColor = 'var(--primary)'
  }
  const blurReset = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    e.target.style.borderColor = 'var(--border)'
  }

  if (!isLoggedIn) {
    return (
      <div className={`min-h-[70vh] flex items-center justify-center px-4 py-20 ${lang === 'zh' ? 'zh' : ''}`}
        style={{ background: 'var(--background)' }}>
        <div className="text-center max-w-sm">
          <div
            className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-6"
            style={{ background: 'var(--muted)' }}
          >
            <User size={24} color="var(--primary)" />
          </div>
          <h2 className="text-2xl font-semibold tracking-tight mb-2">{t.quote.signInRequired}</h2>
          <p className="text-sm mb-8 leading-relaxed" style={{ color: 'var(--muted-foreground)' }}>
            {t.quote.signInDesc}
          </p>
          <button
            onClick={onAuthClick}
            className="px-8 py-3 rounded-full text-sm font-medium text-white mb-3 transition-opacity hover:opacity-85"
            style={{ background: 'var(--primary)' }}
          >
            {t.auth.signIn} / {t.auth.createAccount}
          </button>
          <button
            onClick={() => onNavigate('fleet')}
            className="flex items-center gap-1.5 mx-auto text-sm transition-opacity hover:opacity-70"
            style={{ color: 'var(--muted-foreground)' }}
          >
            <ArrowLeft size={14} />
            {t.nav.fleet}
          </button>
        </div>
      </div>
    )
  }

  if (submitted) {
    return (
      <div className={`min-h-[70vh] flex items-center justify-center px-4 py-20 ${lang === 'zh' ? 'zh' : ''}`}
        style={{ background: 'var(--background)' }}>
        <div className="text-center max-w-sm">
          <div
            className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-6"
            style={{ background: 'rgba(0,113,227,0.1)' }}
          >
            <Check size={24} color="var(--primary)" />
          </div>
          <h2 className="text-2xl font-semibold tracking-tight mb-2">{t.quote.success}</h2>
          <p className="text-sm mb-8 leading-relaxed" style={{ color: 'var(--muted-foreground)' }}>
            {t.quote.successDesc}
          </p>
          <div className="flex gap-3 justify-center">
            <button
              onClick={() => onNavigate('dashboard')}
              className="px-6 py-3 rounded-full text-sm font-medium text-white transition-opacity hover:opacity-85"
              style={{ background: 'var(--primary)' }}
            >
              {t.nav.dashboard}
            </button>
            <button
              onClick={() => { setSubmitted(false); setStep(1) }}
              className="px-6 py-3 rounded-full text-sm font-medium border transition-colors hover:bg-muted"
              style={{ borderColor: 'var(--border)', color: 'var(--foreground)' }}
            >
              {lang === 'zh' ? '再提交一个' : 'Another request'}
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className={lang === 'zh' ? 'zh' : ''} style={{ background: 'var(--background)', minHeight: '100vh' }}>
      {/* Header */}
      <div className="py-14 px-5 sm:px-8" style={{ background: '#1D1D1F' }}>
        <div className="max-w-2xl mx-auto">
          <h1
            className="text-white font-semibold tracking-tight mb-1.5"
            style={{ fontSize: 36, letterSpacing: '-0.04em' }}
          >
            {t.quote.title}
          </h1>
          <p className="text-sm" style={{ color: 'rgba(255,255,255,0.45)' }}>{t.quote.sub}</p>
        </div>
      </div>

      {/* Step indicator */}
      <div className="max-w-2xl mx-auto px-5 sm:px-8 pt-8 pb-2">
        <div className="flex items-center gap-0">
          {steps.map((s, i) => (
            <div key={s} className="flex items-center flex-1 last:flex-none">
              <div className="flex items-center gap-2 shrink-0">
                <div
                  className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-semibold transition-all"
                  style={{
                    background: i + 1 < step ? 'var(--primary)' : i + 1 === step ? 'var(--primary)' : 'var(--border)',
                    color: i + 1 <= step ? 'white' : 'var(--muted-foreground)',
                  }}
                >
                  {i + 1 < step ? <Check size={12} color="white" /> : i + 1}
                </div>
                <span
                  className="hidden sm:block text-xs font-medium"
                  style={{ color: i + 1 === step ? 'var(--foreground)' : 'var(--muted-foreground)' }}
                >
                  {s}
                </span>
              </div>
              {i < steps.length - 1 && (
                <div
                  className="flex-1 h-px mx-3"
                  style={{ background: i + 1 < step ? 'var(--primary)' : 'var(--border)' }}
                />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Form card */}
      <div className="max-w-2xl mx-auto px-5 sm:px-8 py-6">
        <div
          className="rounded-2xl p-7 sm:p-9"
          style={{ background: 'var(--card)', boxShadow: '0 1px 3px rgba(0,0,0,0.07)' }}
        >
          {step === 1 && (
            <div className="flex flex-col gap-5">
              <h2 className="text-lg font-semibold tracking-tight">{t.quote.step1}</h2>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium mb-1.5" style={{ color: 'var(--muted-foreground)' }}>{t.quote.pickupDate}</label>
                  <input type="date" style={inputStyle} value={form.pickupDate} onChange={e => set('pickupDate', e.target.value)} onFocus={focusBlue} onBlur={blurReset} />
                </div>
                <div>
                  <label className="block text-xs font-medium mb-1.5" style={{ color: 'var(--muted-foreground)' }}>{t.quote.returnDate}</label>
                  <input type="date" style={inputStyle} value={form.returnDate} onChange={e => set('returnDate', e.target.value)} onFocus={focusBlue} onBlur={blurReset} />
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium mb-1.5" style={{ color: 'var(--muted-foreground)' }}>{t.quote.pickupLocation}</label>
                <input type="text" style={inputStyle} placeholder={t.quote.locationPlaceholder} value={form.pickupLocation} onChange={e => set('pickupLocation', e.target.value)} onFocus={focusBlue} onBlur={blurReset} />
              </div>
              <label className="flex items-center gap-2.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.returnSame}
                  onChange={e => set('returnSame', e.target.checked)}
                  className="rounded"
                  style={{ accentColor: 'var(--primary)' }}
                />
                <span className="text-sm">{t.quote.returnSame}</span>
              </label>
              {!form.returnSame && (
                <input type="text" style={inputStyle} placeholder={t.quote.returnLocation} value={form.returnLocation} onChange={e => set('returnLocation', e.target.value)} onFocus={focusBlue} onBlur={blurReset} />
              )}
            </div>
          )}

          {step === 2 && (
            <div className="flex flex-col gap-5">
              <h2 className="text-lg font-semibold tracking-tight">{t.quote.step2}</h2>
              <div>
                <label className="block text-xs font-medium mb-1.5" style={{ color: 'var(--muted-foreground)' }}>{t.quote.vehicleType}</label>
                <select style={inputStyle} value={form.vehicleType} onChange={e => set('vehicleType', e.target.value)} onFocus={focusBlue} onBlur={blurReset}>
                  <option value="sedan">{t.fleet.filterSedan}</option>
                  <option value="suv">{t.fleet.filterSuv}</option>
                  <option value="van">{t.fleet.filterVan}</option>
                  <option value="luxury">{t.fleet.filterLuxury}</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium mb-2" style={{ color: 'var(--muted-foreground)' }}>{t.quote.driverOption}</label>
                <div className="grid grid-cols-2 gap-3">
                  {[{ val: 'with', label: t.quote.withDriver }, { val: 'self', label: t.quote.selfDrive }].map(o => (
                    <button
                      key={o.val}
                      onClick={() => set('driver', o.val)}
                      className="py-3 rounded-2xl border text-sm font-medium transition-all"
                      style={{
                        borderColor: form.driver === o.val ? 'var(--primary)' : 'var(--border)',
                        background: form.driver === o.val ? 'rgba(0,113,227,0.06)' : 'var(--background)',
                        color: form.driver === o.val ? 'var(--primary)' : 'var(--foreground)',
                      }}
                    >
                      {o.label}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium mb-1.5" style={{ color: 'var(--muted-foreground)' }}>{t.quote.passengers}</label>
                <select style={inputStyle} value={form.passengers} onChange={e => set('passengers', e.target.value)} onFocus={focusBlue} onBlur={blurReset}>
                  {[1,2,3,4,5,6,7,8,9,10,11,12,13,14].map(n => <option key={n} value={n}>{n}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium mb-1.5" style={{ color: 'var(--muted-foreground)' }}>{t.quote.notes}</label>
                <textarea
                  rows={3}
                  style={{ ...inputStyle, resize: 'none' }}
                  placeholder={t.quote.notesPlaceholder}
                  value={form.notes}
                  onChange={e => set('notes', e.target.value)}
                  onFocus={focusBlue}
                  onBlur={blurReset}
                />
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="flex flex-col gap-5">
              <h2 className="text-lg font-semibold tracking-tight">{t.quote.step3}</h2>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium mb-1.5" style={{ color: 'var(--muted-foreground)' }}>{t.quote.name}</label>
                  <input type="text" style={inputStyle} value={form.name} onChange={e => set('name', e.target.value)} onFocus={focusBlue} onBlur={blurReset} />
                </div>
                <div>
                  <label className="block text-xs font-medium mb-1.5" style={{ color: 'var(--muted-foreground)' }}>{t.quote.nationality}</label>
                  <select style={inputStyle} value={form.nationality} onChange={e => set('nationality', e.target.value)} onFocus={focusBlue} onBlur={blurReset}>
                    <option>Chinese</option><option>Sri Lankan</option><option>Other</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium mb-2" style={{ color: 'var(--muted-foreground)' }}>{t.quote.channel}</label>
                <div className="grid grid-cols-3 gap-3">
                  {([
                    { val: 'wechat' as Channel, label: t.quote.channelWechat, Icon: MessageCircle },
                    { val: 'whatsapp' as Channel, label: t.quote.channelWhatsapp, Icon: Phone },
                    { val: 'email' as Channel, label: t.quote.channelEmail, Icon: Mail },
                  ]).map(({ val, label, Icon }) => (
                    <button
                      key={val}
                      onClick={() => set('channel', val)}
                      className="py-4 rounded-2xl border text-sm font-medium transition-all flex flex-col items-center gap-2"
                      style={{
                        borderColor: form.channel === val ? 'var(--primary)' : 'var(--border)',
                        background: form.channel === val ? 'rgba(0,113,227,0.06)' : 'var(--background)',
                        color: form.channel === val ? 'var(--primary)' : 'var(--muted-foreground)',
                      }}
                    >
                      <Icon size={18} color={form.channel === val ? 'var(--primary)' : 'var(--muted-foreground)'} />
                      <span>{label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {form.channel === 'wechat' && (
                <div>
                  <label className="block text-xs font-medium mb-1.5" style={{ color: 'var(--muted-foreground)' }}>{t.quote.wechat}</label>
                  <input type="text" style={inputStyle} value={form.wechat} onChange={e => set('wechat', e.target.value)} onFocus={focusBlue} onBlur={blurReset} />
                </div>
              )}
              {form.channel === 'whatsapp' && (
                <div>
                  <label className="block text-xs font-medium mb-1.5" style={{ color: 'var(--muted-foreground)' }}>{t.quote.phone}</label>
                  <input type="tel" style={inputStyle} value={form.phone} onChange={e => set('phone', e.target.value)} onFocus={focusBlue} onBlur={blurReset} />
                </div>
              )}
              {form.channel === 'email' && (
                <div>
                  <label className="block text-xs font-medium mb-1.5" style={{ color: 'var(--muted-foreground)' }}>{t.quote.email}</label>
                  <input type="email" style={inputStyle} value={form.email} onChange={e => set('email', e.target.value)} onFocus={focusBlue} onBlur={blurReset} />
                </div>
              )}

              <div className="pt-4" style={{ borderTop: '1px solid var(--border)' }}>
                <p className="text-xs mb-3" style={{ color: 'var(--muted-foreground)' }}>{t.quote.backupContact}</p>
                <div className="flex flex-col gap-3">
                  {form.channel !== 'email' && (
                    <input type="email" style={{ ...inputStyle, fontSize: 14 }} placeholder={lang === 'zh' ? '备用邮箱（可选）' : 'Backup email (optional)'} value={form.backupEmail} onChange={e => set('backupEmail', e.target.value)} onFocus={focusBlue} onBlur={blurReset} />
                  )}
                  {form.channel !== 'whatsapp' && (
                    <input type="tel" style={{ ...inputStyle, fontSize: 14 }} placeholder={lang === 'zh' ? '备用手机（可选）' : 'Backup phone (optional)'} value={form.backupPhone} onChange={e => set('backupPhone', e.target.value)} onFocus={focusBlue} onBlur={blurReset} />
                  )}
                  {form.channel !== 'wechat' && (
                    <input type="text" style={{ ...inputStyle, fontSize: 14 }} placeholder={lang === 'zh' ? '微信号（可选）' : 'WeChat ID (optional)'} value={form.backupWechat} onChange={e => set('backupWechat', e.target.value)} onFocus={focusBlue} onBlur={blurReset} />
                  )}
                </div>
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="flex flex-col gap-4">
              <h2 className="text-lg font-semibold tracking-tight">{t.quote.step4}</h2>
              <div className="rounded-2xl overflow-hidden" style={{ border: '1px solid var(--border)' }}>
                {[
                  [lang === 'zh' ? '取车日期' : 'Pickup date', form.pickupDate],
                  [lang === 'zh' ? '还车日期' : 'Return date', form.returnDate],
                  [lang === 'zh' ? '取车地点' : 'Pickup location', form.pickupLocation],
                  [lang === 'zh' ? '车型' : 'Vehicle type', form.vehicleType],
                  [lang === 'zh' ? '司机' : 'Driver', form.driver === 'with' ? t.quote.withDriver : t.quote.selfDrive],
                  [lang === 'zh' ? '乘客人数' : 'Passengers', form.passengers],
                  [lang === 'zh' ? '联系方式' : 'Contact channel', form.channel],
                  [lang === 'zh' ? '姓名' : 'Name', form.name],
                  [lang === 'zh' ? '国籍' : 'Nationality', form.nationality],
                ].map(([k, v], i) => (
                  <div
                    key={k}
                    className="flex justify-between px-4 py-3 text-sm"
                    style={{ borderTop: i > 0 ? '1px solid var(--border)' : 'none' }}
                  >
                    <span style={{ color: 'var(--muted-foreground)' }}>{k}</span>
                    <span className="font-medium">{v}</span>
                  </div>
                ))}
              </div>
              {form.notes && (
                <div className="rounded-2xl p-4 text-sm" style={{ background: 'var(--muted)' }}>
                  <p className="text-xs font-medium mb-1" style={{ color: 'var(--muted-foreground)' }}>{t.quote.notes}</p>
                  <p>{form.notes}</p>
                </div>
              )}
            </div>
          )}

          {/* Navigation */}
          <div className="flex justify-between mt-8 pt-6" style={{ borderTop: '1px solid var(--border)' }}>
            {step > 1 ? (
              <button
                onClick={() => setStep(s => s - 1)}
                className="flex items-center gap-2 px-5 py-2.5 rounded-full border text-sm font-medium transition-colors hover:bg-muted"
                style={{ borderColor: 'var(--border)', color: 'var(--foreground)' }}
              >
                <ArrowLeft size={15} />
                {t.quote.back}
              </button>
            ) : <div />}

            {step < 4 ? (
              <button
                onClick={() => setStep(s => s + 1)}
                className="flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-medium text-white transition-opacity hover:opacity-85"
                style={{ background: 'var(--primary)' }}
              >
                {t.quote.next}
                <ArrowRight size={15} color="white" />
              </button>
            ) : (
              <button
                onClick={() => setSubmitted(true)}
                className="flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-medium text-white transition-opacity hover:opacity-85"
                style={{ background: 'var(--primary)' }}
              >
                {t.quote.submit}
                <Check size={15} color="white" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
