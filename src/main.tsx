import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
// index.tsx or main.tsx
import { Buffer } from 'buffer';

window.Buffer = Buffer; // 👈 This makes Buffer available globally


createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
