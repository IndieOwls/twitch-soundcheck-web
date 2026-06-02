import { useState, useRef, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useThemeMode } from '../../app/theme/useThemeMode'
import { useTranslation } from '../../app/i18n'
import { SkipLink } from '../primitives/SkipLink'
import * as styles from './Navbar.css'
import { clsx } from '../../utils/clsx'

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const { mode, toggle } = useThemeMode()
  const { t } = useTranslation()
  const navRef = useRef<HTMLElement>(null)

  useEffect(() => {
    if (!menuOpen) return

    function handleKey(e: KeyboardEvent) {
      if (e.key === 'Escape') setMenuOpen(false)
    }

    function handleClick(e: MouseEvent) {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setMenuOpen(false)
      }
    }

    document.addEventListener('keydown', handleKey)
    document.addEventListener('mousedown', handleClick)
    return () => {
      document.removeEventListener('keydown', handleKey)
      document.removeEventListener('mousedown', handleClick)
    }
  }, [menuOpen])

  function closeMenu() {
    setMenuOpen(false)
  }

  return (
    <>
      <SkipLink href="#main-content">{t('nav.skip')}</SkipLink>
      <nav ref={navRef} className={styles.nav} aria-label="Main">
        <Link to="/" className={styles.brand} aria-label="Twitch Soundcheck Home">
          {t('nav.brand')}
        </Link>

        <button
          className={styles.hamburger}
          onClick={() => setMenuOpen((p) => !p)}
          aria-expanded={menuOpen}
          aria-controls="nav-menu"
          aria-label="Menu"
        >
          {menuOpen ? '✕' : '☰'}
        </button>

        <div
          id="nav-menu"
          className={clsx(styles.navLinks, menuOpen && styles.navLinksOpen)}
          role="list"
        >
          <Link to="/" className={styles.navLink} onClick={closeMenu} role="listitem">
            {t('nav.home')}
          </Link>
          <Link to="/about" className={styles.navLink} onClick={closeMenu} role="listitem">
            {t('nav.about')}
          </Link>
          <span className={styles.divider} aria-hidden="true" role="listitem">
            |
          </span>
          <button className={styles.toggleBtn} onClick={toggle} role="listitem">
            {mode === 'light' ? 'Dark' : 'Light'}
          </button>
        </div>
      </nav>
    </>
  )
}
