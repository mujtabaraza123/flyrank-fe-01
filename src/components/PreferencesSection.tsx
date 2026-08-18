import React from 'react'
import {
  NotificationPreferences,
  PreferenceSettings,
  ThemePreference,
} from '../types/settings'
import { ToggleSwitch } from './ToggleSwitch'

interface PreferencesSectionProps {
  preferences: PreferenceSettings
  onChange: (field: keyof PreferenceSettings, value: unknown) => void
  onNotificationChange: (key: keyof NotificationPreferences, value: boolean) => void
}

const LANGUAGES = [
  { value: 'en-US', label: 'English (United States)' },
  { value: 'en-GB', label: 'English (United Kingdom)' },
  { value: 'es-ES', label: 'Español' },
  { value: 'fr-FR', label: 'Français' },
  { value: 'de-DE', label: 'Deutsch' },
  { value: 'ja-JP', label: '日本語 (Japanese)' },
]

const TIMEZONES = [
  { value: 'UTC', label: 'UTC (Coordinated Universal Time)' },
  { value: 'America/New_York', label: 'America/New York (EST/EDT)' },
  { value: 'America/Los_Angeles', label: 'America/Los Angeles (PST/PDT)' },
  { value: 'Europe/London', label: 'Europe/London (GMT/BST)' },
  { value: 'Europe/Berlin', label: 'Europe/Berlin (CET/CEST)' },
  { value: 'Asia/Tokyo', label: 'Asia/Tokyo (JST)' },
  { value: 'Asia/Karachi', label: 'Asia/Karachi (PKT)' },
  { value: 'Asia/Kolkata', label: 'Asia/Kolkata (IST)' },
  { value: 'Australia/Sydney', label: 'Australia/Sydney (AEST/AEDT)' },
]

export const PreferencesSection: React.FC<PreferencesSectionProps> = ({
  preferences,
  onChange,
  onNotificationChange,
}) => {
  return (
    <div className="section-content" role="tabpanel" id="panel-preferences" aria-labelledby="tab-preferences">
      <div className="section-header">
        <h2 className="section-title">System &amp; Notification Preferences</h2>
        <p className="section-description">
          Customize your interface theme, regional settings, and alert channels.
        </p>
      </div>

      <div className="sub-section">
        <h3 className="sub-section-title">Theme &amp; Appearance</h3>
        <div className="theme-options-grid">
          {(
            [
              { id: 'system', label: 'System Default', icon: '💻', desc: 'Syncs with OS mode' },
              { id: 'light', label: 'Light Mode', icon: '☀️', desc: 'Crisp light palette' },
              { id: 'dark', label: 'Dark Mode', icon: '🌙', desc: 'Reduced eye strain' },
            ] as const
          ).map((opt) => (
            <label
              key={opt.id}
              className={`theme-card ${preferences.theme === opt.id ? 'selected' : ''}`}
            >
              <input
                type="radio"
                name="theme-preference"
                value={opt.id}
                checked={preferences.theme === opt.id}
                onChange={() => onChange('theme', opt.id as ThemePreference)}
                className="sr-only"
              />
              <div className="theme-card-icon">{opt.icon}</div>
              <div className="theme-card-body">
                <span className="theme-card-title">{opt.label}</span>
                <span className="theme-card-desc">{opt.desc}</span>
              </div>
            </label>
          ))}
        </div>
      </div>

      <div className="form-grid-2">
        <div className="form-group">
          <label htmlFor="pref-language" className="field-label">
            Interface Language
          </label>
          <select
            id="pref-language"
            className="form-select"
            value={preferences.language}
            onChange={(e) => onChange('language', e.target.value)}
          >
            {LANGUAGES.map((lang) => (
              <option key={lang.value} value={lang.value}>
                {lang.label}
              </option>
            ))}
          </select>
          <p className="field-helper-text">Select your preferred localization language.</p>
        </div>

        <div className="form-group">
          <label htmlFor="pref-timezone" className="field-label">
            Default Timezone
          </label>
          <select
            id="pref-timezone"
            className="form-select"
            value={preferences.timezone}
            onChange={(e) => onChange('timezone', e.target.value)}
          >
            {TIMEZONES.map((tz) => (
              <option key={tz.value} value={tz.value}>
                {tz.label}
              </option>
            ))}
          </select>
          <p className="field-helper-text">Used for event scheduling and activity logs.</p>
        </div>
      </div>

      <div className="sub-section">
        <h3 className="sub-section-title">Notification Channels</h3>
        <div className="toggle-list">
          <ToggleSwitch
            id="notify-security"
            label="Security & Account Alerts"
            description="Receive immediate alerts for logins from new devices, password changes, and security events."
            checked={preferences.notifications.securityAlerts}
            onChange={(checked) => onNotificationChange('securityAlerts', checked)}
          />
          <ToggleSwitch
            id="notify-product"
            label="Product Updates & Releases"
            description="Stay informed about new features, improvements, and AI toolchain enhancements."
            checked={preferences.notifications.productUpdates}
            onChange={(checked) => onNotificationChange('productUpdates', checked)}
          />
          <ToggleSwitch
            id="notify-digest"
            label="Weekly Activity Digest"
            description="A weekly summary of key statistics, system audits, and performance insights."
            checked={preferences.notifications.weeklyDigest}
            onChange={(checked) => onNotificationChange('weeklyDigest', checked)}
          />
          <ToggleSwitch
            id="notify-marketing"
            label="Marketing & Community News"
            description="Occasional emails regarding webinars, research papers, and developer surveys."
            checked={preferences.notifications.marketingEmails}
            onChange={(checked) => onNotificationChange('marketingEmails', checked)}
          />
        </div>
      </div>

      <div className="sub-section">
        <h3 className="sub-section-title">Privacy Controls</h3>
        <ToggleSwitch
          id="privacy-public"
          label="Publicly Visible Profile"
          description="Allow other verified team members and workspace collaborators to view your profile card."
          checked={preferences.publicProfile}
          onChange={(checked) => onChange('publicProfile', checked)}
        />
      </div>
    </div>
  )
}
