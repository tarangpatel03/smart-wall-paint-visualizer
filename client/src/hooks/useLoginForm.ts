import type { ChangeEvent, FormEvent } from "react";
import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router";

import {
  MOCK_FAILING_EMAIL,
  MOCK_SUBMIT_DELAY_MS,
} from "@/constants/auth.constant";
import { ROUTE_PATHS } from "@/constants/navigation.constant";
import type { FieldErrors, LoginValues } from "@/types/auth.type";
import { hasErrors, validateLogin } from "@/utils/auth.util";

const EMPTY_VALUES: LoginValues = { email: "", password: "" };

// Mock login: no server. A valid form goes to the dashboard, except the demo failing email.
export const useLoginForm = () => {
  const navigate = useNavigate();
  const timerRef = useRef<number>(undefined);
  const [values, setValues] = useState<LoginValues>(EMPTY_VALUES);
  const [hasTried, setHasTried] = useState(false);
  const [isPasswordShown, setIsPasswordShown] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [hasLoginFailed, setHasLoginFailed] = useState(false);

  useEffect(() => () => window.clearTimeout(timerRef.current), []);

  const errors: FieldErrors<LoginValues> = hasTried ? validateLogin(values) : {};

  const handleChange =
    (field: keyof LoginValues) => (event: ChangeEvent<HTMLInputElement>) => {
      setValues((current) => ({ ...current, [field]: event.target.value }));
      setHasLoginFailed(false);
    };

  const togglePassword = () => setIsPasswordShown((current) => !current);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isLoading) return;
    setHasTried(true);
    setHasLoginFailed(false);
    if (hasErrors(validateLogin(values))) return;

    setIsLoading(true);
    timerRef.current = window.setTimeout(() => {
      if (values.email.trim().toLowerCase() === MOCK_FAILING_EMAIL) {
        setIsLoading(false);
        setHasLoginFailed(true);
        return;
      }
      navigate(ROUTE_PATHS.dashboard);
    }, MOCK_SUBMIT_DELAY_MS);
  };

  return {
    values,
    errors,
    isPasswordShown,
    isLoading,
    hasLoginFailed,
    handleChange,
    togglePassword,
    handleSubmit,
  };
};
