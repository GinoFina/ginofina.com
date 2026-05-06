import { useEffect, useMemo, useRef, useState } from 'react'
import emailjs from '@emailjs/browser'
import ReCAPTCHA from 'react-google-recaptcha'
import { useTranslation } from 'react-i18next'
import { profile } from '../data/portfolio.js'

const initialForm = { name: '', email: '', message: '' }

function FieldIcon({ type }) {
  const paths = {
    user: <><path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z" /><path d="M4 21c1.2-4 4-6 8-6s6.8 2 8 6" /></>,
    mail: <><path d="M4 6h16v12H4z" /><path d="m4 7 8 6 8-6" /></>,
    message: <path d="M4 5h16v12H8l-4 4V5Z" />,
  }
  return <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">{paths[type]}</svg>
}

function SendIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      <path d="m22 2-7 20-4-9-9-4 20-7Z" />
      <path d="M22 2 11 13" />
    </svg>
  )
}

export default function Contact() {
  const { t, i18n } = useTranslation()
  const captchaRef = useRef(null)
  const dismissRef = useRef(null)
  const [form, setForm] = useState(initialForm)
  const [status, setStatus] = useState({ type: 'idle', message: '' })
  const [sending, setSending] = useState(false)

  const config = useMemo(() => ({
    serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID,
    templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
    publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
    recaptchaKey: import.meta.env.VITE_RECAPTCHA_SITE_KEY,
  }), [])

  const isConfigured = Object.values(config).every(Boolean)

  // Auto-dismiss success message after 5 seconds
  useEffect(() => {
    if (status.type === 'success') {
      clearTimeout(dismissRef.current)
      dismissRef.current = setTimeout(() => {
        setStatus({ type: 'idle', message: '' })
      }, 5000)
    }
    return () => clearTimeout(dismissRef.current)
  }, [status.type])

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    if (!isConfigured) {
      setStatus({ type: 'warning', message: t('contact.missingConfig') })
      return
    }

    const token = captchaRef.current?.getValue()
    if (!token) {
      setStatus({ type: 'warning', message: t('contact.captchaRequired') })
      return
    }

    setSending(true)
    setStatus({ type: 'idle', message: '' })

    try {
      await emailjs.send(
        config.serviceId,
        config.templateId,
        {
          name: form.name,
          email: form.email,
          message: form.message,
          title: 'Portfolio Contact',
          from_name: form.name,
          from_email: form.email,
          reply_to: form.email,
          'g-recaptcha-response': token,
        },
        { publicKey: config.publicKey },
      )
      setForm(initialForm)
      setStatus({ type: 'success', message: t('contact.success') })
    } catch (error) {
      console.error(error)
      setStatus({ type: 'error', message: t('contact.error') })
    } finally {
      captchaRef.current?.reset()
      setSending(false)
    }
  }

  return (
    <footer id="contact" className="border-t border-white/10 py-16 sm:py-20">
      <div className="section-shell">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <p className="kicker mb-4">{t('contact.kicker')}</p>
          <h2 className="font-display text-5xl font-bold tracking-[-0.055em] text-white sm:text-6xl">{t('contact.title')}</h2>
          <p className="mt-5 text-lg leading-8 text-muted">{t('contact.intro')}</p>
        </div>

        <form onSubmit={handleSubmit} className="card mx-auto max-w-4xl p-5 sm:p-8 lg:p-10">
          <div className="grid gap-6">
            <label className="grid gap-2">
              <span className="font-mono text-xs font-bold uppercase tracking-[0.24em] text-mist">{t('contact.name')}</span>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-muted"><FieldIcon type="user" /></span>
                <input name="name" value={form.name} onChange={handleChange} required minLength={2} className="focus-ring w-full rounded-xl border border-accent/20 bg-deep/60 px-12 py-4 text-white outline-none transition placeholder:text-muted/60" placeholder={t('contact.namePlaceholder')} />
              </div>
            </label>
            <label className="grid gap-2">
              <span className="font-mono text-xs font-bold uppercase tracking-[0.24em] text-mist">{t('contact.email')}</span>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-muted"><FieldIcon type="mail" /></span>
                <input name="email" type="email" value={form.email} onChange={handleChange} required className="focus-ring w-full rounded-xl border border-accent/20 bg-deep/60 px-12 py-4 text-white outline-none transition placeholder:text-muted/60" placeholder={t('contact.emailPlaceholder')} />
              </div>
            </label>
            <label className="grid gap-2">
              <span className="font-mono text-xs font-bold uppercase tracking-[0.24em] text-mist">{t('contact.message')}</span>
              <div className="relative">
                <span className="absolute left-4 top-5 text-muted"><FieldIcon type="message" /></span>
                <textarea name="message" value={form.message} onChange={handleChange} required minLength={10} rows="5" className="focus-ring w-full resize-none rounded-xl border border-accent/20 bg-deep/60 px-12 py-4 text-white outline-none transition placeholder:text-muted/60" placeholder={t('contact.messagePlaceholder')} />
              </div>
            </label>

            {isConfigured ? (
              <div className="mx-auto flex justify-center">
                <ReCAPTCHA key={i18n.language} ref={captchaRef} sitekey={config.recaptchaKey} theme="dark" hl={i18n.language} />
              </div>
            ) : (
              <p className="rounded-2xl border border-accent/30 bg-accent/10 p-4 text-sm leading-6 text-accent">{t('contact.missingConfig')}</p>
            )}

            {status.message && (
              <p className={`rounded-2xl border p-4 text-sm leading-6 transition-all ${status.type === 'success' ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-400' : 'border-accent/30 bg-accent/10 text-accent'}`}>
                {status.message}
              </p>
            )}

            <button type="submit" disabled={sending} className="focus-ring inline-flex items-center justify-center gap-3 rounded-full bg-accent px-6 py-5 text-sm font-extrabold uppercase tracking-[0.28em] text-white transition hover:bg-[#9a7cff] disabled:cursor-not-allowed disabled:opacity-60">
              <SendIcon />
              {sending ? t('contact.sending') : t('contact.submit')}
            </button>
          </div>
        </form>
      </div>

      <div className="section-shell mt-14 flex flex-col gap-3 border-t border-white/10 pt-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} Gino Fina. {t('footer')}</p>
        <p>{profile.location}</p>
      </div>
    </footer>
  )
}
