import React, { useState } from 'react'
import { FormErrors, FormFieldPath, SecuritySettings, TouchedFields } from '../types/settings'
import { analyzePassword } from '../utils/validation'
import { FormField } from './FormField'
import { PasswordStrengthIndicator } from './PasswordStrengthIndicator'
import { ToggleSwitch } from './ToggleSwitch'

interface SecuritySectionProps {
  security: SecuritySettings
  errors: FormErrors
  touched: TouchedFields
  onChange: (field: keyof SecuritySettings, value: unknown) => void
  onBlur: (fieldPath: FormFieldPath) => void
}

export const SecuritySection: React.FC<SecuritySectionProps> = ({
  security,
  errors,
  touched,
  onChange,
  onBlur,
}) => {
  const [showCurrentPassword, setShowCurrentPassword] = useState(false)
  const [showNewPassword, setShowNewPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)

  const passwordAnalysis = analyzePassword(security.newPassword)

  return (
    <div className="section-content" role="tabpanel" id="panel-security" aria-labelledby="tab-security">
      <div className="section-header">
        <h2 className="section-title">Security &amp; Authentication</h2>
        <p className="section-description">
          Manage your password, authentication methods, and account protection settings.
        </p>
      </div>

      <div className="security-notice-card">
        <div className="notice-icon" aria-hidden="true">
          <svg viewBox="0 0 20 20" fill="currentColor" width="20" height="20">
            <path
              fillRule="evenodd"
              d="M10 1.944A11.954 11.954 0 012.166 5C2.056 5.649 2 6.319 2 7c0 5.225 3.34 9.67 8 11.317C14.66 16.67 18 12.225 18 7c0-.682-.057-1.35-.166-2.001A11.954 11.954 0 0110 1.944zM11 14a1 1 0 11-2 0 1 1 0 012 0zm0-7a1 1 0 10-2 0v3a1 1 0 102 0V7z"
              clipRule="evenodd"
            />
          </svg>
        </div>
        <div className="notice-content">
          <h4 className="notice-title">Keep your credentials safe</h4>
          <p className="notice-text">
            Never share your password with anyone. Use a strong combination of uppercase, lowercase, numbers, and symbols.
          </p>
        </div>
      </div>

      <div className="sub-section">
        <h3 className="sub-section-title">Change Password</h3>

        <FormField
          id="security-currentPassword"
          label="Current Password"
          required={Boolean(security.newPassword || security.confirmPassword)}
          error={errors['security.currentPassword']}
          touched={touched['security.currentPassword']}
          helperText="Required only if you wish to change your current password."
        >
          <div className="password-input-wrapper">
            <input
              id="security-currentPassword"
              type={showCurrentPassword ? 'text' : 'password'}
              className="form-input"
              value={security.currentPassword}
              onChange={(e) => onChange('currentPassword', e.target.value)}
              onBlur={() => onBlur('security.currentPassword')}
              placeholder="Enter current password"
              autoComplete="current-password"
              aria-invalid={Boolean(touched['security.currentPassword'] && errors['security.currentPassword'])}
            />
            <button
              type="button"
              className="password-toggle-btn"
              onClick={() => setShowCurrentPassword((prev) => !prev)}
              aria-label={showCurrentPassword ? 'Hide current password' : 'Show current password'}
            >
              {showCurrentPassword ? 'Hide' : 'Show'}
            </button>
          </div>
        </FormField>

        <div className="form-grid-2">
          <FormField
            id="security-newPassword"
            label="New Password"
            required={Boolean(security.currentPassword)}
            error={errors['security.newPassword']}
            touched={touched['security.newPassword']}
            helperText="Minimum 8 characters with high complexity."
          >
            <div className="password-input-wrapper">
              <input
                id="security-newPassword"
                type={showNewPassword ? 'text' : 'password'}
                className="form-input"
                value={security.newPassword}
                onChange={(e) => onChange('newPassword', e.target.value)}
                onBlur={() => onBlur('security.newPassword')}
                placeholder="Enter new password"
                autoComplete="new-password"
                aria-invalid={Boolean(touched['security.newPassword'] && errors['security.newPassword'])}
              />
              <button
                type="button"
                className="password-toggle-btn"
                onClick={() => setShowNewPassword((prev) => !prev)}
                aria-label={showNewPassword ? 'Hide new password' : 'Show new password'}
              >
                {showNewPassword ? 'Hide' : 'Show'}
              </button>
            </div>
          </FormField>

          <FormField
            id="security-confirmPassword"
            label="Confirm New Password"
            required={Boolean(security.newPassword)}
            error={errors['security.confirmPassword']}
            touched={touched['security.confirmPassword']}
            helperText="Re-type your new password to verify."
          >
            <div className="password-input-wrapper">
              <input
                id="security-confirmPassword"
                type={showConfirmPassword ? 'text' : 'password'}
                className="form-input"
                value={security.confirmPassword}
                onChange={(e) => onChange('confirmPassword', e.target.value)}
                onBlur={() => onBlur('security.confirmPassword')}
                placeholder="Re-enter new password"
                autoComplete="new-password"
                aria-invalid={Boolean(touched['security.confirmPassword'] && errors['security.confirmPassword'])}
              />
              <button
                type="button"
                className="password-toggle-btn"
                onClick={() => setShowConfirmPassword((prev) => !prev)}
                aria-label={showConfirmPassword ? 'Hide password confirmation' : 'Show password confirmation'}
              >
                {showConfirmPassword ? 'Hide' : 'Show'}
              </button>
            </div>
          </FormField>
        </div>

        <PasswordStrengthIndicator
          analysis={passwordAnalysis}
          visible={security.newPassword.length > 0}
        />
      </div>

      <div className="sub-section">
        <h3 className="sub-section-title">Two-Factor Authentication (2FA)</h3>
        <ToggleSwitch
          id="security-2fa"
          label="Enable Multi-Factor Authentication"
          description="Protect your account with an extra verification layer via Authenticator app (TOTP)."
          checked={security.twoFactorEnabled}
          onChange={(checked) => onChange('twoFactorEnabled', checked)}
        />
      </div>
    </div>
  )
}
