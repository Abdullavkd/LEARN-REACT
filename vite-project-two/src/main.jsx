import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import AppTwo from './AppTwo.jsx'
import CountProvider from './Providers/CountProvider.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <CountProvider>
      {/* <App /> */}
      <AppTwo/>
    </CountProvider>
  </StrictMode>,
)
