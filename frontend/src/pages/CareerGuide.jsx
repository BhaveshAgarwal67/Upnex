import { useState } from 'react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import Loader from '../components/Loader'
import { useAPI } from '../hooks/useAPI'
import { recommendCareers } from '../utils/api'

const workStyles = ['flexible', 'structured', 'remote', 'fieldwork', 'creative', 'research']
const educationLevels = ['10th Grade', '12th Grade', 'Undergraduate', 'Postgraduate', 'Diploma']

export default function CareerGuide() {
  const [interestInput, setInterestInput] = useState('')
  const [interests, setInterests] = useState([])
  const [skillInput, setSkillInput] = useState('')
  const [skills, setSkills] = useState([])
  const [education, setEducation] = useState('Undergraduate')
  const [workStyle, setWorkStyle] = useState('flexible')
  const { data, loading, error, call } = useAPI(recommendCareers)

  const addItem = (input, setInput, list, setList) => {
    const val = input.trim()
    if (val && !list.includes(val)) {
      setList([...list, val])
      setInput('')
    }
  }

  const removeItem = (val, list, setList) => setList(list.filter(x => x !== val))

  const handleSubmit = () => {
    if (interests.length > 0 && skills.length > 0)
      call(interests, skills, education, workStyle)
  }

  return (
    <div style={{ maxWidth: 800, margin: '0 auto', padding: '40px 24px' }}>
      <h2 style={{ fontSize: 28, fontWeight: 700, marginBottom: 8 }}>🚀 Career Guide</h2>
      <p style={{ color: 'var(--muted)', marginBottom: 32 }}>Discover career paths perfectly matched to your interests, skills, and goals.</p>

      <div className="card" style={{ marginBottom: 24 }}>
        <label className="label">Your Interests</label>
        <div style={{ display: 'flex', gap: 8, marginBottom: 10 }}>
          <input className="input" value={interestInput} onChange={e => setInterestInput(e.target.value)}
            placeholder="e.g., coding, biology, design..."
            onKeyDown={e => e.key === 'Enter' && addItem(interestInput, setInterestInput, interests, setInterests)} />
          <button className="btn btn-secondary" onClick={() => addItem(interestInput, setInterestInput, interests, setInterests)}>Add</button>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 20 }}>
          {interests.map(s => (
            <span key={s} className="tag" style={{ cursor: 'pointer', borderColor: 'rgba(91,140,255,0.4)', color: 'var(--accent)' }}
              onClick={() => removeItem(s, interests, setInterests)}>{s} ✕</span>
          ))}
          {interests.length === 0 && <span style={{ fontSize: 13, color: 'var(--muted)' }}>No interests added yet.</span>}
        </div>

        <label className="label">Your Skills</label>
        <div style={{ display: 'flex', gap: 8, marginBottom: 10 }}>
          <input className="input" value={skillInput} onChange={e => setSkillInput(e.target.value)}
            placeholder="e.g., Python, drawing, communication..."
            onKeyDown={e => e.key === 'Enter' && addItem(skillInput, setSkillInput, skills, setSkills)} />
          <button className="btn btn-secondary" onClick={() => addItem(skillInput, setSkillInput, skills, setSkills)}>Add</button>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 20 }}>
          {skills.map(s => (
            <span key={s} className="tag" style={{ cursor: 'pointer', borderColor: 'rgba(62,207,142,0.4)', color: 'var(--success)' }}
              onClick={() => removeItem(s, skills, setSkills)}>{s} ✕</span>
          ))}
          {skills.length === 0 && <span style={{ fontSize: 13, color: 'var(--muted)' }}>No skills added yet.</span>}
        </div>

        <label className="label">Education Level</label>
        <select className="input" value={education} onChange={e => setEducation(e.target.value)} style={{ marginBottom: 16 }}>
          {educationLevels.map(l => <option key={l} value={l}>{l}</option>)}
        </select>

        <label className="label">Preferred Work Style</label>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 24 }}>
          {workStyles.map(ws => (
            <button key={ws} className={`btn ${workStyle === ws ? 'btn-primary' : 'btn-secondary'}`}
              style={{ fontSize: 13, padding: '6px 14px' }} onClick={() => setWorkStyle(ws)}>
              {ws}
            </button>
          ))}
        </div>

        <button className="btn btn-primary" onClick={handleSubmit}
          disabled={loading || interests.length === 0 || skills.length === 0}>
          {loading ? 'Analyzing...' : '🚀 Find My Career Path'}
        </button>
      </div>

      {loading && <Loader text="Analyzing your profile..." />}
      {error && <div className="error-box">{error}</div>}

      {data && (
        <div className="card">
          <h3 style={{ fontWeight: 700, marginBottom: 20, color: 'var(--warning)' }}>🎯 Your Career Recommendations</h3>
          <div className="prose">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>{data.careers}</ReactMarkdown>
          </div>
        </div>
      )}
    </div>
  )
}
