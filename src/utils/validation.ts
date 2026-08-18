import {
  FormErrors,
  PasswordAnalysis,
  PasswordRule,
  SettingsFormData,
} from '../types/settings'

export const EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
export const USERNAME_REGEX = /^[a-zA-Z0-9_-]{3,20}$/
export const FULL_NAME_REGEX = /^[a-zA-Z\s'-]{2,50}$/
export const URL_REGEX = /^https?:\/\/(www\.)?[-a-zA-Z0-9@:%._+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b([-a-zA-Z0-9()@:%_+.~#?&//=]*)$/

export function validateFullName(name: string): string | null {
  const trimmed = name.trim()
  if (!trimmed) {
    return 'Full name is required.'
  }
  if (trimmed.length < 2) {
    return 'Full name must be at least 2 characters.'
  }
  if (trimmed.length > 50) {
    return 'Full name cannot exceed 50 characters.'
  }
  if (!FULL_NAME_REGEX.test(trimmed)) {
    return 'Full name may only contain letters, spaces, hyphens, and apostrophes.'
  }
  return null
}

export function validateUsername(username: string): string | null {
  const trimmed = username.trim()
  if (!trimmed) {
    return 'Username is required.'
  }
  if (trimmed.length < 3) {
    return 'Username must be at least 3 characters.'
  }
  if (trimmed.length > 20) {
    return 'Username cannot exceed 20 characters.'
  }
  if (!USERNAME_REGEX.test(trimmed)) {
    return 'Username may only contain alphanumeric characters, underscores, and hyphens (3-20 characters).'
  }
  return null
}

export function validateEmail(email: string): string | null {
  const trimmed = email.trim()
  if (!trimmed) {
    return 'Email address is required.'
  }
  if (!EMAIL_REGEX.test(trimmed)) {
    return 'Please enter a valid email address (e.g. name@example.com).'
  }
  return null
}

export function validateBio(bio: string): string | null {
  if (bio.length > 200) {
    return `Bio cannot exceed 200 characters (currently ${bio.length}).`
  }
  return null
}

export function validateWebsiteUrl(url: string): string | null {
  const trimmed = url.trim()
  if (!trimmed) {
    return null // Optional field
  }
  if (!/^https?:\/\//i.test(trimmed)) {
    return 'Website URL must start with http:// or https://'
  }
  if (!URL_REGEX.test(trimmed)) {
    return 'Please enter a valid website URL.'
  }
  return null
}

export function analyzePassword(password: string): PasswordAnalysis {
  const rules: PasswordRule[] = [
    {
      id: 'length',
      label: 'At least 8 characters long',
      satisfied: password.length >= 8,
    },
    {
      id: 'case',
      label: 'Both uppercase and lowercase letters',
      satisfied: /[a-z]/.test(password) && /[A-Z]/.test(password),
    },
    {
      id: 'number',
      label: 'At least one number (0-9)',
      satisfied: /\d/.test(password),
    },
    {
      id: 'symbol',
      label: 'At least one special character (!@#$%^&*)',
      satisfied: /[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?~`]/.test(password),
    },
  ]

  const passedCount = rules.filter((r) => r.satisfied).length

  let strength: PasswordAnalysis['strength'] = 'weak'
  if (passedCount >= 4) {
    strength = 'strong'
  } else if (passedCount === 3) {
    strength = 'good'
  } else if (passedCount === 2) {
    strength = 'fair'
  } else {
    strength = 'weak'
  }

  return {
    score: passedCount,
    strength,
    rules,
  }
}

export function validateSecurity(
  currentPassword: string,
  newPassword: string,
  confirmPassword: string
): { currentPassword?: string; newPassword?: string; confirmPassword?: string } {
  const errors: { currentPassword?: string; newPassword?: string; confirmPassword?: string } = {}

  const hasNewPassword = Boolean(newPassword)
  const hasCurrentPassword = Boolean(currentPassword)
  const hasConfirmPassword = Boolean(confirmPassword)

  // If any password field is touched/filled, validate the entire password change workflow
  if (hasNewPassword || hasCurrentPassword || hasConfirmPassword) {
    if (!hasCurrentPassword) {
      errors.currentPassword = 'Enter your current password to set a new password.'
    }

    if (!hasNewPassword) {
      errors.newPassword = 'New password cannot be empty.'
    } else {
      const analysis = analyzePassword(newPassword)
      if (newPassword.length < 8) {
        errors.newPassword = 'New password must be at least 8 characters long.'
      } else if (analysis.score < 3) {
        errors.newPassword = 'Password is too weak. Please satisfy at least 3 security rules.'
      } else if (hasCurrentPassword && currentPassword === newPassword) {
        errors.newPassword = 'New password must be different from current password.'
      }
    }

    if (!hasConfirmPassword) {
      errors.confirmPassword = 'Please confirm your new password.'
    } else if (newPassword !== confirmPassword) {
      errors.confirmPassword = 'Passwords do not match.'
    }
  }

  return errors
}

export function validateAll(formData: SettingsFormData): FormErrors {
  const errors: FormErrors = {}

  const fullNameError = validateFullName(formData.profile.fullName)
  if (fullNameError) errors['profile.fullName'] = fullNameError

  const usernameError = validateUsername(formData.profile.username)
  if (usernameError) errors['profile.username'] = usernameError

  const emailError = validateEmail(formData.profile.email)
  if (emailError) errors['profile.email'] = emailError

  const bioError = validateBio(formData.profile.bio)
  if (bioError) errors['profile.bio'] = bioError

  const websiteError = validateWebsiteUrl(formData.profile.websiteUrl)
  if (websiteError) errors['profile.websiteUrl'] = websiteError

  const securityErrors = validateSecurity(
    formData.security.currentPassword,
    formData.security.newPassword,
    formData.security.confirmPassword
  )

  if (securityErrors.currentPassword) {
    errors['security.currentPassword'] = securityErrors.currentPassword
  }
  if (securityErrors.newPassword) {
    errors['security.newPassword'] = securityErrors.newPassword
  }
  if (securityErrors.confirmPassword) {
    errors['security.confirmPassword'] = securityErrors.confirmPassword
  }

  return errors
}
