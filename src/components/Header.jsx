import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { profile } from '../data/content'

function Header() {
  const { pathname, hash } = useLocation()
  const navClass = ({ isActive }) => `pill-nav__link${isActive ? ' is-active' : ''}`
  const contactActive = pathname === '/' && hash === '#contact'

  // The About page needs a different glass once content slides under the menu
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 24)
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])

  return (
    <header className={`header${scrolled ? ' is-scrolled' : ''}`}>
      <div className="pill-nav">
        <Link className="pill-nav__name" to="/">
          {profile.name}
        </Link>
        <nav className="pill-nav__links" aria-label="Main">
          <NavLink to="/library" className={navClass}>
            Library
          </NavLink>
          <NavLink to="/about" className={navClass}>
            About
          </NavLink>
          <Link
            to="/#contact"
            className={`pill-nav__link${contactActive ? ' is-active' : ''}`}
          >
            Contact
          </Link>
        </nav>
      </div>
    </header>
  )
}

export default Header
