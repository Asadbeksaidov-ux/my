import { useState, useEffect } from 'react'
import { Menu, X, Code2 } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import './Navbar.css'

export default function Navbar() {
  const { lang, t, toggleLang } = useLanguage()
  const [menuOpen,   setMenuOpen]   = useState(false)
  const [scrolled,   setScrolled]   = useState(false)
  const [activeLink, setActiveLink] = useState('#home')

  const NAV_LINKS = [
    { label: t.nav.home,      href: '#home' },
    { label: t.nav.about,     href: '#about' },
    { label: t.nav.services,  href: '#services' },
    { label: t.nav.portfolio, href: '#portfolio' },
    { label: t.nav.contact,   href: '#contact' },
  ]

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const sections = ['home','about','services','portfolio','contact']
    const observer = new IntersectionObserver(
      (entries) => { entries.forEach((e) => { if (e.isIntersecting) setActiveLink(`#${e.target.id}`) }) },
      { threshold: 0.4 }
    )
    sections.forEach((id) => { const el = document.getElementById(id); if (el) observer.observe(el) })
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const onResize = () => { if (window.innerWidth > 768) setMenuOpen(false) }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  const handleNavClick = (href) => {
    setActiveLink(href)
    setMenuOpen(false)
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`} role="banner">
      <div className="navbar__inner container">
        {/* Logo */}
        <a href="#home" className="navbar__logo" onClick={(e) => { e.preventDefault(); handleNavClick('#home') }} aria-label="Home">
          <img src="/logo.png" alt="AS.dev Logo" style={{ height: '36px', width: 'auto' }} />
        </a>

        {/* Desktop nav */}
        <nav className="navbar__nav" aria-label="Main navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`navbar__link ${activeLink === link.href ? 'navbar__link--active' : ''}`}
              onClick={(e) => { e.preventDefault(); handleNavClick(link.href) }}
            >
              {link.label}
              <span className="navbar__link-underline" />
            </a>
          ))}
        </nav>

        {/* Language switcher + CTA */}
        <div className="navbar__right">
          <button
            className="navbar__lang"
            onClick={toggleLang}
            aria-label="Switch language"
            id="lang-toggle-btn"
          >
            <span className={lang === 'en' ? 'navbar__lang-active' : ''}>EN</span>
            <span className="navbar__lang-sep">|</span>
            <span className={lang === 'ru' ? 'navbar__lang-active' : ''}>RU</span>
          </button>

          <a
            href="#contact"
            className="navbar__cta btn btn-primary"
            onClick={(e) => { e.preventDefault(); handleNavClick('#contact') }}
          >
            {t.nav.hire}
          </a>
        </div>

        {/* Hamburger */}
        <button
          className={`navbar__hamburger ${menuOpen ? 'navbar__hamburger--open' : ''}`}
          onClick={() => setMenuOpen((v) => !v)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          id="hamburger-btn"
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <div className={`navbar__drawer ${menuOpen ? 'navbar__drawer--open' : ''}`} aria-hidden={!menuOpen}>
        <nav className="navbar__drawer-nav" aria-label="Mobile navigation">
          {NAV_LINKS.map((link, i) => (
            <a
              key={link.href}
              href={link.href}
              className={`navbar__drawer-link ${activeLink === link.href ? 'navbar__drawer-link--active' : ''}`}
              style={{ transitionDelay: menuOpen ? `${i * 0.06}s` : '0s' }}
              onClick={(e) => { e.preventDefault(); handleNavClick(link.href) }}
            >
              <span className="navbar__drawer-num">0{i + 1}</span>
              {link.label}
            </a>
          ))}

          {/* Language switcher in drawer */}
          <button
            className="navbar__drawer-lang"
            onClick={toggleLang}
            style={{ transitionDelay: menuOpen ? '0.32s' : '0s' }}
            id="drawer-lang-btn"
          >
            <span className={lang === 'en' ? 'navbar__lang-active' : ''}>EN</span>
            <span className="navbar__lang-sep">|</span>
            <span className={lang === 'ru' ? 'navbar__lang-active' : ''}>RU</span>
          </button>

          <a
            href="#contact"
            className="btn btn-primary navbar__drawer-cta"
            style={{ transitionDelay: menuOpen ? '0.40s' : '0s' }}
            onClick={(e) => { e.preventDefault(); handleNavClick('#contact') }}
          >
            {t.nav.hire}
          </a>
        </nav>
      </div>

      {menuOpen && <div className="navbar__overlay" onClick={() => setMenuOpen(false)} aria-hidden="true" />}
    </header>
  )
}
