import React from 'react'
import { FormErrors, FormFieldPath, ProfileSettings, TouchedFields } from '../types/settings'
import { FormField } from './FormField'

interface ProfileSectionProps {
  profile: ProfileSettings
  errors: FormErrors
  touched: TouchedFields
  onChange: (field: keyof ProfileSettings, value: string) => void
  onBlur: (fieldPath: FormFieldPath) => void
}

const AVATAR_OPTIONS = [
  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
]

export const ProfileSection: React.FC<ProfileSectionProps> = ({
  profile,
  errors,
  touched,
  onChange,
  onBlur,
}) => {
  return (
    <div className="section-content" role="tabpanel" id="panel-profile" aria-labelledby="tab-profile">
      <div className="section-header">
        <h2 className="section-title">Profile Information</h2>
        <p className="section-description">
          Update your public profile, contact details, and display preferences.
        </p>
      </div>

      <div className="avatar-picker-container">
        <div className="current-avatar-preview">
          <img
            src={profile.avatarUrl || AVATAR_OPTIONS[0]}
            alt={`${profile.fullName || 'User'} avatar`}
            className="avatar-img"
          />
        </div>
        <div className="avatar-picker-controls">
          <label className="avatar-picker-label">Choose Avatar Preset</label>
          <div className="avatar-thumbnails">
            {AVATAR_OPTIONS.map((avatar, idx) => (
              <button
                key={idx}
                type="button"
                className={`avatar-thumb-btn ${profile.avatarUrl === avatar ? 'active' : ''}`}
                onClick={() => onChange('avatarUrl', avatar)}
                aria-label={`Select avatar preset ${idx + 1}`}
              >
                <img src={avatar} alt={`Preset ${idx + 1}`} />
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="form-grid-2">
        <FormField
          id="profile-fullName"
          label="Full Name"
          required
          error={errors['profile.fullName']}
          touched={touched['profile.fullName']}
          helperText="Your official full name for invoices and public profile."
        >
          <input
            id="profile-fullName"
            type="text"
            className="form-input"
            value={profile.fullName}
            onChange={(e) => onChange('fullName', e.target.value)}
            onBlur={() => onBlur('profile.fullName')}
            placeholder="e.g. Alex Morgan"
            aria-required="true"
            aria-invalid={Boolean(touched['profile.fullName'] && errors['profile.fullName'])}
          />
        </FormField>

        <FormField
          id="profile-username"
          label="Username"
          required
          error={errors['profile.username']}
          touched={touched['profile.username']}
          helperText="Unique handle for profile URLs and mentions."
        >
          <div className="input-prefix-wrapper">
            <span className="input-prefix" aria-hidden="true">@</span>
            <input
              id="profile-username"
              type="text"
              className="form-input with-prefix"
              value={profile.username}
              onChange={(e) => onChange('username', e.target.value.toLowerCase().replace(/\s/g, ''))}
              onBlur={() => onBlur('profile.username')}
              placeholder="alexmorgan"
              aria-required="true"
              aria-invalid={Boolean(touched['profile.username'] && errors['profile.username'])}
            />
          </div>
        </FormField>
      </div>

      <div className="form-grid-2">
        <FormField
          id="profile-email"
          label="Email Address"
          required
          error={errors['profile.email']}
          touched={touched['profile.email']}
          helperText="Primary email for account access and critical notifications."
        >
          <input
            id="profile-email"
            type="email"
            className="form-input"
            value={profile.email}
            onChange={(e) => onChange('email', e.target.value)}
            onBlur={() => onBlur('profile.email')}
            placeholder="alex.morgan@example.com"
            aria-required="true"
            aria-invalid={Boolean(touched['profile.email'] && errors['profile.email'])}
          />
        </FormField>

        <FormField
          id="profile-websiteUrl"
          label="Personal / Portfolio Website"
          error={errors['profile.websiteUrl']}
          touched={touched['profile.websiteUrl']}
          helperText="Optional link to your personal site or portfolio."
        >
          <input
            id="profile-websiteUrl"
            type="url"
            className="form-input"
            value={profile.websiteUrl}
            onChange={(e) => onChange('websiteUrl', e.target.value)}
            onBlur={() => onBlur('profile.websiteUrl')}
            placeholder="https://example.com"
            aria-invalid={Boolean(touched['profile.websiteUrl'] && errors['profile.websiteUrl'])}
          />
        </FormField>
      </div>

      <FormField
        id="profile-bio"
        label="Short Bio"
        error={errors['profile.bio']}
        touched={touched['profile.bio']}
        helperText="Brief summary of your role and background (max 200 characters)."
        characterCount={{ current: profile.bio.length, max: 200 }}
      >
        <textarea
          id="profile-bio"
          className="form-textarea"
          rows={3}
          value={profile.bio}
          onChange={(e) => onChange('bio', e.target.value)}
          onBlur={() => onBlur('profile.bio')}
          placeholder="Frontend Engineer building AI-augmented interfaces..."
          aria-invalid={Boolean(touched['profile.bio'] && errors['profile.bio'])}
        />
      </FormField>
    </div>
  )
}
