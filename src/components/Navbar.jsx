import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { Phone, Wheat } from 'lucide-react'

const LINKS = [
  { to: '/', label: 'Home' },
  { to: '/products', label: 'Products' },
  { to: '/about', label: 'About' },
  { to: '/master-classes', label: 'Master Classes' },
  { to: '/contacts', label: 'Contacts' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="nav">
      <div className="container nav__row">
        <NavLink to="/" className="nav__logo" onClick={() => setOpen(false)}>
          <Wheat size={22} color="#a8562e" />
          Eco <em>Bread</em>
        </NavLink>

        <nav className="nav__links">
          {LINKS.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === '/'}
              className={({ isActive }) => `nav__link${isActive ? ' active' : ''}`}
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="nav__actions">
          <span className="nav__phone">
            <Phone size={14} /> +996 709 000 757
          </span>
          <NavLink to="/products" className="btn btn--primary btn--sm">
            Order Bread
          </NavLink>
          <button
            className={`nav__burger${open ? ' open' : ''}`}
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <span /><span /><span />
          </button>
        </div>
      </div>

      <div className={`nav__mobile container${open ? ' open' : ''}`}>
        {LINKS.map((l) => (
          <NavLink
            key={l.to}
            to={l.to}
            end={l.to === '/'}
            className={({ isActive }) => `nav__link${isActive ? ' active' : ''}`}
            onClick={() => setOpen(false)}
          >
            {l.label}
          </NavLink>
        ))}
      </div>
    </header>
  )
}
