import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './index.css'

// Force inline styles to verify React is working
const root = ReactDOM.createRoot(document.getElementById('root'))

// Test if React renders
root.render(
  <div>
    <App />
  </div>
)