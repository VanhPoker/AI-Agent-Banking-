
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from '@/App.jsx'
import '@/index.css'

// Prevent some console errors and ensure proper initialization
if (typeof window !== 'undefined') {
  window.__WS_TOKEN__ = window.__WS_TOKEN__ || '';
}

// Initialize the app with proper error boundaries
const root = ReactDOM.createRoot(document.getElementById('root'))
root.render(<App />)
