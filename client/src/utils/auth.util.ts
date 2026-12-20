import {
  AUTH_ERRORS,
  MIN_PASSWORD_LENGTH,
  PASSWORD_STRENGTH_LABELS,
} from "@/constants/auth.constant";
import type {
  FieldErrors,
  LoginValues,
  PasswordStrength,
  PasswordStrengthLevel,
  RegisterValues,
} from "@/types/auth.type";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const isValidEmail = (email: string) => EMAIL_PATTERN.test(email.trim());

const getEmailError = (email: string) => {
  if (!email.trim()) return AUTH_ERRORS.emailRequired;
  if (!isValidEmail(email)) return AUTH_ERRORS.emailInvalid;
  return undefined;
};

export const getPasswordStrength = (password: string): PasswordStrength => {
  let level: PasswordStrengthLevel = 0;
  if (password.length > 0) level = 1;
  if (password.length >= MIN_PASSWORD_LENGTH) level = 2;
  if (
    password.length >= MIN_PASSWORD_LENGTH &&
    /\d/.test(password) &&
    /[a-zA-Z]/.test(password)
  ) {
    level = 3;
  }
  if (
    password.length >= 12 &&
    /[A-Z]/.test(password) &&
    /[a-z]/.test(password) &&
    /[^a-zA-Z0-9]/.test(password)
  ) {
    level = 4;
  }
  return { level, label: PASSWORD_STRENGTH_LABELS[level] };
};

export const validateLogin = (values: LoginValues): FieldErrors<LoginValues> => ({
  email: getEmailError(values.email),
  password: values.password ? undefined : AUTH_ERRORS.passwordRequired,
});

const getConfirmError = (password: string, confirmPassword: string) => {
  if (confirmPassword !== password) return AUTH_ERRORS.confirmMismatch;
  if (!confirmPassword) return AUTH_ERRORS.confirmRequired;
  return undefined;
};

export const validateRegister = (
  values: RegisterValues,
): FieldErrors<RegisterValues> => ({
  name: values.name.trim() ? undefined : AUTH_ERRORS.nameRequired,
  email: getEmailError(values.email),
  password:
    values.password.length < MIN_PASSWORD_LENGTH
      ? AUTH_ERRORS.passwordTooShort
      : undefined,
  confirmPassword: getConfirmError(values.password, values.confirmPassword),
  acceptedTerms: values.acceptedTerms ? undefined : AUTH_ERRORS.termsRequired,
});

export const hasErrors = <T>(errors: FieldErrors<T>) =>
  Object.values(errors).some(Boolean);
