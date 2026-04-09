import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Chat from './components/Chat.jsx'
import ResumeAnalyzer from './components/ResumeAnalyzer.jsx'
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ResumeAnalyzer />
  </StrictMode>,
)
