import React from 'react'
import SettingsForm from './components/SettingsForm'

export const App: React.FC = () => {
  const envInfo = [
    { label: 'Frontend Toolchain', value: 'Vite 5 + React 18' },
    { label: 'Language', value: 'TypeScript 5 (Strict Mode)' },
    { label: 'Environment Status', value: 'Ready & Verified' },
    { label: 'Assignment Target', value: 'FE-01: Toolchain Baseline' },
  ]

  return (
    <main className="card">
      <div className="badge">
        <span className="badge-dot" />
        Environment Active
      </div>

      <h1>FlyRank FE-01 Assignment</h1>
      <p className="subtitle">
        Frontend AI Engineering Internship — Environment &amp; Toolchain Setup
      </p>

      <div className="status-grid">
        {envInfo.map((item, idx) => (
          <div key={idx} className="status-item">
            <div className="status-label">{item.label}</div>
            <div className="status-value">{item.value}</div>
          </div>
        ))}
      </div>

      {/* Settings form added below the environment status to preserve existing UI */}
      <SettingsForm />
    </main>
  )
}

export default App
