import { Upload } from "lucide-react";
import type { AppSettings } from "@shared";

import { getButtonClassName, getFileTypesText } from "@/utils";

export interface UploadIdleProps {
  settings: AppSettings;
  isSettingsLoading: boolean;
  isOver: boolean;
}

export const UploadIdle = ({
  settings,
  isSettingsLoading,
  isOver,
}: UploadIdleProps) => {
  if (isOver) {
    return (
      <>
        <span className="flex size-[72px] -rotate-6 items-center justify-center rounded-[20px] bg-brand-600 text-white motion-safe:animate-bob">
          <Upload className="size-8" />
        </span>
        <h2 className="mt-1.5 text-h4 text-brand-800">Drop to upload</h2>
        <p className="text-body text-ink-soft">Let go to add this photo.</p>
      </>
    );
  }

  return (
    <>
      <span className="flex size-[72px] items-center justify-center rounded-[20px] bg-sky text-sky-ink shadow-[inset_5px_0_0_var(--color-sky-strip)]">
        <Upload className="size-8" />
      </span>
      <h2 className="mt-1.5 text-h4">
        <span className="max-md:hidden">
          Drag and drop your room photo here
        </span>
        <span className="md:hidden">Add a photo of your room</span>
      </h2>
      <p className="text-body text-ink-soft">
        <span className="max-md:hidden">or</span>
        <span className="md:hidden">
          Take a new photo or pick one from your gallery.
        </span>
      </p>
      <div className="mt-1.5">
        <label
          htmlFor="upload-file"
          className={`${getButtonClassName("primary", "lg", false)} max-md:hidden`}
        >
          <Upload />
          Browse files
        </label>
        <label
          htmlFor="upload-file-camera"
          className={`${getButtonClassName("primary", "lg", false)} md:hidden`}
        >
          <Upload />
          Take or choose photo
        </label>
      </div>
      <span
        className={`mt-1.5 text-body-sm text-ink-muted ${isSettingsLoading ? "invisible" : ""}`}
      >
        {getFileTypesText(settings.allowedTypes)} · up to {settings.maxUploadMb}{" "}
        MB
      </span>
    </>
  );
};
