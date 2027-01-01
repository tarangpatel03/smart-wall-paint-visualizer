import { Upload } from "lucide-react";

import { IMAGE_MIME_TYPES, PATTERN_FILE_TYPES } from "@/constants";

export interface PatternImageFieldProps {
  fileName: string | undefined;
  hasImage: boolean;
  error?: string;
  disabled: boolean;
  onPick: (file: File | undefined) => void;
}

const ACCEPT = PATTERN_FILE_TYPES.map((type) => IMAGE_MIME_TYPES[type]).join();

export const PatternImageField = ({
  fileName,
  hasImage,
  error,
  disabled,
  onPick,
}: PatternImageFieldProps) => (
  <div className="flex flex-col gap-1.5">
    <span className="text-body-sm font-semibold">Image</span>
    <label className="flex h-12 cursor-pointer items-center gap-2.5 rounded-xl bg-surface px-3.5 text-[15px] font-bold shadow-[inset_0_0_0_1.5px_var(--color-field)] focus-within:shadow-ring hover:bg-linen has-disabled:cursor-not-allowed has-disabled:opacity-50">
      <Upload className="size-5 flex-none" />
      <span className="truncate">
        {fileName ?? (hasImage ? "Replace image" : "Choose image")}
      </span>
      <input
        type="file"
        accept={ACCEPT}
        disabled={disabled}
        aria-describedby="pattern-image-message"
        // Cleared so the same file can be picked again.
        onChange={(event) => {
          onPick(event.target.files?.[0]);
          event.target.value = "";
        }}
        className="sr-only"
      />
    </label>
    <span
      id="pattern-image-message"
      role={error ? "alert" : undefined}
      className={`text-[13px] leading-[18px] font-medium ${error ? "text-error" : "text-ink-muted"}`}
    >
      {error ?? "PNG, WebP or JPG. Motifs need a transparent background."}
    </span>
  </div>
);
