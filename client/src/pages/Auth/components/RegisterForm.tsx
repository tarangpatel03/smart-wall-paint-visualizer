import { Button } from "@/components/ui/Button";
import { Checkbox } from "@/components/ui/Checkbox";
import { HighlightWord } from "@/components/ui/HighlightWord";
import { SpinnerIcon } from "@/components/ui/icons/SpinnerIcon";
import { PasswordField } from "@/components/ui/PasswordField";
import { TextField } from "@/components/ui/TextField";
import { useRegisterForm } from "@/hooks/useRegisterForm";
import { PasswordStrength } from "@/pages/Auth/components/PasswordStrength";
import { RegisterSuccess } from "@/pages/Auth/components/RegisterSuccess";

export interface RegisterFormProps {
  onSwitchToLogin: () => void;
}

export const RegisterForm = ({ onSwitchToLogin }: RegisterFormProps) => {
  const {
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
  } = useRegisterForm();

  if (isDone) return <RegisterSuccess firstName={firstName} email={values.email} />;

  return (
    <div className="flex flex-col gap-6 rounded-[20px] bg-surface p-6 shadow-sm md:p-10">
      <div className="flex flex-col gap-2">
        <h1 className="font-display text-h3">
          Create your <HighlightWord tone="peach">account</HighlightWord>
        </h1>
        <p className="text-body text-ink-soft">It is free and takes about a minute.</p>
      </div>
      <form noValidate onSubmit={handleSubmit} className="flex flex-col gap-5">
        <TextField
          id="register-name"
          label="Your name"
          placeholder="Anna Lopez"
          autoComplete="name"
          value={values.name}
          onChange={handleChange("name")}
          error={errors.name}
        />
        <TextField
          id="register-email"
          label="Email"
          type="email"
          placeholder="name@example.com"
          autoComplete="email"
          value={values.email}
          onChange={handleChange("email")}
          error={errors.email}
          hint="We only use it to log you in."
        />
        <PasswordField
          id="register-password"
          label="Password"
          placeholder="At least 8 characters"
          autoComplete="new-password"
          value={values.password}
          onChange={handleChange("password")}
          error={errors.password}
          hint="Use 8 or more characters with a number."
          isShown={isPasswordShown}
          onToggle={togglePassword}
        >
          {strength.level > 0 && <PasswordStrength strength={strength} />}
        </PasswordField>
        <PasswordField
          id="register-confirm-password"
          label="Type your password again"
          placeholder="Same password"
          autoComplete="new-password"
          value={values.confirmPassword}
          onChange={handleChange("confirmPassword")}
          error={errors.confirmPassword}
          isShown={isPasswordShown}
        />
        <Checkbox
          checked={values.acceptedTerms}
          onChange={handleTermsChange}
          error={errors.acceptedTerms}
        >
          I agree to the <b className="font-bold text-ink">Terms and Privacy notice</b>
        </Checkbox>
        <Button
          type="submit"
          size="lg"
          disabled={isLoading}
          aria-busy={isLoading}
          className="w-full disabled:cursor-not-allowed disabled:bg-brand-200 disabled:text-brand-50 disabled:shadow-none disabled:hover:bg-brand-200"
        >
          {isLoading && <SpinnerIcon />}
          {isLoading ? "Creating account" : "Register"}
        </Button>
      </form>
      <p className="text-center text-body-sm text-ink-soft">
        Already have an account?{" "}
        <button
          type="button"
          onClick={onSwitchToLogin}
          className="cursor-pointer rounded font-bold text-brand-700 underline underline-offset-[3px] hover:text-brand-800 focus-visible:shadow-ring focus-visible:outline-none"
        >
          Log in
        </button>
      </p>
    </div>
  );
};
