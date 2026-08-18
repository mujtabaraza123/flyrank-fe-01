import React from 'react'
import { PasswordAnalysis } from '../types/settings'

interface PasswordStrengthIndicatorProps {
  analysis: PasswordAnalysis
  visible: boolean
}

export const PasswordStrengthIndicator: React.FC<PasswordStrengthIndicatorProps> = ({
  analysis,
  visible,
}) => {
  if (!visible) return null

  const getBarColor = (score: number) => {
    switch (score) {
      case 1:
        return 'var(--danger-color, #ef4444)'
      case 2:
        return 'var(--warning-color, #f59e0b)'
      case 3:
        return 'var(--info-color, #3b82f6)'
      case 4:
        return 'var(--success-color, #10b981)'
      default:
        return 'var(--border-color, #e2e8f0)'
    }
  }

  const getStrengthLabel = (score: number) => {
    switch (score) {
      case 0:
        return 'Too Weak'
      case 1:
        return 'Weak'
      case 2:
        return 'Fair'
      case 3:
        return 'Good'
      case 4:
        return 'Strong'
      default:
        return ''
    }
  }

  return (
    <div className="password-strength-container" aria-live="polite">
      <div className="strength-header">
        <span className="strength-text-label">Password Strength:</span>
        <span
          className={`strength-badge strength-${analysis.strength}`}
          style={{ color: getBarColor(analysis.score) }}
        >
          {getStrengthLabel(analysis.score)}
        </span>
      </div>

      <div className="strength-bars" role="progressbar" aria-valuenow={analysis.score} aria-valuemin={0} aria-valuemax={4}>
        {[1, 2, 3, 4].map((step) => (
          <div
            key={step}
            className="strength-bar-segment"
            style={{
              backgroundColor:
                step <= analysis.score ? getBarColor(analysis.score) : undefined,
            }}
          />
        ))}
      </div>

      <ul className="strength-rules-list">
        {analysis.rules.map((rule) => (
          <li
            key={rule.id}
            className={`strength-rule-item ${rule.satisfied ? 'satisfied' : 'unsatisfied'}`}
          >
            <span className="rule-icon" aria-hidden="true">
              {rule.satisfied ? (
                <svg viewBox="0 0 20 20" fill="currentColor" width="14" height="14">
                  <path
                    fillRule="evenodd"
                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                    clipRule="evenodd"
                  />
                </svg>
              ) : (
                <svg viewBox="0 0 20 20" fill="currentColor" width="14" height="14">
                  <circle cx="10" cy="10" r="3" />
                </svg>
              )}
            </span>
            <span>{rule.label}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
