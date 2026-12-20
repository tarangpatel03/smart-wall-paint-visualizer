import type { TextFieldProps } from "@/components/ui/TextField";
import { TextField } from "@/components/ui/TextField";

export interface PasswordFieldProps extends Omit<
  TextFieldProps,
  "type" | "endAdornment"
> {
  isShown: boolean;
  onToggle?: () => void;
}

export const PasswordField = ({
  isShown,
  onToggle,
  ...fieldProps
}: PasswordFieldProps) => (
  <TextField
    {...fieldProps}
    type={isShown ? "text" : "password"}
    endAdornment={
      onToggle && (
        <button
          type="button"
          onClick={onToggle}
          aria-label={isShown ? "Hide password" : "Show password"}
          className="h-10 min-w-11 cursor-pointer rounded-lg px-2 text-[13px] leading-none font-bold text-brand-700 hover:bg-linen focus-visible:shadow-ring focus-visible:outline-none"
        >
          {isShown ? "Hide" : "Show"}
        </button>
      )
    }
  />
);
