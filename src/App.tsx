import React, { useEffect, useState } from 'react'
import { SettingsForm } from './components/SettingsForm'

export const App: React.FC = () => {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      return 'dark'
    }
    return 'light'
  })

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))
  }

  return (
    <div className="app-container">
      {/* Top Header Bar */}
      <header className="app-header">
        <div className="brand-group">
          <div className="brand-icon" aria-hidden="true">
            ⚡
          </div>
          <div className="brand-info">
            <h1 className="brand-title">FlyRank Account Settings</h1>
            <p className="brand-subtitle">Frontend AI Engineering Internship — Environment &amp; Settings Form</p>
          </div>
        </div>

        <div className="header-actions">
          <div className="status-badge">
            <span className="status-badge-dot" />
            <span>Environment Active</span>
          </div>

          <button
            type="button"
            className="theme-toggle-btn"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          >
            {theme === 'dark' ? '☀️' : '🌙'}
          </button>
        </div>
      </header>

      {/* Main Settings Card */}
      <main className="main-content-card">
        <SettingsForm />
      </main>

      {/* Footer Info */}
      <footer className="app-footer">
        <span>React 18 + Vite 5 + TypeScript 5 (Strict Mode)</span>
        <span className="footer-divider">•</span>
        <span>Real-time &amp; On-Submit Validation Active</span>
      </footer>
    </div>
  )
}

export default App
