import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import ConceptSimplifier from './pages/ConceptSimplifier'
import StudyPlanner from './pages/StudyPlanner'
import PracticeTest from './pages/PracticeTest'
import CareerGuide from './pages/CareerGuide'
import './styles/globals.css'

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/concept" element={<ConceptSimplifier />} />
          <Route path="/planner" element={<StudyPlanner />} />
          <Route path="/practice" element={<PracticeTest />} />
          <Route path="/career" element={<CareerGuide />} />
        </Routes>
      </main>
    </BrowserRouter>
  )
}
