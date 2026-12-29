import { Link, NavLink, useLocation } from 'react-router-dom'
import { profile } from '../data/content'
import ThemeToggle from './ThemeToggle'

function Header() {
  const { pathname, hash } = useLocation()
  const navClass = ({ isActive }) => `pill-nav__link${isActive ? ' is-active' : ''}`
  const contactActive = pathname === '/' && hash === '#contact'

  return (
    <header className="header">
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
          <ThemeToggle />
        </nav>
      </div>
    </header>
  )
}

export default Header
