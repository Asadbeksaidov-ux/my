import { useState } from 'react'
import { ExternalLink, Globe, Building2, Compass, Sparkles, Clapperboard } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import './Portfolio.css'

const PROJECTS_DATA = [
  {
    id: 'meros-khiva',
    url: 'https://www.meroskhiva.uz/',
    category: 'web',
    tags: ['HTML5', 'CSS3', 'JavaScript', 'Reservation API'],
    color: 'gold',
    Icon: Building2,
    featured: true,
  },
  {
    id: 'meros-travel',
    url: 'https://www.merostravel.uz/',
    category: 'react',
    tags: ['React', 'CSS Grid', 'REST API', 'i18n'],
    color: 'cyan',
    Icon: Compass,
    featured: true,
  },
  {
    id: 'tixaya-roskosh',
    url: 'https://tixaya-poskosh.vercel.app/',
    category: 'web',
    tags: ['Next.js', 'React', 'Responsive UI', 'Custom Typography'],
    color: 'gold',
    Icon: Sparkles,
    featured: false,
  },
  {
    id: 'profir-space',
    url: 'https://profir-space.vercel.app/',
    category: 'web',
    tags: ['HTML5', 'Tailwind CSS', 'JavaScript', 'AI Studio UI'],
    color: 'cyan',
    Icon: Clapperboard,
    featured: false,
  },
]

export default function Portfolio() {
  const { t } = useLanguage()
  const [hoveredId, setHoveredId] = useState(null)

  return (
    <section className="portfolio section" id="portfolio">
      <div className="container">
        {/* ── Header ── */}
        <div className="portfolio__header reveal">
          <span className="section-tag">
            <Globe size={12} /> {t.portfolio.tag}
          </span>
          <h2 className="portfolio__title">
            {t.portfolio.title} <span className="gradient-text">{t.portfolio.titleAccent}</span>
          </h2>
          <p className="portfolio__subtitle">
            {t.portfolio.subtitle}
          </p>
        </div>


        {/* ── Cards ── */}
        <div className="portfolio__grid">
          {PROJECTS_DATA.map((project, i) => {
            const data = t.portfolio.projects[i]
            const Icon = project.Icon
            return (
            <div
              key={project.id}
              className={`portfolio__card glass-card reveal ${project.featured ? 'portfolio__card--featured' : ''}`}
              style={{ transitionDelay: `${i * 0.1}s` }}
              onMouseEnter={() => setHoveredId(project.id)}
              onMouseLeave={() => setHoveredId(null)}
              id={`project-${project.id}`}
            >
              {/* ── Preview area ── */}
              <div className="portfolio__preview">
                {/* Simulated browser frame */}
                <div className="portfolio__browser">
                  <div className="portfolio__browser-bar">
                    <div className="portfolio__browser-dots">
                      <span /><span /><span />
                    </div>
                    <div className="portfolio__browser-url">
                      <Globe size={10} />
                      {project.url.replace('https://', '')}
                    </div>
                  </div>
                  <div className={`portfolio__browser-content portfolio__browser-content--${project.color}`}>
                    <div className={`portfolio__preview-icon portfolio__preview-icon--${project.color}`}>
                      <Icon size={34} strokeWidth={1.6} />
                    </div>
                    <div className="portfolio__preview-lines">
                      {[...Array(5)].map((_, j) => (
                        <div key={j} className={`portfolio__preview-line portfolio__preview-line--${j}`} />
                      ))}
                    </div>
                  </div>
                </div>

                {/* Hover overlay */}
                <div className={`portfolio__overlay ${hoveredId === project.id ? 'portfolio__overlay--visible' : ''}`}>
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="portfolio__visit-btn btn btn-primary"
                    id={`visit-${project.id}`}
                  >
                    <ExternalLink size={15} /> {t.portfolio.viewSite}
                  </a>
                </div>
              </div>

              {/* ── Info ── */}
              <div className="portfolio__info">
                <div className="portfolio__info-header">
                  <div>
                    <h3 className="portfolio__card-title">{data.title}</h3>
                    <p className={`portfolio__card-subtitle portfolio__card-subtitle--${project.color}`}>
                      {data.subtitle}
                    </p>
                  </div>
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`portfolio__link-icon portfolio__link-icon--${project.color}`}
                    aria-label={`Open ${data.title}`}
                  >
                    <ExternalLink size={16} />
                  </a>
                </div>

                <p className="portfolio__card-desc">{data.description || data.desc}</p>

                {/* Tech tags */}
                <div className="portfolio__tags">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className={`badge badge-${project.color === 'gold' ? 'gold' : 'cyan'}`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Featured ribbon */}
              {project.featured && (
                <div className="portfolio__ribbon">Featured</div>
              )}
            </div>
            )
          })}
        </div>

        {/* ── CTA ── */}
        <div className="portfolio__cta reveal">
          <p className="portfolio__cta-text">
            {t.portfolio.ctaText}
          </p>
          <a
            href="#contact"
            className="btn btn-primary"
            onClick={(e) => { e.preventDefault(); document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }); }}
            id="portfolio-start-project-btn"
          >
            {t.portfolio.ctaBtn} <ExternalLink size={15} />
          </a>
        </div>
      </div>
    </section>
  )
}
