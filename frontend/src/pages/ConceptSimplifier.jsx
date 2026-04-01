import { useState } from 'react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import Loader from '../components/Loader'
import { useAPI } from '../hooks/useAPI'
import { explainConcept } from '../utils/api'

const modes = ['basic', 'detailed', 'exam-oriented']

export default function ConceptSimplifier() {
  const [topic, setTopic] = useState('')
  const [mode, setMode] = useState('basic')
  const { data, loading, error, call } = useAPI(explainConcept)

  const handleSubmit = () => {
    if (topic.trim()) call(topic.trim(), mode)
  }

  return (
    <div style={{ maxWidth: 800, margin: '0 auto', padding: '40px 24px' }}>
      <h2 style={{ fontSize: 28, fontWeight: 700, marginBottom: 8 }}>📖 Concept Simplifier</h2>
      <p style={{ color: 'var(--muted)', marginBottom: 32 }}>Enter any topic and get a clear, simple explanation.</p>

      <div className="card" style={{ marginBottom: 24 }}>
        <label className="label">Topic</label>
        <input
          className="input"
          value={topic}
          onChange={e => setTopic(e.target.value)}
          placeholder="e.g., Recursion, Photosynthesis, Newton's Laws..."
          onKeyDown={e => e.key === 'Enter' && handleSubmit()}
          style={{ marginBottom: 16 }}
        />

        <label className="label">Explanation Mode</label>
        <div style={{ display: 'flex', gap: 8, marginBottom: 20 }}>
          {modes.map(m => (
            <button
              key={m}
              className={`btn ${mode === m ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => setMode(m)}
            >
              {m}
            </button>
          ))}
        </div>

        <button className="btn btn-primary" onClick={handleSubmit} disabled={loading || !topic.trim()}>
          {loading ? 'Explaining...' : '✨ Explain'}
        </button>
      </div>

      {loading && <Loader text="Generating explanation..." />}
      {error && <div className="error-box">{error}</div>}

      {data && (
        <div className="card">
          <h3 style={{ fontWeight: 700, marginBottom: 16, color: 'var(--accent)' }}>
            {topic}
            <span style={{ marginLeft: 8, fontSize: 12 }} className="tag">{mode}</span>
          </h3>

          <div className="prose" style={{ marginBottom: 20 }}>
            <ReactMarkdown remarkPlugins={[remarkGfm]}>{data.explanation}</ReactMarkdown>
          </div>

          {data.examples?.length > 0 && (
            <>
              <h4 style={{ fontWeight: 600, marginBottom: 10, color: 'var(--success)' }}>Real-Life Examples</h4>
              <ul style={{ paddingLeft: 20, marginBottom: 20 }}>
                {data.examples.map((ex, i) => (
                  <li key={i} style={{ color: '#c5cad8', lineHeight: 1.7, marginBottom: 6 }}>{ex}</li>
                ))}
              </ul>
            </>
          )}

          {data.summary && (
            <div style={{ background: 'rgba(91,140,255,0.08)', border: '1px solid rgba(91,140,255,0.2)', borderRadius: 8, padding: 14 }}>
              <strong style={{ fontSize: 13, color: 'var(--accent)' }}>⚡ Summary: </strong>
              <span style={{ fontSize: 14, color: '#c5cad8' }}>{data.summary}</span>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
