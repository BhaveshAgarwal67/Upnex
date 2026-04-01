import axios from 'axios'

const api = axios.create({ baseURL: '/api' })

export const explainConcept = (topic, mode) =>
  api.post('/concept/explain', { topic, mode })

export const generatePlan = (subjects, deadline_days, hours_per_day, goal) =>
  api.post('/planner/generate', { subjects, deadline_days, hours_per_day, goal })

export const generateQuestions = (topic, question_type, num_questions) =>
  api.post('/practice/generate', { topic, question_type, num_questions })

export const evaluateAnswer = (topic, question, answer) =>
  api.post('/practice/evaluate', { topic, question, answer })

export const recommendCareers = (interests, skills, education_level, preferred_work_style) =>
  api.post('/career/recommend', { interests, skills, education_level, preferred_work_style })
