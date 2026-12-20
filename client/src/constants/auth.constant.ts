import { SAMPLE_COLOURS } from '@/constants/landing.constant'
import type { AuthMode, AuthPanelContent, PasswordStrengthLevel } from '@/types/auth.type'

// Mock only: this email always fails to log in, so the error state can be seen.
export const MOCK_FAILING_EMAIL = 'wrong@example.com'

// How long the fake "logging in" and "creating account" states last.
export const MOCK_SUBMIT_DELAY_MS = 1400

export const MIN_PASSWORD_LENGTH = 8

export const AUTH_PANELS: Record<AuthMode, AuthPanelContent> = {
  login: {
    title: 'Welcome back to your colours',
    text: 'Pick up where you left off. Your rooms and favourite paints are waiting.',
    colour: SAMPLE_COLOURS[0],
  },
  register: {
    title: 'Let us find your colour',
    text: 'A free account saves your rooms, so you can compare paints at your own pace.',
    colour: SAMPLE_COLOURS[1],
  },
}

export const AUTH_ERRORS = {
  nameRequired: 'Please enter your name',
  emailRequired: 'Please enter your email',
  emailInvalid: 'Enter an email like name@example.com',
  passwordRequired: 'Please enter your password',
  passwordTooShort: `Use at least ${MIN_PASSWORD_LENGTH} characters`,
  confirmRequired: 'Please type your password again',
  confirmMismatch: 'Passwords do not match',
  termsRequired: 'Please tick the box to continue',
} as const

export const PASSWORD_STRENGTH_LABELS: Record<PasswordStrengthLevel, string> = {
  0: '',
  1: 'Too short',
  2: 'Okay',
  3: 'Good',
  4: 'Strong',
}
