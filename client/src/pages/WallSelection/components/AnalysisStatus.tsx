import { SpinnerIcon } from "@/components/ui";

export interface AnalysisStatusProps {
  // Model download in percent.
  progress: number;
}

// Shown over the photo while the room is analysed; drawing still works under it.
export const AnalysisStatus = ({ progress }: AnalysisStatusProps) => (
  <div
    role="status"
    className="pointer-events-none absolute bottom-3.5 left-1/2 flex w-max max-w-[calc(100%_-_28px)] -translate-x-1/2 items-center gap-3 rounded-full bg-surface/95 px-4 py-2 text-body-sm shadow-md"
  >
    <SpinnerIcon className="size-4 flex-none" />
    {progress > 0 && progress < 100
      ? `Getting ready to analyse… (${Math.round(progress)}%)`
      : "Analysing your room… about 30 seconds"}
  </div>
);
