import { useState } from 'react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import Loader from '../components/Loader'
import { useAPI } from '../hooks/useAPI'
import { generatePlan } from '../utils/api'

export default function StudyPlanner() {
  const [subjectInput, setSubjectInput] = useState('')
  const [subjects, setSubjects] = useState([])
  const [deadlineDays, setDeadlineDays] = useState(14)
  const [hoursPerDay, setHoursPerDay] = useState(3)
  const [goal, setGoal] = useState('exam preparation')
  const { data, loading, error, call } = useAPI(generatePlan)

  const addSubject = () => {
    const s = subjectInput.trim()
    if (s && !subjects.includes(s)) {
      setSubjects([...subjects, s])
      setSubjectInput('')
    }
  }

  const removeSubject = (s) => setSubjects(subjects.filter(x => x !== s))

  const handleSubmit = () => {
    if (subjects.length > 0) call(subjects, deadlineDays, hoursPerDay, goal)
  }

  return (
    <div style={{ maxWidth: 800, margin: '0 auto', padding: '40px 24px' }}>
      <h2 style={{ fontSize: 28, fontWeight: 700, marginBottom: 8 }}>📅 Smart Study Planner</h2>
      <p style={{ color: 'var(--muted)', marginBottom: 32 }}>Get a personalized day-wise study schedule tailored to your deadlines.</p>

      <div className="card" style={{ marginBottom: 24 }}>
        <label className="label">Subjects</label>
        <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
          <input
            className="input"
            value={subjectInput}
            onChange={e => setSubjectInput(e.target.value)}
            placeholder="e.g., Mathematics, Physics..."
            onKeyDown={e => e.key === 'Enter' && addSubject()}
          />
          <button className="btn btn-secondary" onClick={addSubject}>Add</button>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 20 }}>
          {subjects.map(s => (
            <span key={s} className="tag" style={{ cursor: 'pointer' }} onClick={() => removeSubject(s)}>
              {s} ✕
            </span>
          ))}
          {subjects.length === 0 && <span style={{ fontSize: 13, color: 'var(--muted)' }}>No subjects added yet.</span>}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
          <div>
            <label className="label">Days Until Deadline</label>
            <input
              className="input"
              type="number"
              min={1}
              max={90}
              value={deadlineDays}
              onChange={e => setDeadlineDays(Number(e.target.value))}
            />
          </div>
          <div>
            <label className="label">Study Hours / Day</label>
            <input
              className="input"
              type="number"
              min={0.5}
              max={16}
              step={0.5}
              value={hoursPerDay}
              onChange={e => setHoursPerDay(Number(e.target.value))}
            />
          </div>
        </div>

        <label className="label">Goal</label>
        <input
          className="input"
          value={goal}
          onChange={e => setGoal(e.target.value)}
          placeholder="e.g., exam preparation, project submission..."
          style={{ marginBottom: 20 }}
        />

        <button
          className="btn btn-primary"
          onClick={handleSubmit}
          disabled={loading || subjects.length === 0}
        >
          {loading ? 'Generating...' : '📅 Generate Plan'}
        </button>
      </div>

      {loading && <Loader text="Building your study plan..." />}
      {error && <div className="error-box">{error}</div>}

      {data && (
        <div className="card">
          <h3 style={{ fontWeight: 700, marginBottom: 4 }}>Your Study Plan</h3>
          <p style={{ fontSize: 13, color: 'var(--muted)', marginBottom: 20 }}>
            {subjects.join(', ')} · {deadlineDays} days · {hoursPerDay}h/day
          </p>
          <div className="prose">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>{data.plan}</ReactMarkdown>
          </div>
        </div>
      )}
    </div>
  )
}
