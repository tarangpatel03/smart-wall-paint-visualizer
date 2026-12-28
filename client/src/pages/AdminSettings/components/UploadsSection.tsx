import { Check } from "lucide-react";
import type { ImageFileType } from "@shared";

import { TextField } from "@/components/ui";
import { IMAGE_FILE_TYPES, MAX_UPLOAD_MB, MIN_UPLOAD_MB } from "@/constants";
import { SettingsCard } from "./SettingsCard";

export interface UploadsSectionProps {
  maxSizeMb: string;
  allowedTypes: ImageFileType[];
  sizeError?: string;
  typesError?: string;
  onSizeChange: (maxSizeMb: string) => void;
  onToggleType: (type: ImageFileType) => void;
}

export const UploadsSection = ({
  maxSizeMb,
  allowedTypes,
  sizeError,
  typesError,
  onSizeChange,
  onToggleType,
}: UploadsSectionProps) => (
  <SettingsCard
    title="Uploads"
    description="What people can upload as a room photo."
  >
    <div className="max-w-[220px]">
      <TextField
        id="upload-size"
        label="Upload size limit"
        inputMode="numeric"
        className="font-mono"
        value={maxSizeMb}
        hint={`Between ${MIN_UPLOAD_MB} and ${MAX_UPLOAD_MB} MB.`}
        error={sizeError}
        onChange={(event) => onSizeChange(event.target.value)}
        endAdornment={
          <span className="text-body-sm font-bold text-ink-muted">MB</span>
        }
      />
    </div>
    <fieldset className="flex flex-col gap-2">
      <legend className="mb-2 text-body-sm font-semibold">
        Allowed file types
      </legend>
      <div className="flex flex-wrap gap-2.5">
        {IMAGE_FILE_TYPES.map(({ value, label }) => {
          const isOn = allowedTypes.includes(value);

          return (
            <label
              key={value}
              className={`flex h-12 cursor-pointer items-center gap-2.5 rounded-xl px-4 text-body font-semibold has-focus-visible:shadow-ring ${
                isOn
                  ? "bg-brand-50 text-brand-800 shadow-[inset_0_0_0_2px_var(--color-brand-600)]"
                  : "bg-surface text-ink-soft shadow-[inset_0_0_0_1.5px_var(--color-field)] hover:bg-linen"
              }`}
            >
              <input
                type="checkbox"
                checked={isOn}
                onChange={() => onToggleType(value)}
                className="sr-only"
              />
              <span
                className={`flex size-5 items-center justify-center rounded-md ${
                  isOn
                    ? "bg-brand-600 text-white"
                    : "shadow-[inset_0_0_0_1.5px_var(--color-field)]"
                }`}
              >
                {isOn && <Check className="size-3.5 stroke-3" />}
              </span>
              {label}
            </label>
          );
        })}
      </div>
      {typesError && (
        <span
          role="alert"
          className="text-[13px] leading-[18px] font-medium text-error"
        >
          {typesError}
        </span>
      )}
    </fieldset>
  </SettingsCard>
);
