import { CircleAlert } from "lucide-react";
import type { AppSettings } from "@shared";

import { Button } from "@/components/ui";
import { UPLOAD_ERRORS } from "@/constants";
import type { UploadErrorKind, UploadFile } from "@/types";
import { formatFileSize, getButtonClassName, getFileTypesText } from "@/utils";

export interface UploadErrorProps {
  settings: AppSettings;
  kind: UploadErrorKind;
  file: UploadFile;
  onRetry?: () => void;
}

export const UploadError = ({
  settings,
  kind,
  file,
  onRetry,
}: UploadErrorProps) => {
  const copy = UPLOAD_ERRORS[kind];

  return (
    <>
      <span className="flex size-[72px] items-center justify-center rounded-[20px] bg-error text-white">
        <CircleAlert className="size-8 stroke-2" />
      </span>
      <h2 className="mt-1.5 text-h4 text-error">{copy.title}</h2>
      <p className="max-w-[420px] text-body text-ink-soft">
        {copy.getBody({
          sizeLabel: formatFileSize(file.size),
          typesText: getFileTypesText(settings.allowedTypes),
          maxUploadMb: settings.maxUploadMb,
        })}
      </p>
      <span className="font-mono text-[13px] break-all text-ink-muted">
        {file.name}
      </span>
      <div className="mt-1.5 flex flex-wrap justify-center gap-3">
        {onRetry && <Button onClick={onRetry}>Try again</Button>}
        <label
          htmlFor="upload-file"
          className={getButtonClassName(
            onRetry ? "outline" : "primary",
            "md",
            false,
          )}
        >
          Choose another photo
        </label>
      </div>
    </>
  );
};
