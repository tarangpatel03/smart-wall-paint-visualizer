import { Alert } from "@/components/ui/Alert";
import { Button } from "@/components/ui/Button";
import { HighlightWord } from "@/components/ui/HighlightWord";
import { SpinnerIcon } from "@/components/ui/icons/SpinnerIcon";
import { PasswordField } from "@/components/ui/PasswordField";
import { TextField } from "@/components/ui/TextField";
import { useLoginForm } from "@/hooks/useLoginForm";

export interface LoginFormProps {
  onSwitchToRegister: () => void;
}

export const LoginForm = ({ onSwitchToRegister }: LoginFormProps) => {
  const {
    values,
    errors,
    isPasswordShown,
    isLoading,
    hasLoginFailed,
    handleChange,
    togglePassword,
    handleSubmit,
  } = useLoginForm();

  return (
    <div className="flex flex-col gap-6 rounded-[20px] bg-surface p-6 shadow-sm md:p-10">
      <div className="flex flex-col gap-2">
        <h1 className="font-display text-h3">
          Welcome <HighlightWord tone="butter">back</HighlightWord>
        </h1>
        <p className="text-body text-ink-soft">Log in to see your saved rooms.</p>
      </div>
      {hasLoginFailed && (
        <Alert variant="error" title="That email or password doesn't look right">
          Check them and try again.
        </Alert>
      )}
      <form noValidate onSubmit={handleSubmit} className="flex flex-col gap-5">
        <TextField
          id="login-email"
          label="Email"
          type="email"
          placeholder="name@example.com"
          autoComplete="email"
          value={values.email}
          onChange={handleChange("email")}
          error={errors.email}
          isInvalid={hasLoginFailed}
        />
        <PasswordField
          id="login-password"
          label="Password"
          placeholder="Your password"
          autoComplete="current-password"
          value={values.password}
          onChange={handleChange("password")}
          error={errors.password}
          isInvalid={hasLoginFailed}
          isShown={isPasswordShown}
          onToggle={togglePassword}
        />
        <Button
          type="submit"
          size="lg"
          disabled={isLoading}
          aria-busy={isLoading}
          className="w-full disabled:cursor-not-allowed disabled:bg-brand-200 disabled:text-brand-50 disabled:shadow-none disabled:hover:bg-brand-200"
        >
          {isLoading && <SpinnerIcon />}
          {isLoading ? "Logging in" : "Log in"}
        </Button>
      </form>
      <p className="text-center text-body-sm text-ink-soft">
        New here?{" "}
        <button
          type="button"
          onClick={onSwitchToRegister}
          className="cursor-pointer rounded font-bold text-brand-700 underline underline-offset-[3px] hover:text-brand-800 focus-visible:shadow-ring focus-visible:outline-none"
        >
          Create an account
        </button>
      </p>
    </div>
  );
};
