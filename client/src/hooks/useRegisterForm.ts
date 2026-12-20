import type { ChangeEvent, FormEvent } from "react";
import { useEffect, useRef, useState } from "react";

import { MOCK_SUBMIT_DELAY_MS } from "@/constants/auth.constant";
import type { FieldErrors, RegisterValues } from "@/types/auth.type";
import {
  getPasswordStrength,
  hasErrors,
  validateRegister,
} from "@/utils/auth.util";

type RegisterTextField = Exclude<keyof RegisterValues, "acceptedTerms">;

const EMPTY_VALUES: RegisterValues = {
  name: "",
  email: "",
  password: "",
  confirmPassword: "",
  acceptedTerms: false,
};

// Mock register: no server. A valid form shows the success view after a short wait.
export const useRegisterForm = () => {
  const timerRef = useRef<number>(undefined);
  const [values, setValues] = useState<RegisterValues>(EMPTY_VALUES);
  const [hasTried, setHasTried] = useState(false);
  const [isPasswordShown, setIsPasswordShown] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isDone, setIsDone] = useState(false);

  useEffect(() => () => window.clearTimeout(timerRef.current), []);

  const errors: FieldErrors<RegisterValues> = hasTried
    ? validateRegister(values)
    : {};
  const strength = getPasswordStrength(values.password);
  const firstName = values.name.trim().split(" ")[0] || "there";

  const handleChange =
    (field: RegisterTextField) => (event: ChangeEvent<HTMLInputElement>) =>
      setValues((current) => ({ ...current, [field]: event.target.value }));

  const handleTermsChange = (event: ChangeEvent<HTMLInputElement>) =>
    setValues((current) => ({
      ...current,
      acceptedTerms: event.target.checked,
    }));

  const togglePassword = () => setIsPasswordShown((current) => !current);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isLoading) return;
    setHasTried(true);
    if (hasErrors(validateRegister(values))) return;

    setIsLoading(true);
    timerRef.current = window.setTimeout(() => {
      setIsLoading(false);
      setIsDone(true);
    }, MOCK_SUBMIT_DELAY_MS);
  };

  return {
    values,
    errors,
    strength,
    firstName,
    isPasswordShown,
    isLoading,
    isDone,
    handleChange,
    handleTermsChange,
    togglePassword,
    handleSubmit,
  };
};
