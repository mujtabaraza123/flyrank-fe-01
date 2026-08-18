import React from 'react'

interface FormFieldProps {
  id: string
  label: string
  error?: string
  touched?: boolean
  helperText?: string
  required?: boolean
  children: React.ReactNode
  characterCount?: { current: number; max: number }
}

export const FormField: React.FC<FormFieldProps> = ({
  id,
  label,
  error,
  touched,
  helperText,
  required,
  children,
  characterCount,
}) => {
  const hasError = Boolean(touched && error)
  const isValid = Boolean(touched && !error)

  return (
    <div className={`form-group ${hasError ? 'has-error' : ''} ${isValid ? 'is-valid' : ''}`}>
      <div className="field-header">
        <label htmlFor={id} className="field-label">
          {label}
          {required && <span className="required-star" aria-hidden="true">*</span>}
        </label>
        {characterCount && (
          <span
            className={`char-counter ${
              characterCount.current > characterCount.max ? 'char-overflow' : ''
            }`}
            aria-live="polite"
          >
            {characterCount.current}/{characterCount.max}
          </span>
        )}
      </div>

      <div className="field-control-wrapper">
        {children}
        {isValid && !hasError && (
          <span className="valid-icon" title="Valid input" aria-hidden="true">
            <svg viewBox="0 0 20 20" fill="currentColor" width="16" height="16">
              <path
                fillRule="evenodd"
                d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                clipRule="evenodd"
              />
            </svg>
          </span>
        )}
      </div>

      {hasError ? (
        <p id={`${id}-error`} className="field-error-message" role="alert">
          <svg viewBox="0 0 20 20" fill="currentColor" width="14" height="14" aria-hidden="true">
            <path
              fillRule="evenodd"
              d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
              clipRule="evenodd"
            />
          </svg>
          <span>{error}</span>
        </p>
      ) : helperText ? (
        <p id={`${id}-helper`} className="field-helper-text">
          {helperText}
        </p>
      ) : null}
    </div>
  )
}
