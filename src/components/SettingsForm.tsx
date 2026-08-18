import React, { useEffect, useState } from 'react'
import {
  FormFieldPath,
  FormErrors,
  NotificationPreferences,
  PreferenceSettings,
  ProfileSettings,
  SecuritySettings,
  SettingsFormData,
  SettingsTab,
  ToastMessage,
  TouchedFields,
} from '../types/settings'
import { validateAll } from '../utils/validation'
import { PreferencesSection } from './PreferencesSection'
import { ProfileSection } from './ProfileSection'
import { SecuritySection } from './SecuritySection'
import { Toast } from './Toast'

const DEFAULT_SETTINGS: SettingsFormData = {
  profile: {
    fullName: 'Alex Morgan',
    username: 'alexmorgan',
    email: 'alex.morgan@flyrank.dev',
    bio: 'Frontend AI Engineer passionate about high-performance web tooling and developer ergonomics.',
    websiteUrl: 'https://flyrank.dev',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
  },
  preferences: {
    theme: 'system',
    language: 'en-US',
    timezone: 'UTC',
    notifications: {
      securityAlerts: true,
      productUpdates: true,
      weeklyDigest: true,
      marketingEmails: false,
    },
    publicProfile: true,
  },
  security: {
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
    twoFactorEnabled: true,
  },
}

const STORAGE_KEY = 'flyrank_user_settings_v1'

