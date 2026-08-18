import React from 'react'

interface ToggleSwitchProps {
  id: string
  label: string
  description?: string
  checked: boolean
  onChange: (checked: boolean) => void
  disabled?: boolean
}

export const ToggleSwitch: React.FC<ToggleSwitchProps> = ({
  id,
  label,
  description,
  checked,
  onChange,
  disabled = false,
}) => {
  return (
    <div className={`toggle-group ${disabled ? 'disabled' : ''}`}>
      <div className="toggle-info">
        <label htmlFor={id} className="toggle-label">
          {label}
        </label>
        {description && <p className="toggle-description">{description}</p>}
      </div>

      <button
        type="button"
        id={id}
        role="switch"
        aria-checked={checked}
        disabled={disabled}
        className={`toggle-switch-btn ${checked ? 'checked' : ''}`}
        onClick={() => !disabled && onChange(!checked)}
      >
        <span className="toggle-switch-handle" />
      </button>
    </div>
  )
}
