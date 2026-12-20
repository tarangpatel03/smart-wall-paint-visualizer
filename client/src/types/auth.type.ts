import type { ColourSample } from "@/types/landing.type";

export type AuthMode = "login" | "register";

export interface LoginValues {
  email: string;
  password: string;
}

export interface RegisterValues {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
  acceptedTerms: boolean;
}

export type FieldErrors<T> = Partial<Record<keyof T, string>>;

export interface AuthPanelContent {
  title: string;
  text: string;
  colour: ColourSample;
}

export type PasswordStrengthLevel = 0 | 1 | 2 | 3 | 4;

export interface PasswordStrength {
  level: PasswordStrengthLevel;
  label: string;
}