export const SettingsForm: React.FC = () => {
  const [activeTab, setActiveTab] = useState<SettingsTab>('profile')
  const [formData, setFormData] = useState<SettingsFormData>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      if (saved) {
        const parsed = JSON.parse(saved)
        return {
          ...DEFAULT_SETTINGS,
          ...parsed,
          security: {
            ...DEFAULT_SETTINGS.security,
            twoFactorEnabled: parsed.security?.twoFactorEnabled ?? DEFAULT_SETTINGS.security.twoFactorEnabled,
          },
        }
      }
    } catch {
      // fallback to default
    }
    return DEFAULT_SETTINGS
  })

  const [savedBaseline, setSavedBaseline] = useState<SettingsFormData>(formData)
  const [errors, setErrors] = useState<FormErrors>({})
  const [touched, setTouched] = useState<TouchedFields>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [toast, setToast] = useState<ToastMessage | null>(null)

  // Real-time validation when formData changes
  useEffect(() => {
    const allErrors = validateAll(formData)
    setErrors(allErrors)
  }, [formData])

  // Detect unsaved changes
  const isDirty = JSON.stringify(formData) !== JSON.stringify(savedBaseline)

  const markTouched = (fieldPath: FormFieldPath) => {
    setTouched((prev) => ({ ...prev, [fieldPath]: true }))
  }

  const handleProfileChange = (field: keyof ProfileSettings, value: string) => {
    setFormData((prev) => ({
      ...prev,
      profile: {
        ...prev.profile,
        [field]: value,
      },
    }))

    const path: FormFieldPath = `profile.${field}` as FormFieldPath
    if (!touched[path]) {
      markTouched(path)
    }
  }

  const handlePreferenceChange = (field: keyof PreferenceSettings, value: unknown) => {
    setFormData((prev) => ({
      ...prev,
      preferences: {
        ...prev.preferences,
        [field]: value,
      },
    }))
  }

  const handleNotificationChange = (key: keyof NotificationPreferences, value: boolean) => {
    setFormData((prev) => ({
      ...prev,
      preferences: {
        ...prev.preferences,
        notifications: {
          ...prev.preferences.notifications,
          [key]: value,
        },
      },
    }))
  }

  const handleSecurityChange = (field: keyof SecuritySettings, value: unknown) => {
    setFormData((prev) => ({
      ...prev,
      security: {
        ...prev.security,
        [field]: value,
      },
    }))

    if (field !== 'twoFactorEnabled') {
      const path: FormFieldPath = `security.${field}` as FormFieldPath
      if (!touched[path]) {
        markTouched(path)
      }
    }
  }

  // Count errors by tab for badge indicators
  const getTabErrorCount = (tab: SettingsTab): number => {
    const allErrors = validateAll(formData)
    if (tab === 'profile') {
      return [
        allErrors['profile.fullName'],
        allErrors['profile.username'],
        allErrors['profile.email'],
        allErrors['profile.bio'],
        allErrors['profile.websiteUrl'],
      ].filter(Boolean).length
    }
    if (tab === 'security') {
      return [
        allErrors['security.currentPassword'],
        allErrors['security.newPassword'],
        allErrors['security.confirmPassword'],
      ].filter(Boolean).length
    }
    return 0
  }

  const handleResetToSaved = () => {
    setFormData(savedBaseline)
    setTouched({})
    setToast({
      id: Date.now().toString(),
      type: 'info',
      title: 'Changes Discarded',
      description: 'The form has been restored to your last saved state.',
    })
  }

  const handleResetToDefaults = () => {
    setFormData(DEFAULT_SETTINGS)
    setSavedBaseline(DEFAULT_SETTINGS)
    setTouched({})
    try {
      localStorage.removeItem(STORAGE_KEY)
    } catch {
      // ignore
    }
    setToast({
      id: Date.now().toString(),
      type: 'info',
      title: 'Reset to Defaults',
      description: 'All settings have been restored to their default initial values.',
    })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    // Validate all fields
    const validationErrors = validateAll(formData)
    const errorKeys = Object.keys(validationErrors) as FormFieldPath[]

    if (errorKeys.length > 0) {
      // Mark all erroneous fields as touched
      const allTouched: TouchedFields = { ...touched }
      errorKeys.forEach((key) => {
        allTouched[key] = true
      })
      setTouched(allTouched)
      setErrors(validationErrors)

      // Auto-switch to tab containing first error if not currently active
      const firstError = errorKeys[0]
      if (firstError.startsWith('profile') && activeTab !== 'profile') {
        setActiveTab('profile')
      } else if (firstError.startsWith('security') && activeTab !== 'security') {
        setActiveTab('security')
      }

      setToast({
        id: Date.now().toString(),
        type: 'error',
        title: 'Validation Failed',
        description: `Please resolve the ${errorKeys.length} highlighted error(s) before saving.`,
      })
      return
    }

    setIsSubmitting(true)

    try {
      // Simulate API network request latency
      await new Promise((resolve) => setTimeout(resolve, 800))

      // Persist to local storage
      const toSave = {
        profile: formData.profile,
        preferences: formData.preferences,
        security: {
          twoFactorEnabled: formData.security.twoFactorEnabled,
          currentPassword: '',
          newPassword: '',
          confirmPassword: '',
        },
      }
      localStorage.setItem(STORAGE_KEY, JSON.stringify(toSave))

      // Reset password fields in form state after successful change
      const cleanState: SettingsFormData = {
        ...formData,
        security: {
          ...formData.security,
          currentPassword: '',
          newPassword: '',
          confirmPassword: '',
        },
      }

      setFormData(cleanState)
      setSavedBaseline(cleanState)
      setTouched({})

      setToast({
        id: Date.now().toString(),
        type: 'success',
        title: 'Settings Saved Successfully',
        description: 'Your profile and system preferences have been securely updated.',
      })
    } catch {
      setToast({
        id: Date.now().toString(),
        type: 'error',
        title: 'Save Failed',
        description: 'An unexpected network error occurred while saving your settings.',
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  const profileErrors = getTabErrorCount('profile')
  const securityErrors = getTabErrorCount('security')

  return (
    <div className="settings-container">
      <Toast toast={toast} onDismiss={() => setToast(null)} />

      <form onSubmit={handleSubmit} noValidate className="settings-form-layout">
        {/* Navigation Tabs */}
        <div className="settings-tabs-nav" role="tablist" aria-label="Settings Navigation">
          <button
            type="button"
            role="tab"
            id="tab-profile"
            aria-selected={activeTab === 'profile'}
            aria-controls="panel-profile"
            className={`tab-nav-btn ${activeTab === 'profile' ? 'active' : ''}`}
            onClick={() => setActiveTab('profile')}
          >
            <span className="tab-icon">
              <svg viewBox="0 0 20 20" fill="currentColor" width="18" height="18">
                <path
                  fillRule="evenodd"
                  d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z"
                  clipRule="evenodd"
                />
              </svg>
            </span>
            <span className="tab-text">Profile</span>
            {profileErrors > 0 && (
              <span className="tab-error-badge" title={`${profileErrors} error(s)`}>
                {profileErrors}
              </span>
            )}
          </button>

          <button
            type="button"
            role="tab"
            id="tab-preferences"
            aria-selected={activeTab === 'preferences'}
            aria-controls="panel-preferences"
            className={`tab-nav-btn ${activeTab === 'preferences' ? 'active' : ''}`}
            onClick={() => setActiveTab('preferences')}
          >
            <span className="tab-icon">
              <svg viewBox="0 0 20 20" fill="currentColor" width="18" height="18">
                <path
                  fillRule="evenodd"
                  d="M11.49 3.17c-.38-1.56-2.6-1.56-2.98 0a1.532 1.532 0 01-2.286.948c-1.372-.836-2.942.734-2.106 2.106.54.886.061 2.042-.947 2.287-1.561.379-1.561 2.6 0 2.978a1.532 1.532 0 01.947 2.287c-.836 1.372.734 2.942 2.106 2.106a1.532 1.532 0 012.287.947c.379 1.561 2.6 1.561 2.978 0a1.533 1.533 0 012.287-.947c1.372.836 2.942-.734 2.106-2.106a1.533 1.533 0 01.947-2.287c1.561-.379 1.561-2.6 0-2.978a1.532 1.532 0 01-.947-2.287c.836-1.372-.734-2.942-2.106-2.106a1.532 1.532 0 01-2.287-.947zM10 13a3 3 0 100-6 3 3 0 000 6z"
                  clipRule="evenodd"
                />
              </svg>
            </span>
            <span className="tab-text">Preferences</span>
          </button>

          <button
            type="button"
            role="tab"
            id="tab-security"
            aria-selected={activeTab === 'security'}
            aria-controls="panel-security"
            className={`tab-nav-btn ${activeTab === 'security' ? 'active' : ''}`}
            onClick={() => setActiveTab('security')}
          >
            <span className="tab-icon">
              <svg viewBox="0 0 20 20" fill="currentColor" width="18" height="18">
                <path
                  fillRule="evenodd"
                  d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                  clipRule="evenodd"
                />
              </svg>
            </span>
            <span className="tab-text">Security</span>
            {securityErrors > 0 && (
              <span className="tab-error-badge" title={`${securityErrors} error(s)`}>
                {securityErrors}
              </span>
            )}
          </button>
        </div>

        {/* Tab Panels */}
        <div className="tab-panel-container">
          {activeTab === 'profile' && (
            <ProfileSection
              profile={formData.profile}
              errors={errors}
              touched={touched}
              onChange={handleProfileChange}
              onBlur={markTouched}
            />
          )}

          {activeTab === 'preferences' && (
            <PreferencesSection
              preferences={formData.preferences}
              onChange={handlePreferenceChange}
              onNotificationChange={handleNotificationChange}
            />
          )}

          {activeTab === 'security' && (
            <SecuritySection
              security={formData.security}
              errors={errors}
              touched={touched}
              onChange={handleSecurityChange}
              onBlur={markTouched}
            />
          )}
        </div>

        {/* Bottom Actions Footer */}
        <div className="form-actions-footer">
          <div className="footer-left">
            <button
              type="button"
              className="btn btn-ghost"
              onClick={handleResetToDefaults}
              title="Reset all settings to default factory initial state"
            >
              Reset to Defaults
            </button>
            {isDirty && (
              <button
                type="button"
                className="btn btn-secondary"
                onClick={handleResetToSaved}
                title="Discard unsaved edits and restore last saved state"
              >
                Discard Changes
              </button>
            )}
          </div>

          <div className="footer-right">
            {isDirty && <span className="unsaved-indicator">• Unsaved changes</span>}
            <button
              type="submit"
              disabled={isSubmitting}
              className="btn btn-primary"
            >
              {isSubmitting ? (
                <>
                  <span className="spinner" aria-hidden="true" />
                  <span>Saving...</span>
                </>
              ) : (
                <>
                  <svg viewBox="0 0 20 20" fill="currentColor" width="16" height="16" aria-hidden="true">
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span>Save Settings</span>
                </>
              )}
            </button>
          </div>
        </div>
      </form>
    </div>
  )
}
