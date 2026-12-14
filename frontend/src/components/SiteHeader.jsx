import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Heart, Menu, Scale, X } from 'lucide-react'
import { useApp } from '../hooks/useApp.js'

const navItems = [
  ['Discover', '/discover'],
  ['Smart search', '/assistant'],
  ['How it works', '/#how-it-works'],
  ['For owners', '/owner'],
]

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false)
  const { wishlist, comparison } = useApp()

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link className="brand" to="/" aria-label="Heaven Apartments home">
          <span className="brand-mark">H</span>
          <span className="brand-copy">
            <strong>heaven</strong>
            <small>APARTMENTS</small>
          </span>
        </Link>

        <button
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
          className="icon-button mobile-menu-button"
          onClick={() => setMenuOpen((open) => !open)}
          type="button"
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>

        <nav className={`main-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Main navigation">
          {navItems.map(([label, path]) => (
            <NavLink
              key={label}
              onClick={() => setMenuOpen(false)}
              to={path}
              className={({ isActive }) =>
                `nav-link ${isActive && path !== '/#how-it-works' ? 'active' : ''}`
              }
            >
              {label}
            </NavLink>
          ))}
          <div className="mobile-nav-actions">
            <Link to="/login" onClick={() => setMenuOpen(false)}>Log in</Link>
            <Link className="button button-primary" to="/register" onClick={() => setMenuOpen(false)}>
              Get started
            </Link>
          </div>
        </nav>

        <div className="header-actions">
          <Link className="header-icon-link" to="/dashboard/wishlist" aria-label={`Wishlist, ${wishlist.length} saved`}>
            <Heart size={18} />
            {wishlist.length > 0 && <span className="count-badge">{wishlist.length}</span>}
          </Link>
          <Link className="header-icon-link" to="/compare" aria-label={`Compare, ${comparison.length} selected`}>
            <Scale size={18} />
            {comparison.length > 0 && <span className="count-badge">{comparison.length}</span>}
          </Link>
          <Link className="header-login" to="/login">Log in</Link>
          <Link className="button button-primary header-cta" to="/register">Get started</Link>
        </div>
      </div>
    </header>
  )
}
