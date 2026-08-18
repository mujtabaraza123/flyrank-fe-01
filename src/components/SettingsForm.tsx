import React, { useEffect, useState } from 'react'

type FormState = {
  fullName: string
  username: string
  email: string
  portfolio: string
  bio: string
  theme: 'system' | 'light' | 'dark'
  emailNotifications: boolean
  pushNotifications: boolean
  currentPassword: string
  newPassword: string
  confirmPassword: string
  twoFactorEnabled: boolean
}

type FormErrors = Partial<Record<keyof FormState, string>>

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/

const validateUrl = (value: string) => {
  if (!value) return true
  try {
    const u = new URL(value)
    return u.protocol === 'http:' || u.protocol === 'https:'
  } catch {
    return false
  }
}

const MAX_BIO = 200

export const SettingsForm: React.FC = () => {
  const [form, setForm] = useState<FormState>({
    fullName: '',
    username: '',
    email: '',
    portfolio: '',
    bio: '',
    theme: 'system',
    emailNotifications: true,
    pushNotifications: false,
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
    twoFactorEnabled: false,
  })

  const [errors, setErrors] = useState<FormErrors>({})
  const [touched, setTouched] = useState<Record<string, boolean>>({})
  const [savedMessage, setSavedMessage] = useState<string | null>(null)

  useEffect(() => {
    if (savedMessage) {
      const t = setTimeout(() => setSavedMessage(null), 3000)
      return () => clearTimeout(t)
    }
  }, [savedMessage])

  const handleChange = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm(prev => ({ ...prev, [key]: value }))
    if (touched[key as string]) {
      // re-validate this field
      const e = validateField(key, value)
      setErrors(prev => ({ ...prev, [key]: e }))
    }
  }

  const handleBlur = (key: keyof FormState) => {
    setTouched(prev => ({ ...prev, [key as string]: true }))
    const e = validateField(key, form[key])
    setErrors(prev => ({ ...prev, [key]: e }))
  }

  const validateField = (key: keyof FormState, value: any): string | undefined => {
    switch (key) {
      case 'fullName':
      case 'username':
      case 'email':
        if (!value || String(value).trim() === '') return 'This field is required.'
        break
    }

    if (key === 'email' && value) {
      if (!emailRegex.test(value)) return 'Enter a valid email address.'
    }

    if (key === 'portfolio' && value) {
      if (!validateUrl(value)) return 'Enter a valid portfolio URL (http/https).'
    }

    if ((key === 'newPassword' || key === 'currentPassword') && form.newPassword) {
      // If newPassword has value, currentPassword may be required when changing password
    }

    if (key === 'newPassword' && value) {
      if (!passwordRegex.test(value))
        return 'Password must be 8+ characters and include uppercase, lowercase, number, and special character.'
    }

    if (key === 'confirmPassword') {
      if (form.newPassword && value !== form.newPassword) return 'Passwords do not match.'
    }

    if (key === 'bio') {
      if (value && String(value).length > MAX_BIO) return `Bio must be ${MAX_BIO} characters or fewer.`
    }

    return undefined
  }

  const validateAll = () => {
    const keys: (keyof FormState)[] = [
      'fullName',
      'username',
      'email',
      'portfolio',
      'bio',
      'currentPassword',
      'newPassword',
      'confirmPassword',
    ]
    const newErrors: FormErrors = {}
    keys.forEach(k => {
      const e = validateField(k, form[k])
      if (e) newErrors[k] = e
    })

    // If user provided a new password, current password must be provided
    if (form.newPassword && !form.currentPassword) {
      newErrors.currentPassword = 'Enter current password to change password.'
    }

    setErrors(newErrors)
    // focus first error? Not necessary here.
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setTouched(() => {
      const allTouched: Record<string, boolean> = {}
      Object.keys(form).forEach(k => (allTouched[k] = true))
      return allTouched
    })

    if (!validateAll()) return

    // Persist to localStorage as a minimal simulated save (no backend)
    const sanitized = { ...form }
    delete (sanitized as any).currentPassword
    delete (sanitized as any).newPassword
    delete (sanitized as any).confirmPassword
    localStorage.setItem('user-settings', JSON.stringify(sanitized))
    setSavedMessage('Settings saved')
  }

  return (
    <section aria-labelledby="settings-heading" className="settings-section">
      <h2 id="settings-heading">Settings</h2>
      <form onSubmit={handleSubmit} noValidate>
        <fieldset className="form-section">
          <legend>Profile</legend>

          <label className="form-label" htmlFor="fullName">
            Full name
            <input
              id="fullName"
              name="fullName"
              type="text"
              value={form.fullName}
              onChange={e => handleChange('fullName', e.target.value)}
              onBlur={() => handleBlur('fullName')}
              required
              aria-describedby={errors.fullName ? 'fullName-error' : undefined}
            />
          </label>
          {errors.fullName && (
            <div id="fullName-error" className="error" role="alert">
              {errors.fullName}
            </div>
          )}

          <label className="form-label" htmlFor="username">
            Username
            <input
              id="username"
              name="username"
              type="text"
              value={form.username}
              onChange={e => handleChange('username', e.target.value)}
              onBlur={() => handleBlur('username')}
              required
              aria-describedby={errors.username ? 'username-error' : undefined}
              autoComplete="username"
            />
          </label>
          {errors.username && (
            <div id="username-error" className="error" role="alert">
              {errors.username}
            </div>
          )}

          <label className="form-label" htmlFor="email">
            Email
            <input
              id="email"
              name="email"
              type="email"
              value={form.email}
              onChange={e => handleChange('email', e.target.value)}
              onBlur={() => handleBlur('email')}
              required
              aria-describedby={errors.email ? 'email-error' : undefined}
              autoComplete="email"
            />
          </label>
          {errors.email && (
            <div id="email-error" className="error" role="alert">
              {errors.email}
            </div>
          )}

          <label className="form-label" htmlFor="portfolio">
            Portfolio URL
            <input
              id="portfolio"
              name="portfolio"
              type="url"
              value={form.portfolio}
              onChange={e => handleChange('portfolio', e.target.value)}
              onBlur={() => handleBlur('portfolio')}
              aria-describedby={errors.portfolio ? 'portfolio-error' : undefined}
              placeholder="https://your-site.example"
            />
          </label>
          {errors.portfolio && (
            <div id="portfolio-error" className="error" role="alert">
              {errors.portfolio}
            </div>
          )}

          <label className="form-label" htmlFor="bio">
            Bio
            <textarea
              id="bio"
              name="bio"
              value={form.bio}
              onChange={e => handleChange('bio', e.target.value)}
              onBlur={() => handleBlur('bio')}
              maxLength={MAX_BIO}
              aria-describedby={errors.bio ? 'bio-error bio-help' : 'bio-help'}
            />
          </label>
          <div className="help-row">
            <div id="bio-help" className="help">
              {form.bio.length}/{MAX_BIO}
            </div>
            {errors.bio && (
              <div id="bio-error" className="error" role="alert">
                {errors.bio}
              </div>
            )}
          </div>
        </fieldset>

        <fieldset className="form-section">
          <legend>Preferences</legend>

          <div className="form-label">
            <span>Theme</span>
            <div className="radio-row" role="radiogroup" aria-label="Theme preference">
              <label>
                <input
                  type="radio"
                  name="theme"
                  value="system"
                  checked={form.theme === 'system'}
                  onChange={() => handleChange('theme', 'system')}
                />
                System
              </label>
              <label>
                <input
                  type="radio"
                  name="theme"
                  value="light"
                  checked={form.theme === 'light'}
                  onChange={() => handleChange('theme', 'light')}
                />
                Light
              </label>
              <label>
                <input
                  type="radio"
                  name="theme"
                  value="dark"
                  checked={form.theme === 'dark'}
                  onChange={() => handleChange('theme', 'dark')}
                />
                Dark
              </label>
            </div>
          </div>

          <div className="form-label">
            <span>Notifications</span>
            <label className="checkbox-inline">
              <input
                type="checkbox"
                checked={form.emailNotifications}
                onChange={e => handleChange('emailNotifications', e.target.checked)}
              />
              Email notifications
            </label>
            <label className="checkbox-inline">
              <input
                type="checkbox"
                checked={form.pushNotifications}
                onChange={e => handleChange('pushNotifications', e.target.checked)}
              />
              Push notifications
            </label>
          </div>
        </fieldset>

        <fieldset className="form-section">
          <legend>Security</legend>

          <label className="form-label" htmlFor="currentPassword">
            Current password
            <input
              id="currentPassword"
              name="currentPassword"
              type="password"
              value={form.currentPassword}
              onChange={e => handleChange('currentPassword', e.target.value)}
              onBlur={() => handleBlur('currentPassword')}
              aria-describedby={errors.currentPassword ? 'currentPassword-error' : undefined}
              autoComplete="current-password"
            />
          </label>
          {errors.currentPassword && (
            <div id="currentPassword-error" className="error" role="alert">
              {errors.currentPassword}
            </div>
          )}

          <label className="form-label" htmlFor="newPassword">
            New password
            <input
              id="newPassword"
              name="newPassword"
              type="password"
              value={form.newPassword}
              onChange={e => handleChange('newPassword', e.target.value)}
              onBlur={() => handleBlur('newPassword')}
              aria-describedby={errors.newPassword ? 'newPassword-error' : 'newPassword-help'}
              autoComplete="new-password"
            />
          </label>
          <div className="help-row">
            <div id="newPassword-help" className="help">
              At least 8 characters with uppercase, lowercase, number and special character
            </div>
            {errors.newPassword && (
              <div id="newPassword-error" className="error" role="alert">
                {errors.newPassword}
              </div>
            )}
          </div>

          <label className="form-label" htmlFor="confirmPassword">
            Confirm new password
            <input
              id="confirmPassword"
              name="confirmPassword"
              type="password"
              value={form.confirmPassword}
              onChange={e => handleChange('confirmPassword', e.target.value)}
              onBlur={() => handleBlur('confirmPassword')}
              aria-describedby={errors.confirmPassword ? 'confirmPassword-error' : undefined}
              autoComplete="new-password"
            />
          </label>
          {errors.confirmPassword && (
            <div id="confirmPassword-error" className="error" role="alert">
              {errors.confirmPassword}
            </div>
          )}

          <label className="checkbox-inline" htmlFor="twoFactorEnabled">
            <input
              id="twoFactorEnabled"
              name="twoFactorEnabled"
              type="checkbox"
              checked={form.twoFactorEnabled}
              onChange={e => handleChange('twoFactorEnabled', e.target.checked)}
              aria-checked={form.twoFactorEnabled}
            />
            Enable two-factor authentication (2FA)
          </label>
        </fieldset>

        <div className="form-actions">
          <button type="submit" className="btn-primary">
            Save settings
          </button>
          {savedMessage && <div className="saved" role="status">{savedMessage}</div>}
        </div>
      </form>
    </section>
  )
}

export default SettingsForm
