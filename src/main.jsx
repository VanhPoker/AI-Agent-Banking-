
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from '@/App.jsx'
import '@/index.css'

// Prevent some console errors
if (typeof window !== 'undefined') {
  window.__WS_TOKEN__ = window.__WS_TOKEN__ || '';
}

ReactDOM.createRoot(document.getElementById('root')).render(
    <App />
) 
