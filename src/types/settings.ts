export type SettingsTab = 'profile' | 'preferences' | 'security'

export interface ProfileSettings {
  fullName: string
  username: string
  email: string
  bio: string
  websiteUrl: string
  avatarUrl: string
}

export interface NotificationPreferences {
  securityAlerts: boolean
  productUpdates: boolean
  weeklyDigest: boolean
  marketingEmails: boolean
}

export type ThemePreference = 'system' | 'light' | 'dark'

export interface PreferenceSettings {
  theme: ThemePreference
  language: string
  timezone: string
  notifications: NotificationPreferences
  publicProfile: boolean
}

export interface SecuritySettings {
  currentPassword: string
  newPassword: string
  confirmPassword: string
  twoFactorEnabled: boolean
}

export interface SettingsFormData {
  profile: ProfileSettings
  preferences: PreferenceSettings
  security: SecuritySettings
}

export type FormFieldPath =
  | 'profile.fullName'
  | 'profile.username'
  | 'profile.email'
  | 'profile.bio'
  | 'profile.websiteUrl'
  | 'profile.avatarUrl'
  | 'preferences.language'
  | 'preferences.timezone'
  | 'security.currentPassword'
  | 'security.newPassword'
  | 'security.confirmPassword'

export type FormErrors = Partial<Record<FormFieldPath, string>>
export type TouchedFields = Partial<Record<FormFieldPath, boolean>>

export interface PasswordRule {
  id: string
  label: string
  satisfied: boolean
}

export interface PasswordAnalysis {
  score: number // 0 - 4
  strength: 'weak' | 'fair' | 'good' | 'strong'
  rules: PasswordRule[]
}

export interface ToastMessage {
  id: string
  type: 'success' | 'error' | 'info'
  title: string
  description?: string
}
