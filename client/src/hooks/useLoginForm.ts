import type { ChangeEvent, FormEvent } from "react";
import { useState } from "react";
import { useLocation, useNavigate } from "react-router";

import { useAuth } from "@/api";
import { ROUTE_PATHS } from "@/constants";
import type { FieldErrors, LoginValues } from "@/types";
import { hasErrors, validateLogin } from "@/utils";

const EMPTY_VALUES: LoginValues = { email: "", password: "" };

// A valid form logs in through the API, then returns to the page a guard sent the user from,
// else admins land on /admin and others on the dashboard.
export const useLoginForm = () => {
  const navigate = useNavigate();
  const from = (useLocation().state as { from?: string } | null)?.from;
  const { login } = useAuth();
  const [values, setValues] = useState<LoginValues>(EMPTY_VALUES);
  const [hasTried, setHasTried] = useState(false);
  const [isPasswordShown, setIsPasswordShown] = useState(false);

  const errors: FieldErrors<LoginValues> = hasTried
    ? validateLogin(values)
    : {};

  const handleChange =
    (field: keyof LoginValues) => (event: ChangeEvent<HTMLInputElement>) => {
      setValues((current) => ({ ...current, [field]: event.target.value }));
      login.reset();
    };

  const togglePassword = () => setIsPasswordShown((current) => !current);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (login.isPending) return;
    setHasTried(true);
    login.reset();
    if (hasErrors(validateLogin(values))) return;

    login.mutate(values, {
      onSuccess: (user) =>
        navigate(
          from ??
            (user.role === "admin" ? ROUTE_PATHS.admin : ROUTE_PATHS.dashboard),
          { replace: true },
        ),
    });
  };

  return {
    values,
    errors,
    isPasswordShown,
    isLoading: login.isPending,
    serverError: login.error?.message,
    handleChange,
    togglePassword,
    handleSubmit,
  };
};
