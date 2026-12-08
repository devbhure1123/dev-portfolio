import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  Menu, X, Sun, Moon, House, FolderKanban,
  UserRound, BriefcaseBusiness, Mail
} from 'lucide-react'
import { navigation, siteConfig } from '../../data/site'

const navIcons = {
  '/': House,
  '/projects': FolderKanban,
  '/about': UserRound,
  '/experience': BriefcaseBusiness,
  '/contact': Mail,
}

export default function Navbar({ theme, toggleTheme }) {
  const [open, setOpen] = useState(false)

  return (
    <header className="site-header">
      <NavLink to="/" className="brand" onClick={() => setOpen(false)}>
        {siteConfig.name}<span>.</span>
      </NavLink>

      <div className="navbar">
        <nav className={`nav-links ${open ? 'nav-open' : ''}`}>
          {navigation.map((item) => {
            const Icon = navIcons[item.path]

            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                onClick={() => setOpen(false)}
                aria-label={item.label}
                title={item.label}
                className={({ isActive }) => isActive ? 'active' : ''}
              >
                {({ isActive }) => (
                  <>
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-indicator"
                        className="nav-active-indicator"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}
                    <Icon className="nav-link-icon" size={19} strokeWidth={2} />
                    {isActive && <span className="nav-link-label">{item.label}</span>}
                  </>
                )}
              </NavLink>
            )
          })}
        </nav>

        <div className="nav-actions">
          <button
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
            title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
          >
            {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
          </button>

          <button
            className="menu-toggle"
            onClick={() => setOpen(!open)}
            aria-label={open ? 'Close navigation' : 'Open navigation'}
            aria-expanded={open}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  )
}
