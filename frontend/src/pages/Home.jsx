import { Link } from 'react-router-dom'

const features = [
  {
    icon: '📖',
    title: 'Concept Simplifier',
    desc: 'Understand any topic in simple terms with real-life examples.',
    path: '/concept',
    color: '#5b8cff',
  },
  {
    icon: '📅',
    title: 'Smart Study Planner',
    desc: 'Get a personalized day-wise study plan based on your deadlines.',
    path: '/planner',
    color: '#7c5cfc',
  },
  {
    icon: '🧪',
    title: 'Practice & Feedback',
    desc: 'Test yourself with MCQs and get instant AI-powered feedback.',
    path: '/practice',
    color: '#3ecf8e',
  },
  {
    icon: '🚀',
    title: 'Career Guide',
    desc: 'Discover your ideal career path with structured roadmaps.',
    path: '/career',
    color: '#f0a429',
  },
]

export default function Home() {
  return (
    <div style={{ maxWidth: 900, margin: '0 auto', padding: '60px 24px' }}>
      <div style={{ textAlign: 'center', marginBottom: 60 }}>
        <div style={{ fontSize: 48, marginBottom: 16 }}>⚡</div>
        <h1 style={{ fontSize: 42, fontWeight: 700, letterSpacing: '-0.03em', marginBottom: 16 }}>
          Upnex AI
        </h1>
        <p style={{ fontSize: 18, color: 'var(--muted)', maxWidth: 500, margin: '0 auto' }}>
          Your AI-powered Study Copilot & Career Guide. Learn smarter, plan better, grow faster.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16 }}>
        {features.map(f => (
          <Link key={f.path} to={f.path} style={{ textDecoration: 'none' }}>
            <div className="card" style={{
              cursor: 'pointer',
              transition: 'all 0.2s',
              borderTop: `3px solid ${f.color}`,
            }}
              onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-4px)'}
              onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
            >
              <div style={{ fontSize: 32, marginBottom: 12 }}>{f.icon}</div>
              <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 8 }}>{f.title}</h3>
              <p style={{ fontSize: 14, color: 'var(--muted)', lineHeight: 1.6 }}>{f.desc}</p>
            </div>
          </Link>
        ))}
      </div>

      <div style={{ marginTop: 48, textAlign: 'center', color: 'var(--muted)', fontSize: 13 }}>
        <p>Follow the learning flow: <strong style={{ color: 'var(--text)' }}>Plan → Learn → Practice → Improve → Decide</strong></p>
      </div>
    </div>
  )
}
