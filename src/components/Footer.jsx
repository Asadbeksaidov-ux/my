import { ArrowUp, Github, Linkedin, Code2 } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import './Footer.css'

const TELEGRAM_USERNAME = 'Asadbek_Saidoov'

const SOCIAL_LINKS = [
  {
    id: 'github',
    label: 'GitHub',
    href: 'https://github.com/',
    icon: <Github size={18} />,
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    href: 'https://linkedin.com/',
    icon: <Linkedin size={18} />,
  },
  {
    id: 'telegram',
    label: 'Telegram',
    href: `https://t.me/${TELEGRAM_USERNAME}`,
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
      </svg>
    ),
  },
]

const NAV_LINKS_DATA = [
  { id: 'home',      href: '#home' },
  { id: 'about',     href: '#about' },
  { id: 'services',  href: '#services' },
  { id: 'portfolio', href: '#portfolio' },
  { id: 'contact',   href: '#contact' },
]

export default function Footer() {
  const { t } = useLanguage()
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleNavClick = (e, href) => {
    e.preventDefault()
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer className="footer" role="contentinfo">
      {/* Top wave divider */}
      <div className="footer__wave" aria-hidden="true">
        <svg viewBox="0 0 1440 60" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0,30 C240,60 480,0 720,30 C960,60 1200,0 1440,30 L1440,60 L0,60 Z" fill="rgba(212,175,55,0.04)" />
        </svg>
      </div>

      <div className="container footer__inner">
        {/* Brand */}
        <div className="footer__brand">
          <div className="footer__logo">
            <span className="footer__logo-icon"><Code2 size={16} /></span>
            <span className="footer__logo-text">
              <span className="footer__logo-as">AS</span>
              <span className="footer__logo-dev">.dev</span>
            </span>
          </div>
          <p className="footer__tagline">
            {t.footer.tagline}
          </p>
          <p className="footer__tagline footer__tagline--small">
            {t.footer.taglineSub}
          </p>

          {/* Social links */}
          <div className="footer__socials">
            {SOCIAL_LINKS.map((s) => (
              <a
                key={s.id}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="footer__social"
                aria-label={s.label}
                id={`footer-social-${s.id}`}
              >
                {s.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Quick nav */}
        <nav className="footer__nav" aria-label="Footer navigation">
          <h4 className="footer__nav-title">{t.footer.navTitle}</h4>
          {NAV_LINKS_DATA.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="footer__nav-link"
              onClick={(e) => handleNavClick(e, link.href)}
            >
              {t.nav[link.id]}
            </a>
          ))}
        </nav>

        {/* Contact quick info */}
        <div className="footer__contact-info">
          <h4 className="footer__nav-title">{t.footer.contactTitle}</h4>
          <a
            href={`https://t.me/${TELEGRAM_USERNAME}`}
            target="_blank"
            rel="noopener noreferrer"
            className="footer__nav-link"
            id="footer-telegram-link"
          >
            Telegram: @{TELEGRAM_USERNAME}
          </a>
          <p className="footer__nav-link">{t.contact.locationValue}</p>
          <p className="footer__nav-link">UTC+5 (Tashkent Time)</p>
          <div className="footer__avail">
            <div className="footer__avail-dot" />
            {t.footer.openToWork}
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="footer__bottom">
        <div className="container footer__bottom-inner">
          <p className="footer__copy">
            © {new Date().getFullYear()} <strong>Asadbek Saidov</strong>. {t.footer.copyright}
          </p>
          <p className="footer__made">
            {t.footer.crafted.split('♥')[0]}
            <span className="footer__heart">♥</span>
            {t.footer.crafted.split('♥')[1]}
          </p>
          <button
            className="footer__back-top"
            onClick={scrollToTop}
            aria-label="Back to top"
            id="back-to-top-btn"
          >
            <ArrowUp size={16} />
          </button>
        </div>
      </div>
    </footer>
  )
}
