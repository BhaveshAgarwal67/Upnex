import { useState } from 'react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import Loader from '../components/Loader'
import { useAPI } from '../hooks/useAPI'
import { generateQuestions, evaluateAnswer } from '../utils/api'

export default function PracticeTest() {
  const [topic, setTopic] = useState('')
  const [qType, setQType] = useState('mcq')
  const [numQ, setNumQ] = useState(5)
  const [evalTopic, setEvalTopic] = useState('')
  const [evalQuestion, setEvalQuestion] = useState('')
  const [evalAnswer, setEvalAnswer] = useState('')

  const genAPI = useAPI(generateQuestions)
  const evalAPI = useAPI(evaluateAnswer)

  return (
    <div style={{ maxWidth: 800, margin: '0 auto', padding: '40px 24px' }}>
      <h2 style={{ fontSize: 28, fontWeight: 700, marginBottom: 8 }}>🧪 Practice & Feedback</h2>
      <p style={{ color: 'var(--muted)', marginBottom: 32 }}>Generate questions and get instant AI evaluation on your answers.</p>

      {/* Generate Questions */}
      <div className="card" style={{ marginBottom: 24 }}>
        <h3 style={{ fontWeight: 700, marginBottom: 16 }}>Generate Questions</h3>

        <label className="label">Topic</label>
        <input
          className="input"
          value={topic}
          onChange={e => setTopic(e.target.value)}
          placeholder="e.g., Linked Lists, World War II..."
          style={{ marginBottom: 16 }}
        />

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
          <div>
            <label className="label">Question Type</label>
            <select className="input" value={qType} onChange={e => setQType(e.target.value)}>
              <option value="mcq">MCQ</option>
              <option value="short_answer">Short Answer</option>
            </select>
          </div>
          <div>
            <label className="label">Number of Questions</label>
            <input
              className="input"
              type="number"
              min={1}
              max={20}
              value={numQ}
              onChange={e => setNumQ(Number(e.target.value))}
            />
          </div>
        </div>

        <button
          className="btn btn-primary"
          onClick={() => topic.trim() && genAPI.call(topic.trim(), qType, numQ)}
          disabled={genAPI.loading || !topic.trim()}
        >
          {genAPI.loading ? 'Generating...' : '🧪 Generate Questions'}
        </button>
      </div>

      {genAPI.loading && <Loader text="Creating questions..." />}
      {genAPI.error && <div className="error-box">{genAPI.error}</div>}
      {genAPI.data && (
        <div className="card" style={{ marginBottom: 32 }}>
          <h4 style={{ fontWeight: 700, marginBottom: 16, color: 'var(--success)' }}>Questions</h4>
          <div className="prose">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>{genAPI.data.questions}</ReactMarkdown>
          </div>
        </div>
      )}

      {/* Evaluate Answer */}
      <div className="card" style={{ marginBottom: 24 }}>
        <h3 style={{ fontWeight: 700, marginBottom: 16 }}>Evaluate Your Answer</h3>

        <label className="label">Topic</label>
        <input className="input" value={evalTopic} onChange={e => setEvalTopic(e.target.value)}
          placeholder="Topic of the question" style={{ marginBottom: 12 }} />

        <label className="label">Question</label>
        <input className="input" value={evalQuestion} onChange={e => setEvalQuestion(e.target.value)}
          placeholder="Paste the question here" style={{ marginBottom: 12 }} />

        <label className="label">Your Answer</label>
        <textarea
          className="input"
          value={evalAnswer}
          onChange={e => setEvalAnswer(e.target.value)}
          placeholder="Type your answer..."
          rows={4}
          style={{ marginBottom: 16, resize: 'vertical' }}
        />

        <button
          className="btn btn-primary"
          onClick={() => evalAPI.call(evalTopic, evalQuestion, evalAnswer)}
          disabled={evalAPI.loading || !evalTopic || !evalQuestion || !evalAnswer}
        >
          {evalAPI.loading ? 'Evaluating...' : '📊 Evaluate Answer'}
        </button>
      </div>

      {evalAPI.loading && <Loader text="Evaluating your answer..." />}
      {evalAPI.error && <div className="error-box">{evalAPI.error}</div>}
      {evalAPI.data && (
        <div className="card">
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
            <h4 style={{ fontWeight: 700 }}>Feedback</h4>
            <span style={{
              padding: '4px 12px', borderRadius: 20, fontWeight: 700, fontSize: 14,
              background: evalAPI.data.score >= 7 ? 'rgba(62,207,142,0.15)' : evalAPI.data.score >= 4 ? 'rgba(240,164,41,0.15)' : 'rgba(255,100,100,0.15)',
              color: evalAPI.data.score >= 7 ? 'var(--success)' : evalAPI.data.score >= 4 ? 'var(--warning)' : '#ff6b6b',
            }}>
              Score: {evalAPI.data.score}/10
            </span>
          </div>
          <p style={{ color: '#c5cad8', lineHeight: 1.7, marginBottom: 16 }}>{evalAPI.data.feedback}</p>
          <div style={{ background: 'rgba(62,207,142,0.08)', border: '1px solid rgba(62,207,142,0.2)', borderRadius: 8, padding: 14 }}>
            <strong style={{ fontSize: 13, color: 'var(--success)' }}>✅ Correct Answer: </strong>
            <span style={{ fontSize: 14, color: '#c5cad8' }}>{evalAPI.data.correct_answer}</span>
          </div>
        </div>
      )}
    </div>
  )
}
