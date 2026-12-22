import type { ChangeEvent, FormEvent } from "react";
import { useState } from "react";

import { useAuth } from "@/api";
import type { FieldErrors, RegisterValues } from "@/types";
import { getPasswordStrength, hasErrors, validateRegister } from "@/utils";

type RegisterTextField = Exclude<keyof RegisterValues, "acceptedTerms">;

const EMPTY_VALUES: RegisterValues = {
  name: "",
  email: "",
  password: "",
  confirmPassword: "",
  acceptedTerms: false,
};

// A valid form registers through the API, which also signs the user in.
export const useRegisterForm = () => {
  const { register } = useAuth();
  const [values, setValues] = useState<RegisterValues>(EMPTY_VALUES);
  const [hasTried, setHasTried] = useState(false);
  const [isPasswordShown, setIsPasswordShown] = useState(false);

  const errors: FieldErrors<RegisterValues> = hasTried
    ? validateRegister(values)
    : {};
  const strength = getPasswordStrength(values.password);
  const firstName = values.name.trim().split(" ")[0] || "there";

  const handleChange =
    (field: RegisterTextField) => (event: ChangeEvent<HTMLInputElement>) => {
      setValues((current) => ({ ...current, [field]: event.target.value }));
      register.reset();
    };

  const handleTermsChange = (event: ChangeEvent<HTMLInputElement>) =>
    setValues((current) => ({
      ...current,
      acceptedTerms: event.target.checked,
    }));

  const togglePassword = () => setIsPasswordShown((current) => !current);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (register.isPending) return;
    setHasTried(true);
    register.reset();
    if (hasErrors(validateRegister(values))) return;

    const { name, email, password } = values;
    register.mutate({ name, email, password });
  };

  return {
    values,
    errors,
    strength,
    firstName,
    isPasswordShown,
    isLoading: register.isPending,
    isDone: register.isSuccess,
    serverError: register.error?.message,
    handleChange,
    handleTermsChange,
    togglePassword,
    handleSubmit,
  };
};
