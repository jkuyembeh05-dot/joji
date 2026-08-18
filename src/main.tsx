import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.tsx'
import { ErrorBoundary } from './components/ErrorBoundary.tsx'
import './index.css'
import { registerSW } from 'virtual:pwa-register'

// Register service worker for PWA
registerSW({
  immediate: true,
  onRegisterError(error) {
    console.error('Service worker registration failed:', error)
  },
})

const rootElement = document.getElementById('root')
if (!rootElement) {
  throw new Error('Unable to start the app: no element with id "root" was found in the document.')
}

ReactDOM.createRoot(rootElement).render(
  <React.StrictMode>
    <ErrorBoundary title="The app failed to load">
      <App />
    </ErrorBoundary>
  </React.StrictMode>,
)
