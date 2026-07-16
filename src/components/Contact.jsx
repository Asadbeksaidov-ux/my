import { useState, useEffect } from 'react'
import { Send, MapPin, Clock, MessageSquare, CheckCircle, AlertCircle, Loader2 } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import './Contact.css'

const INITIAL_FORM = { name: '', email: '', project: '' }
const TELEGRAM_USERNAME = 'Asadbek_Saidoov'

export default function Contact() {
  const { lang, t } = useLanguage()
  const [form,       setForm]       = useState(INITIAL_FORM)
  const [errors,     setErrors]     = useState({})
  const [status,     setStatus]     = useState('idle') // idle | loading | success | error
  const [localTime,  setLocalTime]  = useState('')
  const [focused,    setFocused]    = useState(null)

  /* ── Live local time (UTC+5) ── */
  useEffect(() => {
    const update = () => {
      const now = new Date()
      const uzbekTime = new Date(now.toLocaleString('en-US', { timeZone: 'Asia/Tashkent' }))
      const h = uzbekTime.getHours()
      const m = uzbekTime.getMinutes().toString().padStart(2, '0')
      const ampm = h >= 12 ? 'PM' : 'AM'
      const hour12 = h % 12 || 12
      setLocalTime(`${hour12}:${m} ${ampm} (UTC+5)`)
    }
    update()
    const interval = setInterval(update, 60_000)
    return () => clearInterval(interval)
  }, [])

  /* ── Validation ── */
  const validate = () => {
    const e = {}
    if (!form.name.trim()) e.name = t.contact.errors.nameRequired
    if (!form.email.trim()) e.email = t.contact.errors.emailRequired
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = t.contact.errors.emailInvalid
    if (!form.project.trim()) e.project = t.contact.errors.projectRequired
    else if (form.project.trim().length < 20) e.project = t.contact.errors.projectShort
    return e
  }

  const BOT_TOKEN = '8727559310:AAHIcXnpIXIi1hiQUrBPi_ZUlEWeWE2Cu8c'
  const CHAT_ID   = '6935623073'

  /* ── Submit handler → Telegram ── */
  const handleSubmit = async (e) => {
    e.preventDefault()
    const validationErrors = validate()
    if (Object.keys(validationErrors).length) {
      setErrors(validationErrors)
      return
    }
    setErrors({})
    setStatus('loading')

    const text =
      `📬 <b>Yangi xabar — Portfolio!</b>\n\n` +
      `👤 <b>Ism:</b> ${form.name}\n` +
      `📧 <b>Email:</b> ${form.email}\n` +
      `📝 <b>Loyiha:</b>\n${form.project}`

    try {
      const res = await fetch(
        `https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            chat_id:    CHAT_ID,
            text,
            parse_mode: 'HTML',
          }),
        }
      )
      if (res.ok) {
        setStatus('success')
        setForm(INITIAL_FORM)
        setTimeout(() => setStatus('idle'), 5000)
      } else {
        setStatus('error')
        setTimeout(() => setStatus('idle'), 4000)
      }
    } catch {
      setStatus('error')
      setTimeout(() => setStatus('idle'), 4000)
    }
  }


  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }))
  }

  const isLoading = status === 'loading'

  return (
    <section className="contact section" id="contact">
      <div className="container contact__container">
        {/* ── Left Info ── */}
        <div className="contact__info reveal">
          <span className="section-tag">
            <MessageSquare size={12} /> {t.contact.tag}
          </span>

          <h2 className="contact__title">
            {t.contact.title}{' '}
            <span className="gradient-text">{t.contact.titleAccent}</span>
          </h2>

          <p className="contact__desc">
            {t.contact.desc}
          </p>

          {/* ── Info Cards ── */}
          <div className="contact__details">
            <a
              href={`https://t.me/${TELEGRAM_USERNAME}`}
              target="_blank"
              rel="noopener noreferrer"
              className="contact__detail-card glass-card"
              id="telegram-link"
            >
              <div className="contact__detail-icon contact__detail-icon--cyan">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
                </svg>
              </div>
              <div>
                <p className="contact__detail-label">{t.contact.telegramLabel}</p>
                <p className="contact__detail-value">@{TELEGRAM_USERNAME}</p>
              </div>
              <span className="contact__detail-arrow">→</span>
            </a>

            <div className="contact__detail-card glass-card">
              <div className="contact__detail-icon contact__detail-icon--gold">
                <MapPin size={20} />
              </div>
              <div>
                <p className="contact__detail-label">{t.contact.locationLabel}</p>
                <p className="contact__detail-value">{t.contact.locationValue}</p>
              </div>
            </div>

            <div className="contact__detail-card glass-card">
              <div className="contact__detail-icon contact__detail-icon--cyan">
                <Clock size={20} />
              </div>
              <div>
                <p className="contact__detail-label">{t.contact.timeLabel}</p>
                <p className="contact__detail-value">{localTime || 'Loading...'}</p>
              </div>
            </div>
          </div>

          {/* ── Availability ── */}
          <div className="contact__availability">
            <div className="contact__avail-dot" />
            <span dangerouslySetInnerHTML={{ __html: t.contact.available }} />
          </div>
        </div>

        {/* ── Right: Form ── */}
        <div className="contact__form-wrapper reveal">
          <div className="contact__form-card glass-card">
            {status === 'success' ? (
              <div className="contact__success">
                <div className="contact__success-icon">
                  <CheckCircle size={48} />
                </div>
                <h3 className="contact__success-title">{t.contact.successTitle}</h3>
                <p 
                  className="contact__success-desc"
                  dangerouslySetInnerHTML={{ 
                    __html: t.contact.successDesc.replace('{name}', `<strong>${form.name || (lang === 'en' ? 'there' : 'друг')}</strong>`) 
                  }}
                />
              </div>
            ) : status === 'error' ? (
              <div className="contact__success">
                <div className="contact__success-icon" style={{ color: '#e74c3c' }}>
                  <AlertCircle size={48} />
                </div>
                <h3 className="contact__success-title" style={{ color: '#e74c3c' }}>{t.contact.errorTitle}</h3>
                <p 
                  className="contact__success-desc"
                  dangerouslySetInnerHTML={{ 
                    __html: t.contact.errorDesc.replace('Telegram', `<a href="https://t.me/${TELEGRAM_USERNAME}" style="color: var(--cyan)">Telegram</a>`) 
                  }}
                />
              </div>
            ) : (
              <form className="contact__form" onSubmit={handleSubmit} noValidate id="contact-form">
                <div className="contact__form-header">
                  <h3 className="contact__form-title">{t.contact.formTitle}</h3>
                  <p className="contact__form-sub">{t.contact.formSub}</p>
                </div>

                {/* Name */}
                <div className={`contact__field ${focused === 'name' ? 'contact__field--focused' : ''} ${errors.name ? 'contact__field--error' : ''}`}>
                  <label className="contact__label" htmlFor="contact-name">{t.contact.nameLabel}</label>
                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    onFocus={() => setFocused('name')}
                    onBlur={() => setFocused(null)}
                    className="contact__input"
                    placeholder={t.contact.namePlaceholder}
                    autoComplete="name"
                    disabled={isLoading}
                  />
                  {errors.name && (
                    <span className="contact__error">
                      <AlertCircle size={12} /> {errors.name}
                    </span>
                  )}
                </div>

                {/* Email */}
                <div className={`contact__field ${focused === 'email' ? 'contact__field--focused' : ''} ${errors.email ? 'contact__field--error' : ''}`}>
                  <label className="contact__label" htmlFor="contact-email">{t.contact.emailLabel}</label>
                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    onFocus={() => setFocused('email')}
                    onBlur={() => setFocused(null)}
                    className="contact__input"
                    placeholder={t.contact.emailPlaceholder}
                    autoComplete="email"
                    disabled={isLoading}
                  />
                  {errors.email && (
                    <span className="contact__error">
                      <AlertCircle size={12} /> {errors.email}
                    </span>
                  )}
                </div>

                {/* Project */}
                <div className={`contact__field ${focused === 'project' ? 'contact__field--focused' : ''} ${errors.project ? 'contact__field--error' : ''}`}>
                  <label className="contact__label" htmlFor="contact-project">{t.contact.projectLabel}</label>
                  <textarea
                    id="contact-project"
                    name="project"
                    value={form.project}
                    onChange={handleChange}
                    onFocus={() => setFocused('project')}
                    onBlur={() => setFocused(null)}
                    className="contact__input contact__textarea"
                    placeholder={t.contact.projectPlaceholder}
                    rows={5}
                    disabled={isLoading}
                  />
                  <div className="contact__char-count">
                    {form.project.length} / 500
                  </div>
                  {errors.project && (
                    <span className="contact__error">
                      <AlertCircle size={12} /> {errors.project}
                    </span>
                  )}
                </div>

                <button
                  type="submit"
                  className="btn btn-primary contact__submit"
                  disabled={isLoading}
                  id="contact-submit-btn"
                >
                  {isLoading ? (
                    <>
                      <Loader2 size={16} className="spin" /> {t.contact.sending}
                    </>
                  ) : (
                    <>
                      {t.contact.send} <Send size={15} />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
