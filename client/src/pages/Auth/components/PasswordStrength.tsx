import type {
  PasswordStrength as PasswordStrengthValue,
  PasswordStrengthLevel,
} from "@/types";

export interface PasswordStrengthProps {
  strength: PasswordStrengthValue;
}

const SEGMENTS = [1, 2, 3, 4];

const FILL_CLASSES: Record<PasswordStrengthLevel, string> = {
  0: "bg-line",
  1: "bg-error",
  2: "bg-warning",
  3: "bg-success",
  4: "bg-success",
};

const LABEL_CLASSES: Record<PasswordStrengthLevel, string> = {
  0: "text-ink-muted",
  1: "text-error",
  2: "text-warning",
  3: "text-success",
  4: "text-success",
};

export const PasswordStrength = ({ strength }: PasswordStrengthProps) => (
  <div className="flex flex-col gap-1.5">
    <div aria-hidden="true" className="grid grid-cols-4 gap-1.5">
      {SEGMENTS.map((segment) => (
        <span
          key={segment}
          className={`h-2 rounded-full ${
            strength.level >= segment ? FILL_CLASSES[strength.level] : "bg-line"
          }`}
        />
      ))}
    </div>
    <span
      className={`text-caption font-semibold ${LABEL_CLASSES[strength.level]}`}
    >
      Password strength: {strength.label}
    </span>
  </div>
);
