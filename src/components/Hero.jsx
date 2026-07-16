import { useEffect, useRef, useState } from 'react'
import { ArrowRight, MessageCircle, Sparkles, Code2, Zap, Globe } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import './Hero.css'

export default function Hero() {
  const { t } = useLanguage()
  const [typedText,    setTypedText]    = useState('')
  const [stringIndex,  setStringIndex]  = useState(0)
  const [charIndex,    setCharIndex]    = useState(0)
  const [isDeleting,   setIsDeleting]   = useState(false)
  const [heroVisible,  setHeroVisible]  = useState(false)
  const heroRef = useRef(null)

  /* ── Typewriter effect ── */
  useEffect(() => {
    const currentString = t.hero.typewriter[stringIndex] || ''
    const speed = isDeleting ? 50 : 90
    const pause = 1600

    const timer = setTimeout(() => {
      if (!isDeleting && charIndex === currentString.length) {
        setTimeout(() => setIsDeleting(true), pause)
        return
      }
      if (isDeleting && charIndex === 0) {
        setIsDeleting(false)
        setStringIndex((i) => (i + 1) % t.hero.typewriter.length)
        return
      }
      setCharIndex((c) => c + (isDeleting ? -1 : 1))
      setTypedText(currentString.slice(0, charIndex + (isDeleting ? -1 : 1)))
    }, speed)

    return () => clearTimeout(timer)
  }, [charIndex, isDeleting, stringIndex, t.hero.typewriter])

  /* ── Mount animation ── */
  useEffect(() => {
    const t = setTimeout(() => setHeroVisible(true), 100)
    return () => clearTimeout(t)
  }, [])

  const scrollTo = (id) => {
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  const STATS = [
    { value: '3+',  label: t.hero.stats.years,   icon: <Zap size={14} /> },
    { value: '20+', label: t.hero.stats.projects,     icon: <Code2 size={14} /> },
    { value: '100%', label: t.hero.stats.code,  icon: <Sparkles size={14} /> },
  ]

  return (
    <section className={`hero section ${heroVisible ? 'hero--visible' : ''}`} id="home" ref={heroRef}>
      {/* ── Grid lines decoration ── */}
      <div className="hero__grid" aria-hidden="true" />

      {/* ── Floating particles ── */}
      <div className="hero__particles" aria-hidden="true">
        {[...Array(20)].map((_, i) => (
          <div key={i} className="hero__particle" style={{
            left:            `${Math.random() * 100}%`,
            top:             `${Math.random() * 100}%`,
            animationDelay:  `${Math.random() * 6}s`,
            animationDuration:`${4 + Math.random() * 6}s`,
            width:           `${2 + Math.random() * 3}px`,
            height:          `${2 + Math.random() * 3}px`,
            opacity:         0.2 + Math.random() * 0.4,
          }} />
        ))}
      </div>

      <div className="container hero__container">
        {/* ── Left text block ── */}
        <div className="hero__content">
          <div className="hero__badge reveal" style={{ animationDelay: '0.1s' }}>
            <Globe size={13} />
            <span>{t.hero.available}</span>
            <span className="hero__badge-dot" />
          </div>

          <h1 className="hero__heading reveal" style={{ animationDelay: '0.2s' }}>
            <span className="hero__heading-sub">{t.hero.greeting}</span>
            <br />
            <span className="hero__heading-name gradient-text">Asadbek</span>
            <br />
            <span className="hero__heading-name">Saidov</span>
          </h1>

          <div className="hero__typewriter reveal" style={{ animationDelay: '0.35s' }}>
            <span className="hero__typewriter-prefix">&lt;</span>
            <span className="hero__typewriter-text">{typedText}</span>
            <span className="hero__typewriter-cursor" />
            <span className="hero__typewriter-suffix"> /&gt;</span>
          </div>

          <p 
            className="hero__desc reveal" 
            style={{ animationDelay: '0.45s' }}
            dangerouslySetInnerHTML={{ __html: t.hero.desc }}
          />

          <div className="hero__actions reveal" style={{ animationDelay: '0.6s' }}>
            <button
              className="btn btn-primary hero__btn-primary"
              onClick={() => scrollTo('#portfolio')}
              id="hero-view-projects-btn"
            >
              {t.hero.viewProjects} <ArrowRight size={16} />
            </button>
            <button
              className="btn btn-secondary"
              onClick={() => scrollTo('#contact')}
              id="hero-lets-talk-btn"
            >
              <MessageCircle size={16} /> {t.hero.letsTalk}
            </button>
          </div>

          {/* Stats row */}
          <div className="hero__stats reveal" style={{ animationDelay: '0.75s' }}>
            {STATS.map((s, i) => (
              <div key={i} className="hero__stat">
                <span className="hero__stat-value">{s.value}</span>
                <span className="hero__stat-label">
                  {s.icon} {s.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* ── Right visual ── */}
        <div className="hero__visual reveal" style={{ animationDelay: '0.3s' }}>
          <div className="hero__visual-ring hero__visual-ring--outer" />
          <div className="hero__visual-ring hero__visual-ring--mid" />
          <div className="hero__visual-ring hero__visual-ring--inner" />

          <div className="hero__avatar">
            <div className="hero__avatar-inner">
              <span className="hero__avatar-initials">AS</span>
              <span className="hero__avatar-title">Frontend Dev</span>
            </div>
          </div>

          {/* ── Floating tech badges ── */}
          <div className="hero__tech-badge hero__tech-badge--react">⚛ React</div>
          <div className="hero__tech-badge hero__tech-badge--api">⚡ REST API</div>
          <div className="hero__tech-badge hero__tech-badge--js">JS ES6+</div>
          <div className="hero__tech-badge hero__tech-badge--css">CSS3</div>

          {/* ── Code snippet decoration ── */}
          <div className="hero__code-card">
            <div className="hero__code-dots">
              <span /><span /><span />
            </div>
            <pre className="hero__code-text">
              <span className="hero__code-k">const</span>{' '}
              <span className="hero__code-v">dev</span> = {'{'}
              {'\n'}  name: <span className="hero__code-s">"Asadbek"</span>,
              {'\n'}  stack: <span className="hero__code-s">"React"</span>,
              {'\n'}  ready: <span className="hero__code-b">true</span>
              {'\n'}{'}'}
            </pre>
          </div>
        </div>
      </div>

      {/* ── Scroll indicator ── */}
      <div className="hero__scroll-indicator" aria-hidden="true">
        <div className="hero__scroll-mouse">
          <div className="hero__scroll-wheel" />
        </div>
        <span>Scroll</span>
      </div>
    </section>
  )
}
