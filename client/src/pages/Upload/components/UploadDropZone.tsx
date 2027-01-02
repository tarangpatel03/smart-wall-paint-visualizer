import type { ChangeEvent, DragEvent } from "react";
import type { AppSettings } from "@shared";

import { IMAGE_MIME_TYPES } from "@/constants";
import { UploadError } from "./UploadError";
import { UploadIdle } from "./UploadIdle";
import { UploadProgress } from "./UploadProgress";
import { UploadSuccess } from "./UploadSuccess";
import type { UploadErrorKind, UploadFile, UploadPhase } from "@/types";
import { getFileTypesText } from "@/utils";

export interface UploadDropZoneProps {
  settings: AppSettings;
  isSettingsLoading: boolean;
  phase: UploadPhase;
  progress: number;
  file: UploadFile | null;
  errorKind: UploadErrorKind | null;
  projectName: string;
  onProjectNameChange: (name: string) => void;
  onSelectFile: (file: File | undefined) => void;
  onDragOver: () => void;
  onDragLeave: () => void;
  onDrop: (file: File | undefined) => void;
  onCancel: () => void;
  onReset: () => void;
  // Set when a failed upload can be sent again.
  onRetry?: () => void;
  onContinue: () => void;
  isContinuing: boolean;
  continueError?: string;
}

const ZONE_CLASSES: Record<UploadPhase, string> = {
  idle: "border-dashed border-brand-300 bg-surface",
  over: "border-solid border-brand-600 bg-brand-50 motion-safe:scale-[1.02]",
  error: "border-dashed border-error bg-error-tint",
  uploading: "border-solid border-line bg-surface",
  success: "border-solid border-line bg-surface",
};

export const UploadDropZone = ({
  settings,
  isSettingsLoading,
  phase,
  progress,
  file,
  errorKind,
  projectName,
  onProjectNameChange,
  onSelectFile,
  onDragOver,
  onDragLeave,
  onDrop,
  onCancel,
  onReset,
  onRetry,
  onContinue,
  isContinuing,
  continueError,
}: UploadDropZoneProps) => {
  const accept = settings.allowedTypes
    .map((type) => IMAGE_MIME_TYPES[type])
    .join(",");

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    onSelectFile(event.target.files?.[0]);
    // Lets the same file be chosen again after an error or reset.
    event.target.value = "";
  };

  const handleDragOver = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    onDragOver();
  };

  const handleDragLeave = (event: DragEvent<HTMLDivElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null))
      onDragLeave();
  };

  const handleDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    onDrop(event.dataTransfer.files[0]);
  };

  return (
    <div
      aria-live="polite"
      onDragEnter={handleDragOver}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className={`relative flex min-h-[300px] flex-col items-center justify-center gap-2.5 rounded-[26px_26px_26px_8px] border-2 px-5 py-6 text-center md:min-h-[360px] md:p-9 motion-safe:transition-[scale,background-color,border-color] ${ZONE_CLASSES[phase]}`}
    >
      <input
        id="upload-file"
        type="file"
        accept={accept}
        aria-label={`Choose a ${getFileTypesText(settings.allowedTypes)} photo`}
        onChange={handleChange}
        className="sr-only"
      />
      <input
        id="upload-file-camera"
        type="file"
        accept={accept}
        capture="environment"
        aria-label="Take or choose a photo"
        onChange={handleChange}
        className="sr-only"
      />
      {(phase === "idle" || phase === "over") && (
        <UploadIdle
          settings={settings}
          isSettingsLoading={isSettingsLoading}
          isOver={phase === "over"}
        />
      )}
      {phase === "uploading" && file && (
        <UploadProgress file={file} progress={progress} onCancel={onCancel} />
      )}
      {phase === "success" && file && (
        <UploadSuccess
          file={file}
          projectName={projectName}
          onProjectNameChange={onProjectNameChange}
          onReset={onReset}
          onContinue={onContinue}
          isContinuing={isContinuing}
          continueError={continueError}
        />
      )}
      {phase === "error" && file && errorKind && (
        <UploadError
          settings={settings}
          kind={errorKind}
          file={file}
          onRetry={onRetry}
        />
      )}
    </div>
  );
};
