import { Link, useLocation } from 'react-router-dom'

export default function Navbar() {
  const { pathname } = useLocation()

  const navItems = [
    { path: '/', label: '🏠 Home' },
    { path: '/concept', label: '📖 Concept' },
    { path: '/planner', label: '📅 Planner' },
    { path: '/practice', label: '🧪 Practice' },
    { path: '/career', label: '🚀 Career' },
  ]

  return (
    <nav style={{
      background: 'var(--surface)',
      borderBottom: '1px solid var(--border)',
      padding: '0 24px',
      display: 'flex',
      alignItems: 'center',
      gap: 4,
      height: 60,
      position: 'sticky',
      top: 0,
      zIndex: 100,
    }}>
      <Link to="/" style={{
        fontWeight: 700,
        fontSize: 18,
        color: 'var(--accent)',
        textDecoration: 'none',
        marginRight: 24,
        letterSpacing: '-0.03em',
      }}>
        ⚡ Upnex AI
      </Link>
      {navItems.map(item => (
        <Link
          key={item.path}
          to={item.path}
          style={{
            padding: '6px 14px',
            borderRadius: 8,
            textDecoration: 'none',
            fontSize: 14,
            fontWeight: 500,
            color: pathname === item.path ? 'var(--accent)' : 'var(--muted)',
            background: pathname === item.path ? 'rgba(91,140,255,0.1)' : 'transparent',
            transition: 'all 0.2s',
          }}
        >
          {item.label}
        </Link>
      ))}
    </nav>
  )
}
