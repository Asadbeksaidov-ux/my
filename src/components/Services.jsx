import { Layers, Zap, Code2, LayoutTemplate, ArrowUpRight } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import './Services.css'

const SERVICES_DATA = [
  { id: 'react', icon: <Layers size={28} />, color: 'cyan' },
  { id: 'api',   icon: <Zap size={28} />, color: 'gold' },
  { id: 'code',  icon: <Code2 size={28} />, color: 'cyan' },
  { id: 'tilda', icon: <LayoutTemplate size={28} />, color: 'gold' },
]

export default function Services() {
  const { t } = useLanguage()
  return (
    <section className="services section" id="services">
      <div className="container">
        {/* ── Header ── */}
        <div className="services__header reveal">
          <span className="section-tag">
            <Zap size={12} /> {t.services.tag}
          </span>
          <h2 className="services__title">
            {t.services.title} <span className="gradient-text">{t.services.titleAccent}</span>
          </h2>
          <p className="services__subtitle">
            {t.services.subtitle}
          </p>
        </div>

        {/* ── Cards Grid ── */}
        <div className="services__grid">
          {SERVICES_DATA.map((service, i) => {
            const data = t.services.cards[i]
            return (
            <div
              key={service.id}
              className="services__card glass-card reveal"
              style={{ transitionDelay: `${i * 0.08}s` }}
              id={`service-${service.id}`}
            >
              {/* Number */}
              <span className="services__card-num">0{i + 1}</span>

              {/* Icon */}
              <div className={`services__card-icon services__card-icon--${service.color}`}>
                {service.icon}
                <div className={`services__card-icon-glow services__card-icon-glow--${service.color}`} />
              </div>

              {/* Text */}
              <h3 className="services__card-title">{data.title}</h3>
              <span className={`services__card-subtitle badge badge-${service.color}`}>
                {data.subtitle}
              </span>
              <p className="services__card-desc">{data.desc}</p>

              {/* Highlight */}
              <p className={`services__card-highlight services__card-highlight--${service.color}`}>
                ✦ {data.highlight}
              </p>

              {/* Tags */}
              <div className="services__card-tags">
                {data.tags.map((tag) => (
                  <span key={tag} className="badge badge-white">{tag}</span>
                ))}
              </div>

              {/* Hover CTA */}
              <div className="services__card-cta">
                <a href="#contact" onClick={(e) => { e.preventDefault(); document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }); }}>
                  {t.services.cta} <ArrowUpRight size={14} />
                </a>
              </div>

              {/* Gradient border glow on hover */}
              <div className={`services__card-border services__card-border--${service.color}`} />
            </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
