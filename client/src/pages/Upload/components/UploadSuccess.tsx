import { ArrowRight, Check } from "lucide-react";

import { Alert, Button, Tag } from "@/components/ui";
import { SpinnerIcon } from "@/components/ui/icons";
import type { UploadFile } from "@/types";
import { formatFileSize } from "@/utils";
import { ProjectNameField } from "./ProjectNameField";

export interface UploadSuccessProps {
  file: UploadFile;
  projectName: string;
  onProjectNameChange: (name: string) => void;
  onReset: () => void;
  onContinue: () => void;
  isContinuing: boolean;
  continueError?: string;
}

export const UploadSuccess = ({
  file,
  projectName,
  onProjectNameChange,
  onReset,
  onContinue,
  isContinuing,
  continueError,
}: UploadSuccessProps) => (
  <div className="flex w-full flex-col gap-[18px] text-left">
    <div className="relative h-[200px] overflow-hidden rounded-[14px] bg-linen shadow-sm md:h-[300px]">
      {file.previewUrl && (
        <img
          src={file.previewUrl}
          alt="Preview of your room photo"
          className="size-full object-cover"
        />
      )}
    </div>
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div className="flex min-w-0 flex-col gap-0.5">
        <b className="text-[17px] leading-6 break-all">{file.name}</b>
        <span className="text-body-sm text-ink-muted">
          {formatFileSize(file.size)}
        </span>
      </div>
      <Tag family="aqua">
        <Check className="size-3.5 stroke-3" />
        Photo ready
      </Tag>
    </div>
    <ProjectNameField value={projectName} onChange={onProjectNameChange} />
    <div className="flex flex-col-reverse gap-3 md:flex-row md:items-center md:justify-between">
      <Button variant="outline" onClick={onReset} disabled={isContinuing}>
        Choose a different photo
      </Button>
      <Button size="lg" onClick={onContinue} disabled={isContinuing}>
        Continue to wall selection
        {isContinuing ? <SpinnerIcon /> : <ArrowRight />}
      </Button>
    </div>
    {continueError && (
      <Alert variant="error" title="We couldn't create your project">
        {continueError}
      </Alert>
    )}
  </div>
);
