import { MapPin, Coffee, Code2, Layers, Sparkles } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import './About.css'

const SKILLS_DATA = [
  { level: 90, color: 'cyan' },
  { level: 88, color: 'gold' },
  { level: 85, color: 'cyan' },
  { level: 82, color: 'gold' },
  { level: 95, color: 'cyan' },
  { level: 75, color: 'gold' },
]

const HIGHLIGHTS_ICONS = [
  <Code2 size={18} />,
  <Layers size={18} />,
  <Sparkles size={18} />,
  <Coffee size={18} />,
]

export default function About() {
  const { t } = useLanguage()
  return (
    <section className="about section" id="about">
      <div className="container about__container">
        {/* ── Left: Visual ── */}
        <div className="about__visual reveal">
          {/* Geometric frame */}
          <div className="about__frame">
            <div className="about__frame-ring about__frame-ring--1" />
            <div className="about__frame-ring about__frame-ring--2" />
            <div className="about__frame-corner about__frame-corner--tl" />
            <div className="about__frame-corner about__frame-corner--tr" />
            <div className="about__frame-corner about__frame-corner--bl" />
            <div className="about__frame-corner about__frame-corner--br" />

            {/* Central avatar */}
            <div className="about__avatar">
              <svg viewBox="0 0 200 220" fill="none" xmlns="http://www.w3.org/2000/svg" className="about__avatar-svg">
                {/* Body / silhouette */}
                <circle cx="100" cy="78" r="42" fill="url(#avatarGrad)" opacity="0.9"/>
                <ellipse cx="100" cy="175" rx="58" ry="38" fill="url(#bodyGrad)" opacity="0.8"/>
                {/* Glow */}
                <circle cx="100" cy="78" r="52" fill="url(#glowGrad)" opacity="0.15"/>
                <defs>
                  <radialGradient id="avatarGrad" cx="30%" cy="25%">
                    <stop offset="0%" stopColor="#f0d060"/>
                    <stop offset="100%" stopColor="#a88a20"/>
                  </radialGradient>
                  <radialGradient id="bodyGrad" cx="50%" cy="0%">
                    <stop offset="0%" stopColor="#1a1a24"/>
                    <stop offset="100%" stopColor="#0d0d14"/>
                  </radialGradient>
                  <radialGradient id="glowGrad" cx="50%" cy="50%">
                    <stop offset="0%" stopColor="#d4af37"/>
                    <stop offset="100%" stopColor="transparent"/>
                  </radialGradient>
                </defs>
              </svg>
              <div className="about__avatar-label">
                <MapPin size={12} /> Khiva, Uzbekistan
              </div>
            </div>

            {/* Floating info chips */}
            <div className="about__chip about__chip--top">
              ⚛ React Expert
            </div>
            <div className="about__chip about__chip--bottom">
              🏺 Silk Road Dev
            </div>
          </div>

          {/* Code line decorations */}
          <div className="about__code-lines" aria-hidden="true">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="about__code-line" style={{
                width: `${40 + Math.random() * 50}%`,
                opacity: 0.04 + Math.random() * 0.06,
                animationDelay: `${i * 0.3}s`,
              }} />
            ))}
          </div>
        </div>

        {/* ── Right: Content ── */}
        <div className="about__content">
          <div className="about__header reveal">
            <span className="section-tag">
              <Sparkles size={12} /> {t.about.tag}
            </span>
            <h2 className="about__title">
              {t.about.title}{' '}
              <span className="gradient-text">{t.about.titleAccent}</span>{' '}
              {t.about.titleEnd}
            </h2>
          </div>

          <p 
            className="about__bio reveal"
            dangerouslySetInnerHTML={{ __html: t.about.bio1 }}
          />
          <p 
            className="about__bio reveal"
            dangerouslySetInnerHTML={{ __html: t.about.bio2 }}
          />

          {/* Skill bars */}
          <div className="about__skills reveal">
            {SKILLS_DATA.map((skill, i) => (
              <div key={i} className="about__skill">
                <div className="about__skill-header">
                  <span className="about__skill-name">{t.about.skills[i]}</span>
                  <span className="about__skill-pct">{skill.level}%</span>
                </div>
                <div className="about__skill-track">
                  <div
                    className={`about__skill-bar about__skill-bar--${skill.color}`}
                    style={{ '--bar-width': `${skill.level}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Highlights grid */}
          <div className="about__highlights reveal">
            {t.about.highlights.map((h, i) => (
              <div key={i} className="about__highlight glass-card">
                <span className="about__highlight-icon">{HIGHLIGHTS_ICONS[i]}</span>
                <div>
                  <h4 className="about__highlight-title">{h.title}</h4>
                  <p className="about__highlight-desc">{h.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
